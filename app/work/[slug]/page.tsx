import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/content";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);
  return project ? { title: project.name, description: project.description } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="case-study subpage">
      <Link className="back-link" href="/work">
        ← Back to projects
      </Link>
      <span className="eyebrow">{project.category}</span>
      <h1>
        {project.name}
        <br />
        <span>Project overview.</span>
      </h1>
      <p className="case-intro">{project.description}</p>
      <div
        className="case-hero-image project-art"
        style={{
          backgroundImage: `radial-gradient(circle at 72% 28%, ${project.accent}88, transparent 30%), linear-gradient(135deg, ${project.accent}55, #080a10 76%)`,
        }}
        aria-hidden="true"
      >
        <span className="project-image-wordmark">{project.shortName}</span>
        <span className="project-image-caption">{project.category}</span>
      </div>
      <div className="case-copy-grid">
        <div>
          <span className="eyebrow">PROJECT TYPE</span>
          <p>{project.category}</p>
        </div>
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <p>{project.description}</p>
        </div>
      </div>
      {project.externalUrl ? (
        <a
          className="button button-light"
          href={project.externalUrl}
          target="_blank"
          rel="noreferrer"
        >
          Visit project website <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <Link className="button button-light" href="/#contact">
          Ask me about this project <span aria-hidden="true">↗</span>
        </Link>
      )}
    </main>
  );
}
