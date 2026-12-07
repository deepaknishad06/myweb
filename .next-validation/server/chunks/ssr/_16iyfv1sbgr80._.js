module.exports = [
  (() => {
    "use strict";
    return [
      66188,
      (a) => {
        var b = a.i(7997),
          c = a.i(95936);
        a.s([
          "default",
          0,
          function () {
            return (0, b.jsxs)("main", {
              className: "not-found",
              children: [
                (0, b.jsx)("span", { className: "eyebrow", children: "404 · LOST IN SPACE" }),
                (0, b.jsxs)("h1", {
                  children: [
                    "This page drifted",
                    (0, b.jsx)("br", {}),
                    (0, b.jsx)("span", { children: "out of orbit." }),
                  ],
                }),
                (0, b.jsx)("p", {
                  children: "Let's get you back to somewhere that feels like home.",
                }),
                (0, b.jsxs)(c.default, {
                  className: "button button-light",
                  href: "/",
                  children: [
                    "Return to earth ",
                    (0, b.jsx)("span", { "aria-hidden": "true", children: "↗" }),
                  ],
                }),
              ],
            });
          },
        ]);
      },
      97647,
      (a) => {
        var b = a.i(84707);
        a.n(b);
      },
      95936,
      (a, b, c) => {
        Object.defineProperty(c, "__esModule", { value: !0 });
        var d = {
          default: function () {
            return i;
          },
          useLinkStatus: function () {
            return h.useLinkStatus;
          },
        };
        for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] });
        let f = a.r(64240),
          g = a.r(7997),
          h = f._(a.r(97647));
        function i(a) {
          let b = a.legacyBehavior,
            c =
              "string" == typeof a.children ||
              "number" == typeof a.children ||
              "string" == typeof a.children?.type,
            d = a.children?.type?.$$typeof === Symbol.for("react.client.reference");
          return (
            !b ||
              c ||
              d ||
              (a.children?.type?.$$typeof === Symbol.for("react.lazy")
                ? console.error(
                    "Using a Lazy Component as a direct child of `<Link legacyBehavior>` from a Server Component is not supported. If you need legacyBehavior, wrap your Lazy Component in a Client Component that renders the Link's `<a>` tag.",
                  )
                : console.error(
                    "Using a Server Component as a direct child of `<Link legacyBehavior>` is not supported. If you need legacyBehavior, wrap your Server Component in a Client Component that renders the Link's `<a>` tag.",
                  )),
            (0, g.jsx)(h.default, { ...a })
          );
        }
        ("function" == typeof c.default || ("object" == typeof c.default && null !== c.default)) &&
          void 0 === c.default.__esModule &&
          (Object.defineProperty(c.default, "__esModule", { value: !0 }),
          Object.assign(c.default, c),
          (b.exports = c.default));
      },
      11857,
      (a, b, c) => {
        b.exports = a.r(24951).vendored["react-rsc"].ReactServerDOMTurbopackServer;
      },
    ];
  })(),
  2894,
  function (a) {
    a.n(a.i(66188));
  },
  84707,
  (a, b, c) => {
    let { createClientModuleProxy: d } = a.r(11857);
    a.n(d("[project]/node_modules/next/dist/client/app-dir/link.js"));
  },
];

//# sourceMappingURL=_16iyfv1sbgr80._.js.map
