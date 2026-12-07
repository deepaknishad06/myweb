module.exports = [
  (() => {
    "use strict";
    return [
      47723,
      (a) => {
        var b = a.i(87924),
          c = a.i(72131),
          d = a.i(38246),
          e = a.i(68623);
        let f = ["All", "Hospitality", "Commerce", "Technology"];
        a.s([
          "WorkGallery",
          0,
          function () {
            let [a, g] = (0, c.useState)("All"),
              h = (0, c.useMemo)(
                () => ("All" === a ? e.c : e.c.filter((b) => b.category.startsWith(a))),
                [a],
              );
            return (0, b.jsxs)(b.Fragment, {
              children: [
                (0, b.jsx)("div", {
                  className: "work-filters",
                  role: "group",
                  "aria-label": "Filter projects by industry",
                  children: f.map((c) =>
                    (0, b.jsx)(
                      "button",
                      {
                        type: "button",
                        className: a === c ? "is-active" : "",
                        "aria-pressed": a === c,
                        onClick: () => g(c),
                        children: c,
                      },
                      c,
                    ),
                  ),
                }),
                (0, b.jsxs)("div", {
                  className: "work-grid",
                  children: [
                    h.map((a) =>
                      (0, b.jsx)(
                        "article",
                        {
                          className: "work-card",
                          children: (0, b.jsxs)(d.default, {
                            href: `/work/${a.slug}`,
                            "aria-label": `View ${a.name} case study`,
                            children: [
                              (0, b.jsx)("div", {
                                className: "work-image",
                                style: { backgroundImage: `url("${a.image}")` },
                              }),
                              (0, b.jsxs)("span", {
                                className: "eyebrow",
                                children: [a.category, " · ", a.year],
                              }),
                              (0, b.jsx)("h2", { children: a.name }),
                              (0, b.jsx)("p", { children: a.description }),
                            ],
                          }),
                        },
                        a.slug,
                      ),
                    ),
                    0 === h.length &&
                      (0, b.jsx)("p", {
                        className: "empty-work",
                        children: "More stories are on their way. Tell us about yours.",
                      }),
                  ],
                }),
              ],
            });
          },
        ]);
      },
      68623,
      (a) => {
        a.s([
          "c",
          0,
          [
            {
              name: "Onda House",
              category: "Hospitality · Digital flagship",
              year: "2025",
              description: "A quiet digital escape for a place made to slow you down.",
              image:
                "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
              accent: "#c5a985",
              slug: "onda-house",
            },
            {
              name: "Forma Objects",
              category: "Commerce · Art direction",
              year: "2025",
              description: "A tactile new home for objects designed to last.",
              image:
                "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=85",
              accent: "#bbc7db",
              slug: "forma-objects",
            },
            {
              name: "Northstar",
              category: "Technology · Brand platform",
              year: "2024",
              description: "Turning a complex climate platform into a clear point of view.",
              image:
                "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=85",
              accent: "#6485d8",
              slug: "northstar",
            },
          ],
          "s",
          0,
          {
            name: "Perfect web dev",
            tagline: "We build websites that feel alive.",
            description:
              "An independent digital studio building distinctive websites and digital products for ambitious brands.",
            email: "hello@perfectweb.dev",
            whatsapp: "https://wa.me/15550142738",
            booking: "mailto:hello@perfectweb.dev?subject=Book%20a%20studio%20call",
            colors: {
              void: "#05060a",
              ink: "#0b0d14",
              blue: "#3b82f6",
              violet: "#8b5cf6",
              cyan: "#22d3ee",
              pink: "#f472b6",
              text: "#e6e8ef",
            },
            navigation: [
              { label: "Studio", href: "#studio" },
              { label: "Services", href: "#services" },
              { label: "Selected work", href: "#work" },
              { label: "Contact", href: "#contact" },
            ],
          },
        ]);
      },
      42602,
      (a, b, c) => {
        b.exports = a.r(18622);
      },
      9270,
      (a, b, c) => {
        b.exports = a.r(42602).vendored.contexts.AppRouterContext;
      },
      87924,
      (a, b, c) => {
        b.exports = a.r(42602).vendored["react-ssr"].ReactJsxRuntime;
      },
      38783,
      (a, b, c) => {
        b.exports = a.r(42602).vendored["react-ssr"].ReactServerDOMTurbopackClient;
      },
      72131,
      (a, b, c) => {
        b.exports = a.r(42602).vendored["react-ssr"].React;
      },
    ];
  })(),
  18622,
  (a, b, c) => {
    b.exports = a.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js", () =>
      require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"),
    );
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0eefw937p1h_9._.js.map
