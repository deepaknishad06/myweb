module.exports = [
  (() => {
    "use strict";
    return [
      60978,
      (a) => {
        var b = a.i(7997),
          c = a.i(95936),
          d = a.i(25430),
          e = a.i(19089);
        a.s([
          "default",
          0,
          function () {
            return (0, b.jsxs)("main", {
              className: "subpage contact-subpage",
              children: [
                (0, b.jsx)(c.default, {
                  className: "back-link",
                  href: "/",
                  children: "← Back to studio",
                }),
                (0, b.jsx)("span", {
                  className: "eyebrow",
                  children: "GOOD THINGS START WITH A HELLO",
                }),
                (0, b.jsxs)("h1", {
                  children: [
                    "Tell us what",
                    (0, b.jsx)("br", {}),
                    (0, b.jsx)("span", { children: "you're dreaming." }),
                  ],
                }),
                (0, b.jsxs)("div", {
                  className: "contact-layout",
                  children: [
                    (0, b.jsx)(d.ContactForm, {}),
                    (0, b.jsxs)("aside", {
                      className: "contact-aside",
                      children: [
                        (0, b.jsx)("p", { children: "Prefer a proper conversation?" }),
                        (0, b.jsx)("a", { href: e.s.booking, children: "Book a studio call ↗" }),
                        (0, b.jsx)("a", {
                          href: e.s.whatsapp,
                          target: "_blank",
                          rel: "noreferrer",
                          children: "WhatsApp ↗",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
          },
          "metadata",
          0,
          { title: "Get in touch" },
        ]);
      },
      48760,
      (a) => {
        let b = { src: a.i(71385).default, width: 64, height: 64 };
        a.s(["default", 0, b]);
      },
      46391,
      (a) => {
        let b = (0, a.i(11857).registerClientReference)(
          function () {
            throw Error(
              "Attempted to call ContactForm() from the server but ContactForm is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.",
            );
          },
          "[project]/components/contact-form.tsx",
          "ContactForm",
        );
        a.s(["ContactForm", 0, b]);
      },
      25430,
      (a) => {
        var b = a.i(46391);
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
  29885,
  function (a) {
    a.n(a.i(60978));
  },
  71385,
  (a) => {
    a.v("/_next/static/media/icon.0q8ozxc1aeczl.svg" + (globalThis.NEXT_CLIENT_ASSET_SUFFIX || ""));
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0-9mqox0fwb-c._.js.map
