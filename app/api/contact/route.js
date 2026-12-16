import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { clean, escapeHtml, escapeMultiline, isEmail, oneLine } from '@/lib/email-safety';

async function verifyRecaptcha(token) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // skip verification if key not configured yet
  const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `secret=${encodeURIComponent(secret)}&response=${encodeURIComponent(token)}`,
  });
  const data = await res.json();
  // Accept if score >= 0.5 (0 = bot, 1 = human)
  return data.success && data.score >= 0.5;
}

export async function POST(request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await request.json();
    const firstName = oneLine(clean(body?.firstName, 100));
    const lastName = oneLine(clean(body?.lastName, 100));
    const email = oneLine(clean(body?.email, 254));
    const phoneNumber = oneLine(clean(body?.phoneNumber, 40));
    const message = clean(body?.message, 5000);
    const recaptchaToken = clean(body?.recaptchaToken, 4000);

    // Validate required fields
    if (!firstName || !lastName || !email || !phoneNumber || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }
    if (!isEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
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

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'noreply@mail.visionaryadvance.com', // Update this with your verified domain
      to: ['info@patrickfire.com'], // Update with your actual email
      replyTo: email,
      subject: `New Contact Form Submission from ${firstName} ${lastName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phoneNumber)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeMultiline(message)}</p>
      `,
    });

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
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
