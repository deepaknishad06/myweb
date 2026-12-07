module.exports = [
  52289,
  (a) => {
    "use strict";
    var b = a.i(7997),
      c = a.i(95936),
      d = a.i(76573);
    a.s([
      "default",
      0,
      function () {
        return (0, b.jsxs)("main", {
          className: "subpage",
          children: [
            (0, b.jsx)(c.default, {
              className: "back-link",
              href: "/",
              children: "← Back to studio",
            }),
            (0, b.jsx)("span", { className: "eyebrow", children: "THOUGHTS FROM THE STUDIO" }),
            (0, b.jsxs)("h1", {
              children: [
                "A few things",
                (0, b.jsx)("br", {}),
                (0, b.jsx)("span", { children: "on our mind." }),
              ],
            }),
            (0, b.jsx)("div", {
              className: "journal-list",
              children: d.j.map((a) =>
                (0, b.jsxs)(
                  c.default,
                  {
                    className: "journal-card",
                    href: `/blog/${a.slug}`,
                    children: [
                      (0, b.jsxs)("div", {
                        className: "journal-meta",
                        children: [
                          (0, b.jsx)("span", { children: a.category }),
                          (0, b.jsx)("span", { children: a.date }),
                        ],
                      }),
                      (0, b.jsxs)("h2", {
                        children: [
                          a.title,
                          (0, b.jsx)("span", { "aria-hidden": "true", children: "↗" }),
                        ],
                      }),
                      (0, b.jsx)("p", { children: a.intro }),
                    ],
                  },
                  a.slug,
                ),
              ),
            }),
          ],
        });
      },
      "metadata",
      0,
      { title: "Journal", description: "Notes on making more thoughtful digital experiences." },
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
  52921,
  function (a) {
    a.n(a.i(52289));
  },
  71385,
  (a) => {
    a.v("/_next/static/media/icon.0q8ozxc1aeczl.svg" + (globalThis.NEXT_CLIENT_ASSET_SUFFIX || ""));
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1g9sx9s2p5n81._.js.map
