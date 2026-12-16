import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { clean, escapeHtml, escapeMultiline, isEmail, oneLine } from '@/lib/email-safety';

const MAX_PHOTO_BYTES = 4 * 1024 * 1024;
const PHOTO_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/heic': 'heic', 'image/heif': 'heif' };

async function verifyRecaptcha(token) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // skip verification if key not configured yet
  const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `secret=${encodeURIComponent(secret)}&response=${encodeURIComponent(token)}`,
  });
  const data = await res.json();
  return data.success && data.score >= 0.5;
}

export async function POST(request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const formData = await request.formData();

    const firstName = oneLine(clean(formData.get('firstName'), 100));
    const lastName = oneLine(clean(formData.get('lastName'), 100));
    const rawEmail = oneLine(clean(formData.get('email'), 254));
    const email = rawEmail || 'Not provided';
    const phone = oneLine(clean(formData.get('phone'), 40));
    const workedBefore = clean(formData.get('workedBefore'), 10);
    const experience = clean(formData.get('experience'), 10000);
    const sharePermission = formData.get('sharePermission') === 'yes';
    const photoEntry = formData.get('photo');
    const photo = photoEntry && typeof photoEntry === 'object' && photoEntry.size > 0 ? photoEntry : null;
    const recaptchaToken = clean(formData.get('recaptchaToken'), 4000);

    // Validate required fields
    if (!firstName || !lastName || !phone || !workedBefore || !experience) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
        { status: 400 }
      );
    }
    if (rawEmail && !isEmail(rawEmail)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }
    if (photo && (!PHOTO_TYPES[photo.type] || photo.size > MAX_PHOTO_BYTES)) {
      return NextResponse.json(
        { error: 'Please attach a JPG, PNG, WebP, GIF or HEIC photo under 4 MB.' },
        { status: 400 }
      );
    }

    // Verify reCAPTCHA. Once the secret key is set, a token is required.
    if (process.env.RECAPTCHA_SECRET_KEY || recaptchaToken) {
      const isHuman = recaptchaToken ? await verifyRecaptcha(recaptchaToken) : false;
      if (!isHuman) {
        return NextResponse.json(
          { error: 'reCAPTCHA verification failed. Please try again.' },
          { status: 400 }
        );
      }
    }

    // Prepare email configuration
    const emailConfig = {
      from: 'noreply@mail.visionaryadvance.com', // Update this with your verified domain
      to: ['info@patrickfire.com'], // Update with your actual email
      replyTo: rawEmail || undefined,
      subject: `New Experience Submission from ${firstName} ${lastName}`,
      html: `
        <h2>New Experience Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Worked for Patrick before:</strong> ${workedBefore === 'yes' ? 'Yes' : 'No'}</p>
        <p><strong>OK to publish first name, story and photo on the website:</strong> ${sharePermission ? 'Yes' : 'No (do not publish)'}</p>
        <p><strong>Experience:</strong></p>
        <p>${escapeMultiline(experience)}</p>
        ${photo ? '<p><strong>Photo:</strong> See attachment</p>' : ''}
      `,
    };

    // Add photo attachment if present
    if (photo) {
      const bytes = await photo.arrayBuffer();
      const buffer = Buffer.from(bytes);

      emailConfig.attachments = [
        {
          filename: `experience-photo.${PHOTO_TYPES[photo.type]}`,
          content: buffer,
        },
      ];
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send(emailConfig);

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing experience submission:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
