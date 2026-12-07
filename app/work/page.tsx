import type { Metadata } from "next";
import Link from "next/link";
import { WorkGallery } from "@/components/work-gallery";

export const metadata: Metadata = { title: "Projects" };

export default function WorkPage() {
  return (
    <main className="subpage">
      <Link className="back-link" href="/">
        ← Back to portfolio
      </Link>
      <span className="eyebrow">FEATURED PROJECTS</span>
      <h1>
        Projects built
        <br />
        <span>for real needs.</span>
      </h1>
      <WorkGallery />
    </main>
  );
}
