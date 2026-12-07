import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/lib/content";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.title, description: service.intro } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return (
    <main className="subpage service-subpage">
      <Link className="back-link" href="/#services">
        ← Back to services
      </Link>
      <span className="eyebrow">WEB DEVELOPMENT SERVICES</span>
      <h1>
        {service.title.split(" ").slice(0, -1).join(" ")}
        <br />
        <span>{service.title.split(" ").at(-1)}</span>
      </h1>
      <p className="case-intro">{service.intro}</p>
      <p className="service-body">{service.body}</p>
      <div className="service-capabilities">
        <span className="eyebrow">WHAT&apos;S INCLUDED</span>
        <ul>
          {service.capabilities.map((capability) => (
            <li key={capability}>
              {capability}
              <span aria-hidden="true">↗</span>
            </li>
          ))}
        </ul>
      </div>
      <Link className="button button-light" href="/#contact">
        Tell me about your project <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
