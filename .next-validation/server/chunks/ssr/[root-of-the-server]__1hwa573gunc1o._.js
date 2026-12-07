module.exports = [
  48760,
  (a) => {
    "use strict";
    let b = { src: a.i(71385).default, width: 64, height: 64 };
    a.s(["default", 0, b]);
  },
  1830,
  (a) => {
    "use strict";
    var b = a.i(7997),
      c = a.i(95936);
    a.i(70396);
    var d = a.i(73727),
      e = a.i(76573);
    a.s([
      "default",
      0,
      async function ({ params: a }) {
        let { slug: f } = await a,
          g = e.F.find((a) => a.slug === f);
        return (
          g || (0, d.notFound)(),
          (0, b.jsxs)("main", {
            className: "case-study subpage",
            children: [
              (0, b.jsx)(c.default, {
                className: "back-link",
                href: "/work",
                children: "← Back to selected work",
              }),
              (0, b.jsxs)("span", { className: "eyebrow", children: [g.category, " · ", g.year] }),
              (0, b.jsxs)("h1", {
                children: [
                  g.name,
                  (0, b.jsx)("br", {}),
                  (0, b.jsx)("span", { children: "Made to matter." }),
                ],
              }),
              (0, b.jsx)("p", { className: "case-intro", children: g.description }),
              (0, b.jsx)("div", {
                className: "case-hero-image",
                style: { backgroundImage: `url("${g.image}")` },
                role: "img",
                "aria-label": `${g.name} visual`,
              }),
              (0, b.jsxs)("div", {
                className: "case-copy-grid",
                children: [
                  (0, b.jsxs)("div", {
                    children: [
                      (0, b.jsx)("span", { className: "eyebrow", children: "THE CHALLENGE" }),
                      (0, b.jsx)("p", { children: g.challenge }),
                    ],
                  }),
                  (0, b.jsxs)("div", {
                    children: [
                      (0, b.jsx)("span", { className: "eyebrow", children: "THE OUTCOME" }),
                      (0, b.jsx)("p", { children: g.outcome }),
                    ],
                  }),
                ],
              }),
              (0, b.jsxs)(c.default, {
                className: "button button-light",
                href: "/#contact",
                children: [
                  "Have a good one in mind? ",
                  (0, b.jsx)("span", { "aria-hidden": "true", children: "↗" }),
                ],
              }),
            ],
          })
        );
      },
      "generateMetadata",
      0,
      async function ({ params: a }) {
        let { slug: b } = await a,
          c = e.F.find((a) => a.slug === b);
        return c ? { title: c.name, description: c.description } : {};
      },
      "generateStaticParams",
      0,
      function () {
        return e.F.map(({ slug: a }) => ({ slug: a }));
      },
    ]);
  },
  93695,
  (a, b, c) => {
    b.exports = a.x("next/dist/shared/lib/no-fallback-error.external.js", () =>
      require("next/dist/shared/lib/no-fallback-error.external.js"),
    );
  },
  71385,
  (a) => {
    a.v("/_next/static/media/icon.0q8ozxc1aeczl.svg" + (globalThis.NEXT_CLIENT_ASSET_SUFFIX || ""));
  },
  76399,
  function (a) {
    a.n(a.i(1830));
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1hwa573gunc1o._.js.map
