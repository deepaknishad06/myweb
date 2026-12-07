(() => {
  "use strict";
  (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
    "object" == typeof document ? document.currentScript : void 0,
    41525,
    (a) => {
      var b = a.i(43476),
        c = a.i(71645),
        d = a.i(22016),
        e = a.i(15634);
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
    15634,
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
    22016,
    (a, b, c) => {
      Object.defineProperty(c, "__esModule", { value: !0 });
      var d = {
        default: function () {
          return r;
        },
        useLinkStatus: function () {
          return t;
        },
      };
      for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] });
      let f = a.r(90809),
        g = a.r(43476),
        h = f._(a.r(71645)),
        i = a.r(95057),
        j = a.r(8372),
        k = a.r(18581),
        l = a.r(18967),
        m = a.r(5550),
        n = a.r(88540),
        o = a.r(91949),
        p = a.r(73668),
        q = a.r(9396);
      function r(b) {
        var c;
        let d,
          e,
          f,
          r,
          [t, u] = (0, h.useOptimistic)(o.IDLE_LINK_STATUS),
          v = (0, h.useRef)(null),
          {
            href: w,
            as: x,
            children: y,
            prefetch: z = null,
            passHref: A,
            replace: B,
            shallow: C,
            scroll: D,
            onClick: E,
            onMouseEnter: F,
            onTouchStart: G,
            legacyBehavior: H = !1,
            onNavigate: I,
            transitionTypes: J,
            ref: K,
            unstable_dynamicOnHover: L,
            ...M
          } = b;
        ((d = y),
          H &&
            ("string" == typeof d || "number" == typeof d) &&
            (d = (0, g.jsx)("a", { children: d })));
        let N = h.default.useContext(j.AppRouterContext),
          O = !1 !== z;
        switch (z) {
          case !0:
          case "prefetch":
            e = q.AppStage.Prefetch;
            break;
          case "navigation":
            e = q.AppStage.Navigation;
            break;
          default:
            e = q.AppStage.Shell;
        }
        let P = "string" == typeof (c = x || w) ? c : (0, i.formatUrl)(c);
        if (H) {
          if (d?.$$typeof === Symbol.for("react.lazy"))
            throw Error(
              "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.",
            );
          f = h.default.Children.only(d);
        }
        let Q = H ? f && "object" == typeof f && f.ref : K,
          R,
          S = h.default.useCallback(
            (a) => (
              null !== N && (v.current = (0, o.mountLinkInstance)(a, P, N, e, O, u, R)),
              () => {
                (v.current &&
                  ((0, o.unmountLinkForCurrentNavigation)(v.current), (v.current = null)),
                  (0, o.unmountPrefetchableInstance)(a));
              }
            ),
            [O, P, N, e, u, R],
          ),
          T = {
            ref: (0, k.useMergedRef)(S, Q),
            onClick(b) {
              (H || "function" != typeof E || E(b),
                H && f.props && "function" == typeof f.props.onClick && f.props.onClick(b),
                !N ||
                  b.defaultPrevented ||
                  (function (b, c, d, e, f, g, h, i = "none") {
                    if ("u" > typeof window) {
                      let j,
                        { nodeName: k } = b.currentTarget;
                      if (
                        ("A" === k.toUpperCase() &&
                          (((j = b.currentTarget.getAttribute("target")) && "_self" !== j) ||
                            b.metaKey ||
                            b.ctrlKey ||
                            b.shiftKey ||
                            b.altKey ||
                            (b.nativeEvent && 2 === b.nativeEvent.which))) ||
                        b.currentTarget.hasAttribute("download")
                      )
                        return;
                      if (!(0, p.isLocalURL)(c)) {
                        e && (b.preventDefault(), location.replace(c));
                        return;
                      }
                      if ((b.preventDefault(), g)) {
                        let a = !1;
                        if (
                          (g({
                            preventDefault: () => {
                              a = !0;
                            },
                          }),
                          a)
                        )
                          return;
                      }
                      let { navigate: l } = a.r(32916);
                      l(
                        c,
                        e ? "replace" : "push",
                        !1 === f ? n.ScrollBehavior.NoScroll : n.ScrollBehavior.Default,
                        d.current,
                        h,
                        i,
                      );
                    }
                  })(
                    b,
                    P,
                    v,
                    B,
                    D,
                    I,
                    J,
                    !1 === z
                      ? "none"
                      : !0 === z || "prefetch" === z || "navigation" === z
                        ? "full"
                        : "auto",
                  ));
            },
            onMouseEnter(a) {
              (H || "function" != typeof F || F(a),
                H &&
                  f.props &&
                  "function" == typeof f.props.onMouseEnter &&
                  f.props.onMouseEnter(a),
                N && O && (0, o.onNavigationIntent)(a.currentTarget, !0 === L));
            },
            onTouchStart: function (a) {
              (H || "function" != typeof G || G(a),
                H &&
                  f.props &&
                  "function" == typeof f.props.onTouchStart &&
                  f.props.onTouchStart(a),
                N && O && (0, o.onNavigationIntent)(a.currentTarget, !0 === L));
            },
          };
        return (
          (0, l.isAbsoluteUrl)(P)
            ? (T.href = P)
            : (H && !A && ("a" !== f.type || "href" in f.props)) ||
              (T.href = (0, m.addBasePath)(P)),
          (r = H ? h.default.cloneElement(f, T) : (0, g.jsx)("a", { ...M, ...T, children: d })),
          (0, g.jsx)(s.Provider, { value: t, children: r })
        );
      }
      let s = (0, h.createContext)(o.IDLE_LINK_STATUS),
        t = () => (0, h.useContext)(s);
      ("function" == typeof c.default || ("object" == typeof c.default && null !== c.default)) &&
        void 0 === c.default.__esModule &&
        (Object.defineProperty(c.default, "__esModule", { value: !0 }),
        Object.assign(c.default, c),
        (b.exports = c.default));
    },
    18581,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "useMergedRef", {
          enumerable: !0,
          get: function () {
            return e;
          },
        }));
      let d = a.r(71645);
      function e(a, b) {
        let c = (0, d.useRef)(null),
          e = (0, d.useRef)(null);
        return (0, d.useCallback)(
          (d) => {
            if (null === d) {
              let a = c.current;
              a && ((c.current = null), a());
              let b = e.current;
              b && ((e.current = null), b());
            } else (a && (c.current = f(a, d)), b && (e.current = f(b, d)));
          },
          [a, b],
        );
      }
      function f(a, b) {
        if ("function" != typeof a)
          return (
            (a.current = b),
            () => {
              a.current = null;
            }
          );
        {
          let c = a(b);
          return "function" == typeof c ? c : () => a(null);
        }
      }
      ("function" == typeof c.default || ("object" == typeof c.default && null !== c.default)) &&
        void 0 === c.default.__esModule &&
        (Object.defineProperty(c.default, "__esModule", { value: !0 }),
        Object.assign(c.default, c),
        (b.exports = c.default));
    },
    95057,
    (a, b, c) => {
      Object.defineProperty(c, "__esModule", { value: !0 });
      var d = {
        formatUrl: function () {
          return h;
        },
        formatWithValidation: function () {
          return j;
        },
        urlObjectKeys: function () {
          return i;
        },
      };
      for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] });
      let f = a.r(90809)._(a.r(98183)),
        g = /https?|ftp|gopher|file/;
      function h(a) {
        let { auth: b, hostname: c } = a,
          d = a.protocol || "",
          e = a.pathname || "",
          h = a.hash || "",
          i = a.query || "",
          j = !1;
        ((b = b ? encodeURIComponent(b).replace(/%3A/i, ":") + "@" : ""),
          a.host
            ? (j = b + a.host)
            : c && ((j = b + (~c.indexOf(":") ? `[${c}]` : c)), a.port && (j += ":" + a.port)),
          i && "object" == typeof i && (i = String(f.urlQueryToSearchParams(i))));
        let k = a.search || (i && `?${i}`) || "";
        return (
          d && !d.endsWith(":") && (d += ":"),
          a.slashes || ((!d || g.test(d)) && !1 !== j)
            ? ((j = "//" + (j || "")), e && "/" !== e[0] && (e = "/" + e))
            : j || (j = ""),
          h && "#" !== h[0] && (h = "#" + h),
          k && "?" !== k[0] && (k = "?" + k),
          (e = e.replace(/[?#]/g, encodeURIComponent)),
          (k = k.replace("#", "%23")),
          `${d}${j}${e}${k}${h}`
        );
      }
      let i = [
        "auth",
        "hash",
        "host",
        "hostname",
        "href",
        "path",
        "pathname",
        "port",
        "protocol",
        "query",
        "search",
        "slashes",
      ];
      function j(a) {
        return h(a);
      }
    },
    73668,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "isLocalURL", {
          enumerable: !0,
          get: function () {
            return f;
          },
        }));
      let d = a.r(18967),
        e = a.r(52817);
      function f(a) {
        if (!(0, d.isAbsoluteUrl)(a)) return !0;
        try {
          let b = (0, d.getLocationOrigin)(),
            c = new URL(a, b);
          return c.origin === b && (0, e.hasBasePath)(c.pathname);
        } catch (a) {
          return !1;
        }
      }
    },
    18967,
    (a, b, c) => {
      Object.defineProperty(c, "__esModule", { value: !0 });
      var d = {
        DecodeError: function () {
          return q;
        },
        MiddlewareNotFoundError: function () {
          return u;
        },
        MissingStaticPage: function () {
          return t;
        },
        NormalizeError: function () {
          return r;
        },
        PageNotFoundError: function () {
          return s;
        },
        SP: function () {
          return o;
        },
        ST: function () {
          return p;
        },
        WEB_VITALS: function () {
          return f;
        },
        execOnce: function () {
          return g;
        },
        getDisplayName: function () {
          return l;
        },
        getLocationOrigin: function () {
          return j;
        },
        getURL: function () {
          return k;
        },
        isAbsoluteUrl: function () {
          return i;
        },
        isResSent: function () {
          return m;
        },
        loadGetInitialProps: function () {
          return async function a(b, c) {
            let d = c.res || (c.ctx && c.ctx.res);
            if (!b.getInitialProps)
              return c.ctx && c.Component ? { pageProps: await a(c.Component, c.ctx) } : {};
            let e = await b.getInitialProps(c);
            if (d && m(d)) return e;
            if (!e)
              throw Error(
                `"${l(b)}.getInitialProps()" should resolve to an object. But found "${e}" instead.`,
              );
            return e;
          };
        },
        normalizeRepeatedSlashes: function () {
          return n;
        },
        stringifyError: function () {
          return v;
        },
      };
      for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] });
      let f = ["CLS", "FCP", "INP", "LCP", "TTFB"];
      function g(a) {
        let b,
          c = !1;
        return (...d) => (c || ((c = !0), (b = a(...d))), b);
      }
      let h = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
        i = (a) => {
          let b = a.charCodeAt(0);
          return !!((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) && h.test(a);
        };
      function j() {
        let { protocol: a, hostname: b, port: c } = window.location;
        return `${a}//${b}${c ? ":" + c : ""}`;
      }
      function k() {
        let { href: a } = window.location,
          b = j();
        return a.substring(b.length);
      }
      function l(a) {
        return "string" == typeof a ? a : a.displayName || a.name || "Unknown";
      }
      function m(a) {
        return a.finished || a.headersSent;
      }
      function n(a) {
        let b = a.split("?");
        return (
          b[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (b[1] ? `?${b.slice(1).join("?")}` : "")
        );
      }
      let o = "u" > typeof performance,
        p =
          o &&
          ["mark", "measure", "getEntriesByName"].every((a) => "function" == typeof performance[a]);
      class q extends Error {}
      class r extends Error {}
      class s extends Error {
        constructor(a) {
          (super(),
            (this.code = "ENOENT"),
            (this.name = "PageNotFoundError"),
            (this.message = `Cannot find module for page: ${a}`));
        }
      }
      class t extends Error {
        constructor(a, b) {
          (super(), (this.message = `Failed to load static file for page: ${a} ${b}`));
        }
      }
      class u extends Error {
        constructor() {
          (super(), (this.code = "ENOENT"), (this.message = "Cannot find the middleware module"));
        }
      }
      function v(a) {
        return JSON.stringify({ message: a.message, stack: a.stack });
      }
    },
  ]);
})();
