import Link from "next/link";

const UPDATED = "December 16, 2026";
const BUSINESS = "PatRick Environmental, Inc.";
const EMAIL = "info@patrickfire.com";
const PHONE = "541-923-0703";

export const metadata = {
  title: "Privacy Policy | PatRick Environmental",
  description: "How PatRick Environmental collects, uses and protects the information you share on this website.",
  alternates: { canonical: "https://www.patrickfire.com/privacy" },
};

const h2 = "mt-10 mb-3 jomol text-2xl text-black";
const p = "mb-3 text-base leading-relaxed text-gray-800";
const list = "mb-3 list-disc space-y-2 pl-6 text-base leading-relaxed text-gray-800";
const a = "font-semibold text-[#C73A1F] underline";

export default function PrivacyPolicy() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-6 pt-40 pb-16">
        <h1 className="jomol text-4xl text-black md:text-5xl">Privacy Policy</h1>
        <p className="mt-3 mb-8 text-sm text-gray-700">Last updated: {UPDATED}</p>

        <p className={p}>
          This policy explains what information {BUSINESS} (&quot;PatRick&quot;, &quot;we&quot;, &quot;us&quot;)
          collects through this website, how we use it, and the choices you have.
        </p>

        <h2 className={h2}>Information we collect</h2>
        <ul className={list}>
          <li>
            <strong>Contact form:</strong> your name, email address, phone number and message. The form is
            delivered to us by email.
          </li>
          <li>
            <strong>&quot;Share your experience&quot; form:</strong> your name, phone number, whether you&apos;ve
            worked for PatRick, your story, and if you choose to give them, your email address and a photo.
            You can also tell us whether we may share your first name, story and photo on this website. We
            only publish a submission when you&apos;ve said yes.
          </li>
          <li>
            <strong>Job applications:</strong> the &quot;Apply Now&quot; link takes you to our job application
            site, which has its own privacy terms. This website doesn&apos;t collect your application.
          </li>
          <li>
            <strong>Analytics:</strong> we use Google Analytics and Vercel Web Analytics to see how visitors
            use the site, such as the pages viewed, how visitors found us, and clicks on our phone numbers and
            links. Google Analytics uses cookies and collects information such as your IP address, device and
            browser type. Neither receives the details you type into our forms.
          </li>
          <li>
            <strong>Spam protection:</strong> our forms use Google reCAPTCHA, which collects information about
            your device and how you use the page to tell people apart from automated programs. Its use is
            subject to Google&apos;s{" "}
            <a href="https://policies.google.com/privacy" className={a} target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="https://policies.google.com/terms" className={a} target="_blank" rel="noopener noreferrer">
              Terms of Service
            </a>
            .
          </li>
          <li>
            <strong>Technical information:</strong> our website host records standard information such as IP
            address, browser type and the pages you request, to deliver and secure the site.
          </li>
        </ul>

        <h2 className={h2}>How we use your information</h2>
        <ul className={list}>
          <li>To answer your questions and follow up on your message or story.</li>
          <li>To publish stories, only where you&apos;ve given permission.</li>
          <li>To understand how the website is used and improve it.</li>
          <li>To keep the website working and secure.</li>
        </ul>

        <h2 className={h2}>Who we share it with</h2>
        <p className={p}>
          We don&apos;t sell your personal information. We share it only with the service providers that help
          us run this website (our website host, our email delivery provider, and Google for analytics and spam
          protection), or when the law requires it.
        </p>

        <h2 className={h2}>Your choices</h2>
        <ul className={list}>
          <li>
            You can ask us what personal information we have about you, ask us to correct or delete it, or ask
            us to take down a story you shared, by contacting us below. Depending on where you live, you may
            have other rights under state privacy laws.
          </li>
          <li>
            You can block or delete cookies in your browser settings, or opt out of Google Analytics with{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" className={a} target="_blank" rel="noopener noreferrer">
              Google&apos;s opt-out browser add-on
            </a>
            .
          </li>
        </ul>

        <h2 className={h2}>How long we keep it</h2>
        <p className={p}>
          We keep your information only as long as we need it for the purposes above, or as long as the law
          requires.
        </p>

        <h2 className={h2}>Children</h2>
        <p className={p}>
          This website isn&apos;t directed to children under 13, and we don&apos;t knowingly collect their
          personal information.
        </p>

        <h2 className={h2}>Changes to this policy</h2>
        <p className={p}>If we change this policy, we&apos;ll post the new version here and update the date above.</p>

        <h2 className={h2}>Contact us</h2>
        <p className={p}>
          {BUSINESS}
          <br />
          Email:{" "}
          <a href={`mailto:${EMAIL}`} className={a}>
            {EMAIL}
          </a>
          <br />
          Phone:{" "}
          <a href="tel:+15419230703" className={a}>
            {PHONE}
          </a>
          <br />
          Office addresses are listed on our <Link href="/contact" className={a}>Contact page</Link>.
        </p>
      </div>
    </div>
  );
}
