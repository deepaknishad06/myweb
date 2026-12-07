import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { brand } from "@/lib/brand-config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.website),
  title: {
    default: brand.title,
    template: "%s | Deepak Nishad",
  },
  description: brand.description,
  applicationName: brand.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: brand.website,
    siteName: brand.name,
    title: brand.title,
    description: brand.description,
  },
  twitter: {
    card: "summary_large_image",
    title: brand.title,
    description: brand.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: brand.name,
        url: brand.website,
        description: brand.description,
        email: brand.email,
        telephone: brand.phone,
        jobTitle: brand.role,
        address: { "@type": "PostalAddress", addressRegion: "Punjab", addressCountry: "IN" },
        sameAs: [brand.github, brand.linkedin],
      },
      {
        "@type": "WebSite",
        name: brand.name,
        url: brand.website,
        description: brand.description,
      },
      {
        "@type": "Service",
        name: "Web development and API integration",
        provider: { "@type": "Person", name: brand.name },
        serviceType: [
          "Full stack web development",
          "CRM development",
          "SaaS development",
          "API integration",
        ],
        areaServed: "Punjab, India",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
