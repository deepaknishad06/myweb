import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/brand-config";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <main className="subpage subpage-copy legal-page">
      <Link className="back-link" href="/">
        ← Back to portfolio
      </Link>
      <span className="eyebrow">THE IMPORTANT BITS</span>
      <h1>
        Terms of
        <br />
        <span>the universe.</span>
      </h1>
      <p>
        This website is provided for general information about Deepak&apos;s work and services.
        Project scope, fees, delivery dates, ownership and support are agreed separately in writing.
      </p>
      <p>
        All content on this website is provided for viewing and may not be reproduced or used
        commercially without permission. External links are provided for convenience; we are not
        responsible for third-party sites.
      </p>
      <p>
        For questions, contact <a href={`mailto:${brand.email}`}>{brand.email}</a>.
      </p>
      <p className="legal-updated">Last updated: December 2026.</p>
    </main>
  );
}
