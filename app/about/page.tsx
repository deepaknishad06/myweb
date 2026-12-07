import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/brand-config";

export const metadata: Metadata = { title: "About Deepak Nishad" };

export default function AboutPage() {
  return (
    <main className="subpage subpage-copy">
      <Link className="back-link" href="/">
        ← Back to portfolio
      </Link>
      <span className="eyebrow">{brand.role}</span>
      <h1>
        I build useful
        <br />
        <span>digital products.</span>
      </h1>
      <p>
        I&apos;m Deepak Nishad, a MERN Stack Developer who loves building modern web applications
        and software that people actually use.
      </p>
      <p>
        I started with frontend development and grew into backend work, databases, API integration
        and full-stack applications. Today I build responsive websites, business management systems,
        CRM platforms and SaaS products.
      </p>
      <p>
        I enjoy real-world projects, exploring new technologies and turning complex ideas into
        functional digital products. Whether it is a clean business website or a multi-module
        platform, I focus on clean code, performance and a smooth user experience.
      </p>
      <Link className="button button-light" href="/#contact">
        Contact me <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
