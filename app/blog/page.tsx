import type { Metadata } from "next";
import Link from "next/link";
import { journal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Development notes",
  description: "Notes on building responsive websites, CRM workflows and API integrations.",
};

export default function JournalPage() {
  return (
    <main className="subpage">
      <Link className="back-link" href="/">
        ← Back to portfolio
      </Link>
      <span className="eyebrow">DEVELOPMENT NOTES</span>
      <h1>
        Ideas from
        <br />
        <span>the build.</span>
      </h1>
      <div className="journal-list">
        {journal.map((post) => (
          <Link className="journal-card" href={`/blog/${post.slug}`} key={post.slug}>
            <div className="journal-meta">
              <span>{post.category}</span>
              <span>{post.date}</span>
            </div>
            <h2>
              {post.title}
              <span aria-hidden="true">↗</span>
            </h2>
            <p>{post.intro}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
