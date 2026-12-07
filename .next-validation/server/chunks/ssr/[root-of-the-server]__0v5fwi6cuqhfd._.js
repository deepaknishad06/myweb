module.exports = [
  48760,
  (a) => {
    "use strict";
    let b = { src: a.i(71385).default, width: 64, height: 64 };
    a.s(["default", 0, b]);
  },
  85436,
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
          g = e._.find((a) => a.slug === f);
        return (
          g || (0, d.notFound)(),
          (0, b.jsxs)("main", {
            className: "subpage service-subpage",
            children: [
              (0, b.jsx)(c.default, {
                className: "back-link",
                href: "/#services",
                children: "← Back to the studio",
              }),
              (0, b.jsx)("span", {
                className: "eyebrow",
                children: "A THOUGHTFUL PARTNER FOR WHAT'S NEXT",
              }),
              (0, b.jsxs)("h1", {
                children: [
                  g.title.split(" ").slice(0, -1).join(" "),
                  (0, b.jsx)("br", {}),
                  (0, b.jsx)("span", { children: g.title.split(" ").at(-1) }),
                ],
              }),
              (0, b.jsx)("p", { className: "case-intro", children: g.intro }),
              (0, b.jsx)("p", { className: "service-body", children: g.body }),
              (0, b.jsxs)("div", {
                className: "service-capabilities",
                children: [
                  (0, b.jsx)("span", { className: "eyebrow", children: "HOW WE CAN HELP" }),
                  (0, b.jsx)("ul", {
                    children: g.capabilities.map((a) =>
                      (0, b.jsxs)(
                        "li",
                        {
                          children: [
                            a,
                            (0, b.jsx)("span", { "aria-hidden": "true", children: "↗" }),
                          ],
                        },
                        a,
                      ),
                    ),
                  }),
                ],
              }),
              (0, b.jsxs)(c.default, {
                className: "button button-light",
                href: "/#contact",
                children: [
                  "Tell us what you're thinking ",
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
          c = e._.find((a) => a.slug === b);
        return c ? { title: c.title, description: c.intro } : {};
      },
      "generateStaticParams",
      0,
      function () {
        return e._.map(({ slug: a }) => ({ slug: a }));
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
  43854,
  function (a) {
    a.n(a.i(85436));
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0v5fwi6cuqhfd._.js.map
