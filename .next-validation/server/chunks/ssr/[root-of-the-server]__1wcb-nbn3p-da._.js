module.exports = [
  (() => {
    "use strict";
    return [
      48760,
      (a) => {
        let b = { src: a.i(71385).default, width: 64, height: 64 };
        a.s(["default", 0, b]);
      },
      82206,
      (a) => {
        var b = a.i(7997),
          c = a.i(95936),
          d = a.i(77977);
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
                (0, b.jsx)("span", { className: "eyebrow", children: "A FEW GOOD COLLABORATIONS" }),
                (0, b.jsxs)("h1", {
                  children: [
                    "Work that works",
                    (0, b.jsx)("br", {}),
                    (0, b.jsx)("span", { children: "on every level." }),
                  ],
                }),
                (0, b.jsx)(d.WorkGallery, {}),
              ],
            });
          },
          "metadata",
          0,
          { title: "Selected work" },
        ]);
      },
      23438,
      (a) => {
        let b = (0, a.i(11857).registerClientReference)(
          function () {
            throw Error(
              "Attempted to call WorkGallery() from the server but WorkGallery is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.",
            );
          },
          "[project]/components/work-gallery.tsx",
          "WorkGallery",
        );
        a.s(["WorkGallery", 0, b]);
      },
      77977,
      (a) => {
        var b = a.i(23438);
        a.n(b);
      },
    ];
  })(),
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
  29897,
  function (a) {
    a.n(a.i(82206));
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1wcb-nbn3p-da._.js.map
