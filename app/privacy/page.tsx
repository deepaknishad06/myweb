import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/brand-config";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="subpage subpage-copy legal-page">
      <Link className="back-link" href="/">
        ← Back to portfolio
      </Link>
      <span className="eyebrow">THE IMPORTANT BITS</span>
      <h1>
        Your privacy
        <br />
        <span>matters.</span>
      </h1>
      <p>
        Information submitted through the contact form is used to respond to your enquiry and
        discuss a potential project. It is not sold. Contact form submissions are sent to
        Deepak&apos;s inbox and retained only as long as needed for that conversation.
      </p>
      <p>
        If the optional assistant is enabled, your messages are sent to Anthropic to generate a
        reply. Please do not include sensitive personal information in a chat. This site does not
        currently load advertising trackers; any additional analytics or third-party services should
        be identified here before launch.
      </p>
      <p>
        Questions or data requests? Email <a href={`mailto:${brand.email}`}>{brand.email}</a>.
      </p>
      <p className="legal-updated">Last updated: December 2026.</p>
    </main>
  );
}
