import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { brand } from "@/lib/brand-config";

export const metadata: Metadata = { title: "Get in touch" };

export default function ContactPage() {
  return (
    <main className="subpage contact-subpage">
      <Link className="back-link" href="/">
        ← Back to portfolio
      </Link>
      <span className="eyebrow">LET&apos;S CONNECT</span>
      <h1>
        Have a project
        <br />
        <span>in mind?</span>
      </h1>
      <div className="contact-layout">
        <ContactForm />
        <aside className="contact-aside">
          <p>Reach me directly</p>
          <a href={`mailto:${brand.email}`}>{brand.email} ↗</a>
          <a href={`tel:${brand.phone}`}>{brand.phone} ↗</a>
          <a href={brand.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp ↗
          </a>
          <a href={brand.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={brand.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </aside>
      </div>
    </main>
  );
}
