module.exports = [
  33290,
  (a) => {
    "use strict";
    var b = a.i(7997),
      c = a.i(13478);
    let d = {
      className: c.default.className,
      style: { fontFamily: "'Space Grotesk', 'Space Grotesk Fallback'", fontStyle: "normal" },
    };
    null != c.default.variable && (d.variable = c.default.variable);
    var e = a.i(6140);
    let f = {
      className: e.default.className,
      style: { fontFamily: "'Inter', 'Inter Fallback'", fontStyle: "normal" },
    };
    null != e.default.variable && (f.variable = e.default.variable);
    var g = a.i(2730);
    let h = {
      className: g.default.className,
      style: { fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback'", fontStyle: "normal" },
    };
    null != g.default.variable && (h.variable = g.default.variable);
    var i = a.i(19089);
    let j = {
      metadataBase: new URL("https://perfectweb.dev"),
      title: {
        default: "Perfect web dev® — Digital experiences with a pulse",
        template: "%s — Perfect web dev®",
      },
      description: i.s.description,
      applicationName: i.s.name,
      alternates: { canonical: "/" },
      openGraph: {
        type: "website",
        url: "https://perfectweb.dev",
        siteName: i.s.name,
        title: "Perfect web dev® — Digital experiences with a pulse",
        description: i.s.tagline,
      },
      twitter: { card: "summary_large_image", title: "Perfect web dev®", description: i.s.tagline },
      robots: { index: !0, follow: !0 },
    };
    a.s(
      [
        "default",
        0,
        function ({ children: a }) {
          let c = {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                name: i.s.name,
                url: "https://perfectweb.dev",
                description: i.s.description,
                email: i.s.email,
                sameAs: [i.s.whatsapp],
              },
              {
                "@type": "WebSite",
                name: i.s.name,
                url: "https://perfectweb.dev",
                description: i.s.tagline,
              },
              {
                "@type": "Service",
                name: "Digital strategy, design and development",
                provider: { "@type": "Organization", name: i.s.name },
                serviceType: ["Web development", "Digital strategy", "Digital design"],
                areaServed: "Worldwide",
              },
            ],
          };
          return (0, b.jsx)("html", {
            lang: "en",
            className: `${d.variable} ${f.variable} ${h.variable}`,
            children: (0, b.jsxs)("body", {
              children: [
                (0, b.jsx)("a", {
                  className: "skip-link",
                  href: "#main",
                  children: "Skip to content",
                }),
                (0, b.jsx)("script", {
                  type: "application/ld+json",
                  dangerouslySetInnerHTML: { __html: JSON.stringify(c) },
                }),
                a,
              ],
            }),
          });
        },
        "metadata",
        0,
        j,
        "viewport",
        0,
        { themeColor: "#05060a", colorScheme: "dark" },
      ],
      33290,
    );
  },
  6140,
  (a) => {
    a.v({ className: "-2Pd1W_className", variable: "-2Pd1W_variable" });
  },
  2730,
  (a) => {
    a.v({ className: "BrHHUG_className", variable: "BrHHUG_variable" });
  },
  13478,
  (a) => {
    a.v({ className: "_1nEfJq_className", variable: "_1nEfJq_variable" });
  },
  70864,
  function (a) {
    a.n(a.i(33290));
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0v7pubgwmcc1t._.js.map
