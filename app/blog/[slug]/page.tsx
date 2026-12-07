import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { journal } from "@/lib/content";

export function generateStaticParams() {
  return journal.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = journal.find((item) => item.slug === slug);
  return post ? { title: post.title, description: post.intro } : {};
}

export default async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journal.find((item) => item.slug === slug);
  if (!post) notFound();
  return (
    <article className="subpage article-page">
      <Link className="back-link" href="/blog">
        ← Back to development notes
      </Link>
      <span className="eyebrow">
        {post.category} · {post.date}
      </span>
      <h1>{post.title}</h1>
      <p className="article-intro">{post.intro}</p>
      <div className="article-body">
        {post.body.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Link className="button button-light" href="/#contact">
        Make something together <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
