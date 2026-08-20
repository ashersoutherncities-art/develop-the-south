import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Develop the South",
  description:
    "How Develop the South collects, uses, and protects the information you share with us.",
};

const UPDATED = "August 20, 2026";

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">{heading}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed opacity-90">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <Link href="/" className="text-sm opacity-60 hover:opacity-100">
          ← Back
        </Link>
        <h1 className="mt-4 text-3xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-sm opacity-60">Last updated: {UPDATED}</p>
        <p className="mt-6 text-sm leading-relaxed opacity-90">
          Develop the South, operated by Southern Cities Enterprises (&ldquo;we,&rdquo;
          &ldquo;us,&rdquo; &ldquo;our&rdquo;), respects your privacy. This policy explains what
          information we collect when you use developthesouth.com or contact us, how we use it,
          who we share it with, and the choices you have.
        </p>

        <Section heading="Information we collect">
          <p>
            <strong className="font-semibold">Information you give us.</strong> When you submit a
            contact form, sign up for our newsletter, request a course or event, or otherwise
            reach out, we collect what you choose to provide, which may include your name, email
            address, phone number, company, and any message you write.
          </p>
          <p>
            <strong className="font-semibold">Information collected automatically.</strong> When
            you visit the site, our hosting and analytics providers record basic technical
            information such as your IP address, browser and device type, and the pages you view.
          </p>
        </Section>

        <Section heading="How we use your information">
          <ul className="list-disc pl-6 space-y-1">
            <li>To respond to your questions and follow up about our programs</li>
            <li>To send you the newsletter, courses, event invitations, and updates you signed up for</li>
            <li>To operate, secure, and improve this site</li>
            <li>To meet our legal and regulatory obligations</li>
          </ul>
        </Section>

        <Section heading="How we share information">
          <p>We do not sell your personal information. We share it only with:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Service providers that run parts of our business under contract (hosting, email delivery, analytics)</li>
            <li>Legal authorities when required by law, subpoena, or to protect our rights</li>
            <li>Any successor entity if our business is merged, acquired, or reorganized</li>
          </ul>
        </Section>

        <Section heading="Your choices">
          <ul className="list-disc pl-6 space-y-1">
            <li>Unsubscribe from any marketing email using the link at the bottom</li>
            <li>Email us to ask what we hold about you, or to have it corrected or deleted</li>
          </ul>
        </Section>

        <Section heading="Children's privacy">
          <p>
            This site is intended for adults. We do not knowingly collect personal information
            from anyone under 18. If you believe a child has provided us information, contact us
            and we will delete it.
          </p>
        </Section>

        <Section heading="Changes to this policy">
          <p>
            We may update this policy as our business or the law changes. When we do, we will
            revise the &ldquo;last updated&rdquo; date at the top of this page.
          </p>
        </Section>

        <Section heading="Contact us">
          <p>Questions about this policy:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Email:{" "}
              <a href="mailto:asher@developthesouth.com" className="font-semibold underline">
                asher@developthesouth.com
              </a>
            </li>
            <li>Mail: Southern Cities Enterprises, Charlotte, North Carolina</li>
          </ul>
        </Section>
      </div>
    </main>
  );
}
