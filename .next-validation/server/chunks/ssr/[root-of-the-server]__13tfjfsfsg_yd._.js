module.exports = [
  52519,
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
          g = e.j.find((a) => a.slug === f);
        return (
          g || (0, d.notFound)(),
          (0, b.jsxs)("article", {
            className: "subpage article-page",
            children: [
              (0, b.jsx)(c.default, {
                className: "back-link",
                href: "/blog",
                children: "← Back to the journal",
              }),
              (0, b.jsxs)("span", { className: "eyebrow", children: [g.category, " · ", g.date] }),
              (0, b.jsx)("h1", { children: g.title }),
              (0, b.jsx)("p", { className: "article-intro", children: g.intro }),
              (0, b.jsx)("div", {
                className: "article-body",
                children: g.body.split("\n\n").map((a) => (0, b.jsx)("p", { children: a }, a)),
              }),
              (0, b.jsxs)(c.default, {
                className: "button button-light",
                href: "/#contact",
                children: [
                  "Make something together ",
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
          c = e.j.find((a) => a.slug === b);
        return c ? { title: c.title, description: c.intro } : {};
      },
      "generateStaticParams",
      0,
      function () {
        return e.j.map(({ slug: a }) => ({ slug: a }));
      },
    ]);
  },
  48760,
  (a) => {
    "use strict";
    let b = { src: a.i(71385).default, width: 64, height: 64 };
    a.s(["default", 0, b]);
  },
  93695,
  (a, b, c) => {
    b.exports = a.x("next/dist/shared/lib/no-fallback-error.external.js", () =>
      require("next/dist/shared/lib/no-fallback-error.external.js"),
    );
  },
  90857,
  function (a) {
    a.n(a.i(52519));
  },
  71385,
  (a) => {
    a.v("/_next/static/media/icon.0q8ozxc1aeczl.svg" + (globalThis.NEXT_CLIENT_ASSET_SUFFIX || ""));
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__13tfjfsfsg_yd._.js.map
