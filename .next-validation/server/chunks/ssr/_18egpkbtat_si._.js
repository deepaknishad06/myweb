(() => {
  "use strict";
  module.exports = [
    67556,
    (a) => {
      var b = a.i(87924),
        c = a.i(19721),
        d = a.i(72131);
      function e(a) {
        if (void 0 === a)
          throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return a;
      }
      function f(a, b) {
        ((a.prototype = Object.create(b.prototype)),
          (a.prototype.constructor = a),
          (a.__proto__ = b));
      }
      var g,
        h,
        i,
        j,
        k,
        l,
        m,
        n,
        o,
        p,
        q,
        r,
        s,
        t,
        u,
        v,
        w,
        x,
        y,
        z,
        A,
        B,
        C,
        D,
        E,
        F = { autoSleep: 120, force3D: "auto", nullTargetWarn: 1, units: { lineHeight: "" } },
        G = { duration: 0.5, overwrite: !1, delay: 0 },
        H = 2 * Math.PI,
        I = H / 4,
        J = 0,
        K = Math.sqrt,
        L = Math.cos,
        M = Math.sin,
        N = function (a) {
          return "string" == typeof a;
        },
        O = function (a) {
          return "function" == typeof a;
        },
        P = function (a) {
          return "number" == typeof a;
        },
        Q = function (a) {
          return void 0 === a;
        },
        R = function (a) {
          return "object" == typeof a;
        },
        S = function (a) {
          return !1 !== a;
        },
        T = function () {
          return !1;
        },
        U = function (a) {
          return O(a) || N(a);
        },
        V = ("function" == typeof ArrayBuffer && ArrayBuffer.isView) || function () {},
        W = Array.isArray,
        X = /random\([^)]+\)/g,
        Y = /,\s*/g,
        Z = /(?:-?\.?\d|\.)+/gi,
        $ = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
        _ = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
        aa = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
        ab = /[+-]=-?[.\d]+/,
        ac = /[^,'"\[\]\s]+/gi,
        ad = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
        ae = {},
        af = {},
        ag = function (a, b) {
          return console.warn(
            "Invalid property",
            a,
            "set to",
            b,
            "Missing plugin? gsap.registerPlugin()",
          );
        },
        ah = function (a, b) {
          return !b && console.warn(a);
        },
        ai = function (a, b) {
          return (a && (ae[a] = b) && af && (af[a] = b)) || ae;
        },
        aj = function () {
          return 0;
        },
        ak = { suppressEvents: !0, isStart: !0, kill: !1 },
        al = { suppressEvents: !0, kill: !1 },
        am = { suppressEvents: !0 },
        an = {},
        ao = [],
        ap = {},
        aq = {},
        ar = {},
        as = 30,
        at = [],
        au = "",
        av = function (a) {
          var b,
            c,
            d = a[0];
          if ((R(d) || O(d) || (a = [a]), !(b = (d._gsap || {}).harness))) {
            for (c = at.length; c-- && !at[c].targetTest(d););
            b = at[c];
          }
          for (c = a.length; c--;)
            (a[c] && (a[c]._gsap || (a[c]._gsap = new bQ(a[c], b)))) || a.splice(c, 1);
          return a;
        },
        aw = function (a) {
          return a._gsap || av(bf(a))[0]._gsap;
        },
        ax = function (a, b, c) {
          return (c = a[b]) && O(c) ? a[b]() : (Q(c) && a.getAttribute && a.getAttribute(b)) || c;
        },
        ay = function (a, b) {
          return (a = a.split(",")).forEach(b) || a;
        },
        az = function (a) {
          return Math.round(1e5 * a) / 1e5 || 0;
        },
        aA = function (a) {
          return Math.round(1e7 * a) / 1e7 || 0;
        },
        aB = function (a, b) {
          var c = b.charAt(0),
            d = parseFloat(b.substr(2));
          return (
            (a = parseFloat(a)),
            "+" === c ? a + d : "-" === c ? a - d : "*" === c ? a * d : a / d
          );
        },
        aC = function (a, b) {
          for (var c = b.length, d = 0; 0 > a.indexOf(b[d]) && ++d < c;);
          return d < c;
        },
        aD = function () {
          var a,
            b,
            c = ao.length,
            d = ao.slice(0);
          for (ap = {}, ao.length = 0, a = 0; a < c; a++)
            (b = d[a]) && b._lazy && (b.render(b._lazy[0], b._lazy[1], !0)._lazy = 0);
        },
        aE = function (a) {
          return !!(a._initted || a._startAt || a.add);
        },
        aF = function (a, b, c, d) {
          (ao.length && !w && aD(),
            a.render(b, c, d || !!(w && b < 0 && aE(a))),
            ao.length && !w && aD());
        },
        aG = function (a) {
          var b = parseFloat(a);
          return (b || 0 === b) && (a + "").match(ac).length < 2 ? b : N(a) ? a.trim() : a;
        },
        aH = function (a) {
          return a;
        },
        aI = function (a, b) {
          for (var c in b) c in a || (a[c] = b[c]);
          return a;
        },
        aJ = function (a, b) {
          for (var c in b) a[c] = b[c];
          return a;
        },
        aK = function a(b, c) {
          for (var d in c)
            "__proto__" !== d &&
              "constructor" !== d &&
              "prototype" !== d &&
              (b[d] = R(c[d]) ? a(b[d] || (b[d] = {}), c[d]) : c[d]);
          return b;
        },
        aL = function (a, b) {
          var c,
            d = {};
          for (c in a) c in b || (d[c] = a[c]);
          return d;
        },
        aM = function (a) {
          var b,
            c = a.parent || y,
            d = a.keyframes
              ? ((b = W(a.keyframes)),
                function (a, c) {
                  for (var d in c)
                    d in a || ("duration" === d && b) || "ease" === d || (a[d] = c[d]);
                })
              : aI;
          if (S(a.inherit)) for (; c;) (d(a, c.vars.defaults), (c = c.parent || c._dp));
          return a;
        },
        aN = function (a, b) {
          for (var c = a.length, d = c === b.length; d && c-- && a[c] === b[c];);
          return c < 0;
        },
        aO = function (a, b, c, d, e) {
          (void 0 === c && (c = "_first"), void 0 === d && (d = "_last"));
          var f,
            g = a[d];
          if (e) for (f = b[e]; g && g[e] > f;) g = g._prev;
          return (
            g ? ((b._next = g._next), (g._next = b)) : ((b._next = a[c]), (a[c] = b)),
            b._next ? (b._next._prev = b) : (a[d] = b),
            (b._prev = g),
            (b.parent = b._dp = a),
            b
          );
        },
        aP = function (a, b, c, d) {
          (void 0 === c && (c = "_first"), void 0 === d && (d = "_last"));
          var e = b._prev,
            f = b._next;
          (e ? (e._next = f) : a[c] === b && (a[c] = f),
            f ? (f._prev = e) : a[d] === b && (a[d] = e),
            (b._next = b._prev = b.parent = null));
        },
        aQ = function (a, b) {
          (a.parent && (!b || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a),
            (a._act = 0));
        },
        aR = function (a, b) {
          if (a && (!b || b._end > a._dur || b._start < 0))
            for (var c = a; c;) ((c._dirty = 1), (c = c.parent));
          return a;
        },
        aS = function (a) {
          for (var b = a.parent; b && b.parent;)
            ((b._dirty = 1), b.totalDuration(), (b = b.parent));
          return a;
        },
        aT = function (a, b, c, d) {
          return (
            a._startAt &&
            (w
              ? a._startAt.revert(al)
              : (a.vars.immediateRender && !a.vars.autoRevert) || a._startAt.render(b, !0, d))
          );
        },
        aU = function (a) {
          return a._repeat ? aV(a._tTime, (a = a.duration() + a._rDelay)) * a : 0;
        },
        aV = function (a, b) {
          var c = Math.floor((a = aA(a / b)));
          return a && c === a ? c - 1 : c;
        },
        aW = function (a, b) {
          return (a - b._start) * b._ts + (b._ts >= 0 ? 0 : b._dirty ? b.totalDuration() : b._tDur);
        },
        aX = function (a) {
          return (a._end = aA(a._start + (a._tDur / Math.abs(a._ts || a._rts || 1e-8) || 0)));
        },
        aY = function (a, b) {
          var c = a._dp;
          return (
            c &&
              c.smoothChildTiming &&
              a._ts &&
              ((a._start = aA(
                c._time -
                  (a._ts > 0
                    ? b / a._ts
                    : -(((a._dirty ? a.totalDuration() : a._tDur) - b) / a._ts)),
              )),
              aX(a),
              c._dirty || aR(c, a)),
            a
          );
        },
        aZ = function (a, b) {
          var c;
          if (
            ((b._time || (!b._dur && b._initted) || (b._start < a._time && (b._dur || !b.add))) &&
              ((c = aW(a.rawTime(), b)),
              (!b._dur || bb(0, b.totalDuration(), c) - b._tTime > 1e-8) && b.render(c, !0)),
            aR(a, b)._dp && a._initted && a._time >= a._dur && a._ts)
          ) {
            if (a._dur < a.duration())
              for (c = a; c._dp;) (c.rawTime() >= 0 && c.totalTime(c._tTime), (c = c._dp));
            a._zTime = -1e-8;
          }
        },
        a$ = function (a, b, c, d) {
          return (
            b.parent && aQ(b),
            (b._start = aA(
              (P(c)
                ? c
                : !c && a2(b) && (!a._last || a._last._start >= a._time)
                  ? a._last
                    ? a._last._start
                    : a._time
                  : c || a !== y
                    ? a8(a, c, b)
                    : a._time) + b._delay,
            )),
            (b._end = aA(b._start + (b.totalDuration() / Math.abs(b.timeScale()) || 0))),
            aO(a, b, "_first", "_last", a._sort ? "_start" : 0),
            a2(b) || (a._recent = b),
            d || aZ(a, b),
            a._ts < 0 && aY(a, a._tTime),
            a
          );
        },
        a_ = function (a, b) {
          return (ae.ScrollTrigger || ag("scrollTrigger", b)) && ae.ScrollTrigger.create(b, a);
        },
        a0 = function (a, b, c, d, e) {
          return (b1(a, b, e), a._initted)
            ? !c &&
              a._pt &&
              !w &&
              ((a._dur && !1 !== a.vars.lazy) || (!a._dur && a.vars.lazy)) &&
              C !== bC.frame
              ? (ao.push(a), (a._lazy = [e, d]), 1)
              : void 0
            : 1;
        },
        a1 = function a(b) {
          var c = b.parent;
          return c && c._ts && c._initted && !c._lock && (0 > c.rawTime() || a(c));
        },
        a2 = function (a) {
          var b = a.data;
          return "isFromStart" === b || "isStart" === b;
        },
        a3 = function (a, b, c, d) {
          var e,
            f,
            g,
            h = a.ratio,
            i =
              b < 0 ||
              (!b &&
                ((!a._start && a1(a) && !(!a._initted && a2(a))) ||
                  ((a._ts < 0 || a._dp._ts < 0) && !a2(a))))
                ? 0
                : 1,
            j = a._rDelay,
            k = 0;
          if (
            (j &&
              a._repeat &&
              ((f = aV((k = bb(0, a._tDur, b)), j)),
              a._yoyo && 1 & f && (i = 1 - i),
              f !== aV(a._tTime, j) &&
                ((h = 1 - i), a.vars.repeatRefresh && a._initted && a.invalidate())),
            i !== h || w || d || 1e-8 === a._zTime || (!b && a._zTime))
          ) {
            if (!a._initted && a0(a, b, d, c, k)) return;
            for (
              g = a._zTime,
                a._zTime = b || 1e-8 * !!c,
                c || (c = b && !g),
                a.ratio = i,
                a._from && (i = 1 - i),
                a._time = 0,
                a._tTime = k,
                e = a._pt;
              e;
            )
              (e.r(i, e.d), (e = e._next));
            (b < 0 && aT(a, b, c, !0),
              a._onUpdate && !c && bq(a, "onUpdate"),
              k && a._repeat && !c && a.parent && bq(a, "onRepeat"),
              (b >= a._tDur || b < 0) &&
                a.ratio === i &&
                (i && aQ(a, 1),
                c ||
                  w ||
                  (bq(a, i ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom())));
          } else a._zTime || (a._zTime = b);
        },
        a4 = function (a, b, c) {
          var d;
          if (c > b)
            for (d = a._first; d && d._start <= c;) {
              if ("isPause" === d.data && d._start > b) return d;
              d = d._next;
            }
          else
            for (d = a._last; d && d._start >= c;) {
              if ("isPause" === d.data && d._start < b) return d;
              d = d._prev;
            }
        },
        a5 = function (a, b, c, d) {
          var e = a._repeat,
            f = aA(b) || 0,
            g = a._tTime / a._tDur;
          return (
            g && !d && (a._time *= f / a._dur),
            (a._dur = f),
            (a._tDur = e ? (e < 0 ? 1e10 : aA(f * (e + 1) + a._rDelay * e)) : f),
            g > 0 && !d && aY(a, (a._tTime = a._tDur * g)),
            a.parent && aX(a),
            c || aR(a.parent, a),
            a
          );
        },
        a6 = function (a) {
          return a instanceof bS ? aR(a) : a5(a, a._dur);
        },
        a7 = { _start: 0, endTime: aj, totalDuration: aj },
        a8 = function a(b, c, d) {
          var e,
            f,
            g,
            h = b.labels,
            i = b._recent || a7,
            j = b.duration() >= 1e8 ? i.endTime(!1) : b._dur;
          return N(c) && (isNaN(c) || c in h)
            ? ((f = c.charAt(0)),
              (g = "%" === c.substr(-1)),
              (e = c.indexOf("=")),
              "<" === f || ">" === f)
              ? (e >= 0 && (c = c.replace(/=/, "")),
                ("<" === f ? i._start : i.endTime(i._repeat >= 0)) +
                  (parseFloat(c.substr(1)) || 0) * (g ? (e < 0 ? i : d).totalDuration() / 100 : 1))
              : e < 0
                ? (c in h || (h[c] = j), h[c])
                : ((f = parseFloat(c.charAt(e - 1) + c.substr(e + 1))),
                  g && d && (f = (f / 100) * (W(d) ? d[0] : d).totalDuration()),
                  e > 1 ? a(b, c.substr(0, e - 1), d) + f : j + f)
            : null == c
              ? j
              : +c;
        },
        a9 = function (a, b, c) {
          var d,
            e,
            f = P(b[1]),
            g = (f ? 2 : 1) + (a < 2 ? 0 : 1),
            h = b[g];
          if ((f && (h.duration = b[1]), (h.parent = c), a)) {
            for (d = h, e = c; e && !("immediateRender" in d);)
              ((d = e.vars.defaults || {}), (e = S(e.vars.inherit) && e.parent));
            ((h.immediateRender = S(d.immediateRender)),
              a < 2 ? (h.runBackwards = 1) : (h.startAt = b[g - 1]));
          }
          return new b8(b[0], h, b[g + 1]);
        },
        ba = function (a, b) {
          return a || 0 === a ? b(a) : b;
        },
        bb = function (a, b, c) {
          return c < a ? a : c > b ? b : c;
        },
        bc = function (a, b) {
          return N(a) && (b = ad.exec(a)) ? b[1] : "";
        },
        bd = [].slice,
        be = function (a, b) {
          return (
            a &&
            R(a) &&
            "length" in a &&
            ((!b && !a.length) || (a.length - 1 in a && R(a[0]))) &&
            !a.nodeType &&
            a !== z
          );
        },
        bf = function (a, b, c) {
          var d;
          return x && !b && x.selector
            ? x.selector(a)
            : !N(a) || c || bD()
              ? W(a)
                ? (void 0 === d && (d = []),
                  a.forEach(function (a) {
                    var b;
                    return (N(a) && !c) || be(a, 1) ? (b = d).push.apply(b, bf(a)) : d.push(a);
                  }) || d)
                : be(a)
                  ? bd.call(a, 0)
                  : a
                    ? [a]
                    : []
              : bd.call((b || A).querySelectorAll(a), 0);
        },
        bg = function (a) {
          return (
            (a = bf(a)[0] || ah("Invalid scope") || {}),
            function (b) {
              var c = a.current || a.nativeElement || a;
              return bf(
                b,
                c.querySelectorAll
                  ? c
                  : c === a
                    ? ah("Invalid scope") || A.createElement("div")
                    : a,
              );
            }
          );
        },
        bh = function (a) {
          return a.sort(function () {
            return 0.5 - Math.random();
          });
        },
        bi = function (a) {
          if (O(a)) return a;
          var b = R(a) ? a : { each: a },
            c = bL(b.ease),
            d = b.from || 0,
            e = parseFloat(b.base) || 0,
            f = {},
            g = d > 0 && d < 1,
            h = isNaN(d) || g,
            i = b.axis,
            j = d,
            k = d;
          return (
            N(d)
              ? (j = k = { center: 0.5, edges: 0.5, end: 1 }[d] || 0)
              : !g && h && ((j = d[0]), (k = d[1])),
            function (a, g, l) {
              var m,
                n,
                o,
                p,
                q,
                r,
                s,
                t,
                u,
                v = (l || b).length,
                w = f[v];
              if (!w) {
                if (!(u = "auto" === b.grid ? 0 : (b.grid || [1, 1e8])[1])) {
                  for (s = -1e8; s < (s = l[u++].getBoundingClientRect().left) && u < v;);
                  u < v && u--;
                }
                for (
                  w = f[v] = [],
                    m = h ? Math.min(u, v) * j - 0.5 : d % u,
                    n = 1e8 === u ? 0 : h ? (v * k) / u - 0.5 : (d / u) | 0,
                    s = 0,
                    t = 1e8,
                    r = 0;
                  r < v;
                  r++
                )
                  ((o = (r % u) - m),
                    (p = n - ((r / u) | 0)),
                    (w[r] = q = i ? Math.abs("y" === i ? p : o) : K(o * o + p * p)),
                    q > s && (s = q),
                    q < t && (t = q));
                ("random" === d && bh(w),
                  (w.max = s - t),
                  (w.min = t),
                  (w.v = v =
                    (parseFloat(b.amount) ||
                      parseFloat(b.each) *
                        (u > v ? v - 1 : i ? ("y" === i ? v / u : u) : Math.max(u, v / u)) ||
                      0) * ("edges" === d ? -1 : 1)),
                  (w.b = v < 0 ? e - v : e),
                  (w.u = bc(b.amount || b.each) || 0),
                  (c = c && v < 0 ? bK(c) : c));
              }
              return ((v = (w[a] - w.min) / w.max || 0), aA(w.b + (c ? c(v) : v) * w.v) + w.u);
            }
          );
        },
        bj = function (a) {
          var b = Math.pow(10, ((a + "").split(".")[1] || "").length);
          return function (c) {
            var d = aA(Math.round(parseFloat(c) / a) * a * b);
            return (d - (d % 1)) / b + (P(c) ? 0 : bc(c));
          };
        },
        bk = function (a, b) {
          var c,
            d,
            e = W(a);
          return (
            !e &&
              R(a) &&
              ((c = e = a.radius || 1e8),
              a.values ? (d = !P((a = bf(a.values))[0])) && (c *= c) : (a = bj(a.increment))),
            ba(
              b,
              e
                ? O(a)
                  ? function (b) {
                      return Math.abs((d = a(b)) - b) <= c ? d : b;
                    }
                  : function (b) {
                      for (
                        var e,
                          f,
                          g = parseFloat(d ? b.x : b),
                          h = parseFloat(d ? b.y : 0),
                          i = 1e8,
                          j = 0,
                          k = a.length;
                        k--;
                      )
                        (e = d ? (e = a[k].x - g) * e + (f = a[k].y - h) * f : Math.abs(a[k] - g)) <
                          i && ((i = e), (j = k));
                      return ((j = !c || i <= c ? a[j] : b), d || j === b || P(b) ? j : j + bc(b));
                    }
                : bj(a),
            )
          );
        },
        bl = function (a, b, c, d) {
          return ba(W(a) ? !b : !0 === c ? ((c = 0), !1) : !d, function () {
            return W(a)
              ? a[~~(Math.random() * a.length)]
              : (d = (c = c || 1e-5) < 1 ? Math.pow(10, (c + "").length - 2) : 1) &&
                  Math.floor(
                    Math.round((a - c / 2 + Math.random() * (b - a + 0.99 * c)) / c) * c * d,
                  ) / d;
          });
        },
        bm = function (a, b, c) {
          return ba(c, function (c) {
            return a[~~b(c)];
          });
        },
        bn = function (a) {
          return a.replace(X, function (a) {
            var b = a.indexOf("[") + 1,
              c = a.substring(b || 7, b ? a.indexOf("]") : a.length - 1).split(Y);
            return bl(b ? c : +c[0], b ? 0 : +c[1], +c[2] || 1e-5);
          });
        },
        bo = function (a, b, c, d, e) {
          var f = b - a,
            g = d - c;
          return ba(e, function (b) {
            return c + (((b - a) / f) * g || 0);
          });
        },
        bp = function (a, b, c) {
          var d,
            e,
            f,
            g = a.labels,
            h = 1e8;
          for (d in g)
            (e = g[d] - b) < 0 == !!c && e && h > (e = Math.abs(e)) && ((f = d), (h = e));
          return f;
        },
        bq = function (a, b, c) {
          var d,
            e,
            f,
            g = a.vars,
            h = g[b],
            i = x,
            j = a._ctx;
          if (h)
            return (
              (d = g[b + "Params"]),
              (e = g.callbackScope || a),
              c && ao.length && aD(),
              j && (x = j),
              (f = d ? h.apply(e, d) : h.call(e)),
              (x = i),
              f
            );
        },
        br = function (a) {
          return (
            aQ(a),
            a.scrollTrigger && a.scrollTrigger.kill(!!w),
            1 > a.progress() && bq(a, "onInterrupt"),
            a
          );
        },
        bs = [],
        bt = function (a) {
          if (a)
            if (((a = (!a.name && a.default) || a), T() || a.headless)) {
              var b = a.name,
                c = O(a),
                d =
                  b && !c && a.init
                    ? function () {
                        this._props = [];
                      }
                    : a,
                e = { init: aj, render: ch, add: b$, kill: cj, modifier: ci, rawVars: 0 },
                f = { targetTest: 0, get: 0, getSetter: cd, aliases: {}, register: 0 };
              if ((bD(), a !== d)) {
                if (aq[b]) return;
                (aI(d, aI(aL(a, e), f)),
                  aJ(d.prototype, aJ(e, aL(a, f))),
                  (aq[(d.prop = b)] = d),
                  a.targetTest && (at.push(d), (an[b] = 1)),
                  (b = ("css" === b ? "CSS" : b.charAt(0).toUpperCase() + b.substr(1)) + "Plugin"));
              }
              (ai(b, d), a.register && a.register(cA, d, cm));
            } else bs.push(a);
        },
        bu = {
          aqua: [0, 255, 255],
          lime: [0, 255, 0],
          silver: [192, 192, 192],
          black: [0, 0, 0],
          maroon: [128, 0, 0],
          teal: [0, 128, 128],
          blue: [0, 0, 255],
          navy: [0, 0, 128],
          white: [255, 255, 255],
          olive: [128, 128, 0],
          yellow: [255, 255, 0],
          orange: [255, 165, 0],
          gray: [128, 128, 128],
          purple: [128, 0, 128],
          green: [0, 128, 0],
          red: [255, 0, 0],
          pink: [255, 192, 203],
          cyan: [0, 255, 255],
          transparent: [255, 255, 255, 0],
        },
        bv = function (a, b, c) {
          return (
            ((6 * (a += a < 0 ? 1 : a > 1 ? -1 : 0) < 1
              ? b + (c - b) * a * 6
              : a < 0.5
                ? c
                : 3 * a < 2
                  ? b + (c - b) * (2 / 3 - a) * 6
                  : b) *
              255 +
              0.5) |
            0
          );
        },
        bw = function (a, b, c) {
          var d,
            e,
            f,
            g,
            h,
            i,
            j,
            k,
            l,
            m,
            n = a ? (P(a) ? [a >> 16, (a >> 8) & 255, 255 & a] : 0) : bu.black;
          if (!n) {
            if (("," === a.substr(-1) && (a = a.substr(0, a.length - 1)), bu[a])) n = bu[a];
            else if ("#" === a.charAt(0)) {
              if (
                (a.length < 6 &&
                  ((d = a.charAt(1)),
                  (a =
                    "#" +
                    d +
                    d +
                    (e = a.charAt(2)) +
                    e +
                    (f = a.charAt(3)) +
                    f +
                    (5 === a.length ? a.charAt(4) + a.charAt(4) : ""))),
                9 === a.length)
              )
                return [
                  (n = parseInt(a.substr(1, 6), 16)) >> 16,
                  (n >> 8) & 255,
                  255 & n,
                  parseInt(a.substr(7), 16) / 255,
                ];
              n = [(a = parseInt(a.substr(1), 16)) >> 16, (a >> 8) & 255, 255 & a];
            } else if ("hsl" === a.substr(0, 3))
              if (((n = m = a.match(Z)), b)) {
                if (~a.indexOf("=")) return ((n = a.match($)), c && n.length < 4 && (n[3] = 1), n);
              } else
                ((g = (n[0] % 360) / 360),
                  (h = n[1] / 100),
                  (e = (i = n[2] / 100) <= 0.5 ? i * (h + 1) : i + h - i * h),
                  (d = 2 * i - e),
                  n.length > 3 && (n[3] *= 1),
                  (n[0] = bv(g + 1 / 3, d, e)),
                  (n[1] = bv(g, d, e)),
                  (n[2] = bv(g - 1 / 3, d, e)));
            else n = a.match(Z) || bu.transparent;
            n = n.map(Number);
          }
          return (
            b &&
              !m &&
              ((d = n[0] / 255),
              (i =
                ((j = Math.max(d, (e = n[1] / 255), (f = n[2] / 255))) + (k = Math.min(d, e, f))) /
                2),
              j === k
                ? (g = h = 0)
                : ((l = j - k),
                  (h = i > 0.5 ? l / (2 - j - k) : l / (j + k)),
                  (g =
                    (j === d
                      ? (e - f) / l + 6 * (e < f)
                      : j === e
                        ? (f - d) / l + 2
                        : (d - e) / l + 4) * 60)),
              (n[0] = ~~(g + 0.5)),
              (n[1] = ~~(100 * h + 0.5)),
              (n[2] = ~~(100 * i + 0.5))),
            c && n.length < 4 && (n[3] = 1),
            n
          );
        },
        bx = function (a) {
          var b = [],
            c = [],
            d = -1;
          return (
            a.split(bz).forEach(function (a) {
              var e = a.match(_) || [];
              (b.push.apply(b, e), c.push((d += e.length + 1)));
            }),
            (b.c = c),
            b
          );
        },
        by = function (a, b, c) {
          var d,
            e,
            f,
            g,
            h = "",
            i = (a + h).match(bz),
            j = b ? "hsla(" : "rgba(",
            k = 0;
          if (!i) return a;
          if (
            ((i = i.map(function (a) {
              return (
                (a = bw(a, b, 1)) &&
                j + (b ? a[0] + "," + a[1] + "%," + a[2] + "%," + a[3] : a.join(",")) + ")"
              );
            })),
            c && ((f = bx(a)), (d = c.c).join(h) !== f.c.join(h)))
          )
            for (g = (e = a.replace(bz, "1").split(_)).length - 1; k < g; k++)
              h +=
                e[k] +
                (~d.indexOf(k)
                  ? i.shift() || j + "0,0,0,0)"
                  : (f.length ? f : i.length ? i : c).shift());
          if (!e) for (g = (e = a.split(bz)).length - 1; k < g; k++) h += e[k] + i[k];
          return h + e[g];
        },
        bz = (function () {
          var a,
            b = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";
          for (a in bu) b += "|" + a + "\\b";
          return RegExp(b + ")", "gi");
        })(),
        bA = /hsl[a]?\(/,
        bB = function (a) {
          var b,
            c = a.join(" ");
          if (((bz.lastIndex = 0), bz.test(c)))
            return ((b = bA.test(c)), (a[1] = by(a[1], b)), (a[0] = by(a[0], b, bx(a[1]))), !0);
        },
        bC =
          ((m = Date.now),
          (n = 500),
          (o = 33),
          (q = p = m()),
          (r = 1e3 / 240),
          (s = 1e3 / 240),
          (t = []),
          (u = function a(b) {
            var c,
              d,
              e,
              f,
              i = m() - q,
              u = !0 === b;
            if (
              ((i > n || i < 0) && (p += i - o),
              (q += i),
              ((c = (e = q - p) - s) > 0 || u) &&
                ((f = ++j.frame),
                (k = e - 1e3 * j.time),
                (j.time = e /= 1e3),
                (s += c + (c >= r ? 0 : r - c)),
                (d = 1)),
              u || (g = h(a)),
              d)
            )
              for (l = 0; l < t.length; l++) t[l](e, k, f, b);
          }),
          (j = {
            time: 0,
            frame: 0,
            tick: function () {
              u(!0);
            },
            deltaRatio: function (a) {
              return k / (1e3 / (a || 60));
            },
            wake: function () {
              B &&
                (T(),
                (i = "u" > typeof requestAnimationFrame && requestAnimationFrame),
                g && j.sleep(),
                (h =
                  i ||
                  function (a) {
                    return setTimeout(a, (s - 1e3 * j.time + 1) | 0);
                  }),
                (E = 1),
                u(2));
            },
            sleep: function () {
              ((i ? cancelAnimationFrame : clearTimeout)(g), (E = 0), (h = aj));
            },
            lagSmoothing: function (a, b) {
              o = Math.min(b || 33, (n = a || 1 / 0));
            },
            fps: function (a) {
              ((r = 1e3 / (a || 240)), (s = 1e3 * j.time + r));
            },
            add: function (a, b, c) {
              var d = b
                ? function (b, c, e, f) {
                    (a(b, c, e, f), j.remove(d));
                  }
                : a;
              return (j.remove(a), t[c ? "unshift" : "push"](d), bD(), d);
            },
            remove: function (a, b) {
              ~(b = t.indexOf(a)) && t.splice(b, 1) && l >= b && l--;
            },
            _listeners: t,
          })),
        bD = function () {
          return !E && bC.wake();
        },
        bE = {},
        bF = /^[\d.\-M][\d.\-,\s]/,
        bG = /["']/g,
        bH = function (a) {
          for (
            var b,
              c,
              d,
              e = {},
              f = a.substr(1, a.length - 3).split(":"),
              g = f[0],
              h = 1,
              i = f.length;
            h < i;
            h++
          )
            ((c = f[h]),
              (b = h !== i - 1 ? c.lastIndexOf(",") : c.length),
              (d = c.substr(0, b)),
              (e[g] = isNaN(d) ? d.replace(bG, "").trim() : +d),
              (g = c.substr(b + 1).trim()));
          return e;
        },
        bI = function (a) {
          var b = a.indexOf("(") + 1,
            c = a.indexOf(")"),
            d = a.indexOf("(", b);
          return a.substring(b, ~d && d < c ? a.indexOf(")", c + 1) : c);
        },
        bJ = function (a) {
          var b = (a + "").split("("),
            c = bE[b[0]];
          return c && b.length > 1 && c.config
            ? c.config.apply(null, ~a.indexOf("{") ? [bH(b[1])] : bI(a).split(",").map(aG))
            : bE._CE && bF.test(a)
              ? bE._CE("", a)
              : c;
        },
        bK = function (a) {
          return function (b) {
            return 1 - a(1 - b);
          };
        },
        bL = function (a, b) {
          return (a && (O(a) ? a : bE[a] || bJ(a))) || b;
        },
        bM = function (a, b, c, d) {
          (void 0 === c &&
            (c = function (a) {
              return 1 - b(1 - a);
            }),
            void 0 === d &&
              (d = function (a) {
                return a < 0.5 ? b(2 * a) / 2 : 1 - b((1 - a) * 2) / 2;
              }));
          var e,
            f = { easeIn: b, easeOut: c, easeInOut: d };
          return (
            ay(a, function (a) {
              for (var b in ((bE[a] = ae[a] = f), (bE[(e = a.toLowerCase())] = c), f))
                bE[e + ("easeIn" === b ? ".in" : "easeOut" === b ? ".out" : ".inOut")] = bE[
                  a + "." + b
                ] = f[b];
            }),
            f
          );
        },
        bN = function (a) {
          return function (b) {
            return b < 0.5 ? (1 - a(1 - 2 * b)) / 2 : 0.5 + a((b - 0.5) * 2) / 2;
          };
        },
        bO = function a(b, c, d) {
          var e = c >= 1 ? c : 1,
            f = (d || (b ? 0.3 : 0.45)) / (c < 1 ? c : 1),
            g = (f / H) * (Math.asin(1 / e) || 0),
            h = function (a) {
              return 1 === a ? 1 : e * Math.pow(2, -10 * a) * M((a - g) * f) + 1;
            },
            i =
              "out" === b
                ? h
                : "in" === b
                  ? function (a) {
                      return 1 - h(1 - a);
                    }
                  : bN(h);
          return (
            (f = H / f),
            (i.config = function (c, d) {
              return a(b, c, d);
            }),
            i
          );
        },
        bP = function a(b, c) {
          void 0 === c && (c = 1.70158);
          var d = function (a) {
              return a ? --a * a * ((c + 1) * a + c) + 1 : 0;
            },
            e =
              "out" === b
                ? d
                : "in" === b
                  ? function (a) {
                      return 1 - d(1 - a);
                    }
                  : bN(d);
          return (
            (e.config = function (c) {
              return a(b, c);
            }),
            e
          );
        };
      (ay("Linear,Quad,Cubic,Quart,Quint,Strong", function (a, b) {
        var c = b < 5 ? b + 1 : b;
        bM(
          a + ",Power" + (c - 1),
          b
            ? function (a) {
                return Math.pow(a, c);
              }
            : function (a) {
                return a;
              },
          function (a) {
            return 1 - Math.pow(1 - a, c);
          },
          function (a) {
            return a < 0.5 ? Math.pow(2 * a, c) / 2 : 1 - Math.pow((1 - a) * 2, c) / 2;
          },
        );
      }),
        (bE.Linear.easeNone = bE.none = bE.Linear.easeIn),
        bM("Elastic", bO("in"), bO("out"), bO()),
        (bU = 2 * (bT = 1 / 2.75)),
        (bV = 2.5 * bT),
        bM(
          "Bounce",
          function (a) {
            return 1 - bW(1 - a);
          },
          (bW = function (a) {
            return a < bT
              ? 7.5625 * a * a
              : a < bU
                ? 7.5625 * Math.pow(a - 1.5 / 2.75, 2) + 0.75
                : a < bV
                  ? 7.5625 * (a -= 2.25 / 2.75) * a + 0.9375
                  : 7.5625 * Math.pow(a - 2.625 / 2.75, 2) + 0.984375;
          }),
        ),
        bM("Expo", function (a) {
          return Math.pow(2, 10 * (a - 1)) * a + a * a * a * a * a * a * (1 - a);
        }),
        bM("Circ", function (a) {
          return -(K(1 - a * a) - 1);
        }),
        bM("Sine", function (a) {
          return 1 === a ? 1 : -L(a * I) + 1;
        }),
        bM("Back", bP("in"), bP("out"), bP()),
        (bE.SteppedEase =
          bE.steps =
          ae.SteppedEase =
            {
              config: function (a, b) {
                void 0 === a && (a = 1);
                var c = 1 / a,
                  d = a + +!b,
                  e = +!!b,
                  f = 1 - 1e-8;
                return function (a) {
                  return (((d * bb(0, f, a)) | 0) + e) * c;
                };
              },
            }),
        (G.ease = bE["quad.out"]),
        ay("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function (a) {
          return (au += a + "," + a + "Params,");
        }));
      var bQ = function (a, b) {
          ((this.id = J++),
            (a._gsap = this),
            (this.target = a),
            (this.harness = b),
            (this.get = b ? b.get : ax),
            (this.set = b ? b.getSetter : cd));
        },
        bR = (function () {
          function a(a) {
            ((this.vars = a),
              (this._delay = +a.delay || 0),
              (this._repeat = 1 / 0 === a.repeat ? -2 : a.repeat || 0) &&
                ((this._rDelay = a.repeatDelay || 0), (this._yoyo = !!a.yoyo || !!a.yoyoEase)),
              (this._ts = 1),
              a5(this, +a.duration, 1, 1),
              (this.data = a.data),
              x && ((this._ctx = x), x.data.push(this)),
              E || bC.wake());
          }
          var b = a.prototype;
          return (
            (b.delay = function (a) {
              return a || 0 === a
                ? (this.parent &&
                    this.parent.smoothChildTiming &&
                    this.startTime(this._start + a - this._delay),
                  (this._delay = a),
                  this)
                : this._delay;
            }),
            (b.duration = function (a) {
              return arguments.length
                ? this.totalDuration(this._repeat > 0 ? a + (a + this._rDelay) * this._repeat : a)
                : this.totalDuration() && this._dur;
            }),
            (b.totalDuration = function (a) {
              return arguments.length
                ? ((this._dirty = 0),
                  a5(
                    this,
                    this._repeat < 0 ? a : (a - this._repeat * this._rDelay) / (this._repeat + 1),
                  ))
                : this._tDur;
            }),
            (b.totalTime = function (a, b) {
              if ((bD(), !arguments.length)) return this._tTime;
              var c = this._dp;
              if (c && c.smoothChildTiming && this._ts) {
                for (aY(this, a), !c._dp || c.parent || aZ(c, this); c && c.parent;)
                  (c.parent._time !==
                    c._start +
                      (c._ts >= 0 ? c._tTime / c._ts : -((c.totalDuration() - c._tTime) / c._ts)) &&
                    c.totalTime(c._tTime, !0),
                    (c = c.parent));
                !this.parent &&
                  this._dp.autoRemoveChildren &&
                  ((this._ts > 0 && a < this._tDur) ||
                    (this._ts < 0 && a > 0) ||
                    (!this._tDur && !a)) &&
                  a$(this._dp, this, this._start - this._delay);
              }
              return (
                (this._tTime !== a ||
                  (!this._dur && !b) ||
                  (this._initted && 1e-8 === Math.abs(this._zTime)) ||
                  (!this._initted && this._dur && a) ||
                  (!a && !this._initted && (this.add || this._ptLookup))) &&
                  (this._ts || (this._pTime = a), aF(this, a, b)),
                this
              );
            }),
            (b.time = function (a, b) {
              return arguments.length
                ? this.totalTime(
                    Math.min(this.totalDuration(), a + aU(this)) % (this._dur + this._rDelay) ||
                      (a ? this._dur : 0),
                    b,
                  )
                : this._time;
            }),
            (b.totalProgress = function (a, b) {
              return arguments.length
                ? this.totalTime(this.totalDuration() * a, b)
                : this.totalDuration()
                  ? Math.min(1, this._tTime / this._tDur)
                  : this.rawTime() >= 0 && this._initted
                    ? 1
                    : 0;
            }),
            (b.progress = function (a, b) {
              return arguments.length
                ? this.totalTime(
                    this.duration() * (this._yoyo && !(1 & this.iteration()) ? 1 - a : a) +
                      aU(this),
                    b,
                  )
                : this.duration()
                  ? Math.min(1, this._time / this._dur)
                  : +(this.rawTime() > 0);
            }),
            (b.iteration = function (a, b) {
              var c = this.duration() + this._rDelay;
              return arguments.length
                ? this.totalTime(this._time + (a - 1) * c, b)
                : this._repeat
                  ? aV(this._tTime, c) + 1
                  : 1;
            }),
            (b.timeScale = function (a, b) {
              if (!arguments.length) return -1e-8 === this._rts ? 0 : this._rts;
              if (this._rts === a) return this;
              var c = this.parent && this._ts ? aW(this.parent._time, this) : this._tTime,
                d = this._rts < 0;
              ((this._rts = +a || 0), (this._ts = this._ps || -1e-8 === a ? 0 : this._rts));
              var e = this.totalDuration();
              return (
                (d !== this._rts < 0 || (c > 0 && c < e)) &&
                  this.totalTime(bb(-Math.abs(this._delay), e, c), !1 !== b),
                aX(this),
                aS(this)
              );
            }),
            (b.paused = function (a) {
              if (!arguments.length) return this._ps;
              if (this._ps !== a)
                if (((this._ps = a), a))
                  ((this._pTime = this._tTime || Math.max(-this._delay, this.rawTime())),
                    (this._ts = this._act = 0));
                else {
                  (bD(), (this._ts = this._rts));
                  var b,
                    c =
                      this.parent && !this.parent.smoothChildTiming
                        ? this.rawTime()
                        : this._tTime || this._pTime,
                    d = 1 === this.progress() && 1e-8 !== Math.abs(this._zTime);
                  if (d)
                    for (this._tTime -= 1e-8, b = this._first; b;) {
                      if (!b._dur && b._zTime < 0 && b._ts && b._start <= c + 1e-8) {
                        d = !1;
                        break;
                      }
                      b = b._next;
                    }
                  this.totalTime(c, d);
                }
              return this;
            }),
            (b.startTime = function (a) {
              if (arguments.length) {
                this._start = aA(a);
                var b = this.parent || this._dp;
                return (
                  b && (b._sort || !this.parent) && a$(b, this, this._start - this._delay),
                  this
                );
              }
              return this._start;
            }),
            (b.endTime = function (a) {
              return (
                this._start +
                (S(a) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
              );
            }),
            (b.rawTime = function (a) {
              var b = this.parent || this._dp;
              return b
                ? a && (!this._ts || (this._repeat && this._time && 1 > this.totalProgress()))
                  ? this._tTime % (this._dur + this._rDelay)
                  : this._ts
                    ? aW(b.rawTime(a), this)
                    : this._tTime
                : this._tTime;
            }),
            (b.revert = function (a) {
              void 0 === a && (a = am);
              var b = w;
              return (
                (w = a),
                aE(this) &&
                  (this.timeline && this.timeline.revert(a),
                  this.totalTime(-0.01, a.suppressEvents)),
                "nested" !== this.data && !1 !== a.kill && this.kill(),
                (w = b),
                this
              );
            }),
            (b.globalTime = function (a) {
              for (var b = this, c = arguments.length ? a : b.rawTime(); b;)
                ((c = b._start + c / (Math.abs(b._ts) || 1)), (b = b._dp));
              return !this.parent && this._sat ? this._sat.globalTime(a) : c;
            }),
            (b.repeat = function (a) {
              return arguments.length
                ? ((this._repeat = 1 / 0 === a ? -2 : a), a6(this))
                : -2 === this._repeat
                  ? 1 / 0
                  : this._repeat;
            }),
            (b.repeatDelay = function (a) {
              if (arguments.length) {
                var b = this._time;
                return ((this._rDelay = a), a6(this), b ? this.time(b) : this);
              }
              return this._rDelay;
            }),
            (b.yoyo = function (a) {
              return arguments.length ? ((this._yoyo = a), this) : this._yoyo;
            }),
            (b.seek = function (a, b) {
              return this.totalTime(a8(this, a), S(b));
            }),
            (b.restart = function (a, b) {
              return (
                this.play().totalTime(a ? -this._delay : 0, S(b)),
                this._dur || (this._zTime = -1e-8),
                this
              );
            }),
            (b.play = function (a, b) {
              return (null != a && this.seek(a, b), this.reversed(!1).paused(!1));
            }),
            (b.reverse = function (a, b) {
              return (
                null != a && this.seek(a || this.totalDuration(), b),
                this.reversed(!0).paused(!1)
              );
            }),
            (b.pause = function (a, b) {
              return (null != a && this.seek(a, b), this.paused(!0));
            }),
            (b.resume = function () {
              return this.paused(!1);
            }),
            (b.reversed = function (a) {
              return arguments.length
                ? (!!a !== this.reversed() && this.timeScale(-this._rts || (a ? -1e-8 : 0)), this)
                : this._rts < 0;
            }),
            (b.invalidate = function () {
              return ((this._initted = this._act = 0), (this._zTime = -1e-8), this);
            }),
            (b.isActive = function () {
              var a,
                b = this.parent || this._dp,
                c = this._start;
              return !!(
                !b ||
                (this._ts &&
                  this._initted &&
                  b.isActive() &&
                  (a = b.rawTime(!0)) >= c &&
                  a < this.endTime(!0) - 1e-8)
              );
            }),
            (b.eventCallback = function (a, b, c) {
              var d = this.vars;
              return arguments.length > 1
                ? (b
                    ? ((d[a] = b),
                      c && (d[a + "Params"] = c),
                      "onUpdate" === a && (this._onUpdate = b))
                    : delete d[a],
                  this)
                : d[a];
            }),
            (b.then = function (a) {
              var b = this,
                c = b._prom;
              return new Promise(function (d) {
                var e = O(a) ? a : aH,
                  f = function () {
                    var a = b.then;
                    ((b.then = null),
                      c && c(),
                      O(e) && (e = e(b)) && (e.then || e === b) && (b.then = a),
                      d(e),
                      (b.then = a));
                  };
                (b._initted && 1 === b.totalProgress() && b._ts >= 0) || (!b._tTime && b._ts < 0)
                  ? f()
                  : (b._prom = f);
              });
            }),
            (b.kill = function () {
              br(this);
            }),
            a
          );
        })();
      aI(bR.prototype, {
        _time: 0,
        _start: 0,
        _end: 0,
        _tTime: 0,
        _tDur: 0,
        _dirty: 0,
        _repeat: 0,
        _yoyo: !1,
        parent: null,
        _initted: !1,
        _rDelay: 0,
        _ts: 1,
        _dp: 0,
        ratio: 0,
        _zTime: -1e-8,
        _prom: 0,
        _ps: !1,
        _rts: 1,
      });
      var bS = (function (a) {
        function b(b, c) {
          var d;
          return (
            void 0 === b && (b = {}),
            ((d = a.call(this, b) || this).labels = {}),
            (d.smoothChildTiming = !!b.smoothChildTiming),
            (d.autoRemoveChildren = !!b.autoRemoveChildren),
            (d._sort = S(b.sortChildren)),
            y && a$(b.parent || y, e(d), c),
            b.reversed && d.reverse(),
            b.paused && d.paused(!0),
            b.scrollTrigger && a_(e(d), b.scrollTrigger),
            d
          );
        }
        f(b, a);
        var c = b.prototype;
        return (
          (c.to = function (a, b, c) {
            return (a9(0, arguments, this), this);
          }),
          (c.from = function (a, b, c) {
            return (a9(1, arguments, this), this);
          }),
          (c.fromTo = function (a, b, c, d) {
            return (a9(2, arguments, this), this);
          }),
          (c.set = function (a, b, c) {
            return (
              (b.duration = 0),
              (b.parent = this),
              aM(b).repeatDelay || (b.repeat = 0),
              (b.immediateRender = !!b.immediateRender),
              new b8(a, b, a8(this, c), 1),
              this
            );
          }),
          (c.call = function (a, b, c) {
            return a$(this, b8.delayedCall(0, a, b), c);
          }),
          (c.staggerTo = function (a, b, c, d, e, f, g) {
            return (
              (c.duration = b),
              (c.stagger = c.stagger || d),
              (c.onComplete = f),
              (c.onCompleteParams = g),
              (c.parent = this),
              new b8(a, c, a8(this, e)),
              this
            );
          }),
          (c.staggerFrom = function (a, b, c, d, e, f, g) {
            return (
              (c.runBackwards = 1),
              (aM(c).immediateRender = S(c.immediateRender)),
              this.staggerTo(a, b, c, d, e, f, g)
            );
          }),
          (c.staggerFromTo = function (a, b, c, d, e, f, g, h) {
            return (
              (d.startAt = c),
              (aM(d).immediateRender = S(d.immediateRender)),
              this.staggerTo(a, b, d, e, f, g, h)
            );
          }),
          (c.render = function (a, b, c) {
            var d,
              e,
              f,
              g,
              h,
              i,
              j,
              k,
              l,
              m,
              n,
              o,
              p = this._time,
              q = this._dirty ? this.totalDuration() : this._tDur,
              r = this._dur,
              s = a <= 0 ? 0 : aA(a),
              t = this._zTime < 0 != a < 0 && (this._initted || !r);
            if ((this !== y && s > q && a >= 0 && (s = q), s !== this._tTime || c || t)) {
              if (
                (p !== this._time && r && ((s += this._time - p), (a += this._time - p)),
                (d = s),
                (l = this._start),
                (i = !(k = this._ts)),
                t && (r || (p = this._zTime), (a || !b) && (this._zTime = a)),
                this._repeat)
              ) {
                if (((n = this._yoyo), (h = r + this._rDelay), this._repeat < -1 && a < 0))
                  return this.totalTime(100 * h + a, b, c);
                if (
                  ((d = aA(s % h)),
                  s === q
                    ? ((g = this._repeat), (d = r))
                    : ((g = ~~(m = aA(s / h))) && g === m && ((d = r), g--), d > r && (d = r)),
                  (m = aV(this._tTime, h)),
                  !p && this._tTime && m !== g && this._tTime - m * h - this._dur <= 0 && (m = g),
                  n && 1 & g && ((d = r - d), (o = 1)),
                  g !== m && !this._lock)
                ) {
                  var u = n && 1 & m,
                    v = u === (n && 1 & g);
                  if (
                    (g < m && (u = !u),
                    (p = u ? 0 : s % r ? r : s),
                    (this._lock = 1),
                    (this.render(p || (o ? 0 : aA(g * h)), b, !r)._lock = 0),
                    (this._tTime = s),
                    !b && this.parent && bq(this, "onRepeat"),
                    this.vars.repeatRefresh && !o && ((this.invalidate()._lock = 1), (m = g)),
                    (p && p !== this._time) ||
                      i !== !this._ts ||
                      (this.vars.onRepeat && !this.parent && !this._act) ||
                      ((r = this._dur),
                      (q = this._tDur),
                      v &&
                        ((this._lock = 2),
                        (p = u ? r : -1e-4),
                        this.render(p, !0),
                        this.vars.repeatRefresh && !o && this.invalidate()),
                      (this._lock = 0),
                      !this._ts && !i))
                  )
                    return this;
                }
              }
              if (
                (this._hasPause &&
                  !this._forcing &&
                  this._lock < 2 &&
                  (j = a4(this, aA(p), aA(d))) &&
                  (s -= d - (d = j._start)),
                (this._tTime = s),
                (this._time = d),
                (this._act = !!k),
                this._initted ||
                  ((this._onUpdate = this.vars.onUpdate),
                  (this._initted = 1),
                  (this._zTime = a),
                  (p = 0)),
                !p && s && r && !b && !m && (bq(this, "onStart"), this._tTime !== s))
              )
                return this;
              if (d >= p && a >= 0)
                for (e = this._first; e;) {
                  if (((f = e._next), (e._act || d >= e._start) && e._ts && j !== e)) {
                    if (e.parent !== this) return this.render(a, b, c);
                    if (
                      (e.render(
                        e._ts > 0
                          ? (d - e._start) * e._ts
                          : (e._dirty ? e.totalDuration() : e._tDur) + (d - e._start) * e._ts,
                        b,
                        c,
                      ),
                      d !== this._time || (!this._ts && !i))
                    ) {
                      ((j = 0), f && (s += this._zTime = -1e-8));
                      break;
                    }
                  }
                  e = f;
                }
              else {
                e = this._last;
                for (var x = a < 0 ? a : d; e;) {
                  if (((f = e._prev), (e._act || x <= e._end) && e._ts && j !== e)) {
                    if (e.parent !== this) return this.render(a, b, c);
                    if (
                      (e.render(
                        e._ts > 0
                          ? (x - e._start) * e._ts
                          : (e._dirty ? e.totalDuration() : e._tDur) + (x - e._start) * e._ts,
                        b,
                        c || (w && aE(e)),
                      ),
                      d !== this._time || (!this._ts && !i))
                    ) {
                      ((j = 0), f && (s += this._zTime = x ? -1e-8 : 1e-8));
                      break;
                    }
                  }
                  e = f;
                }
              }
              if (
                j &&
                !b &&
                (this.pause(), (j.render(d >= p ? 0 : -1e-8)._zTime = d >= p ? 1 : -1), this._ts)
              )
                return ((this._start = l), aX(this), this.render(a, b, c));
              (this._onUpdate && !b && bq(this, "onUpdate", !0),
                ((s === q && this._tTime >= this.totalDuration()) || (!s && p)) &&
                  (l === this._start || Math.abs(k) !== Math.abs(this._ts)) &&
                  !this._lock &&
                  ((a || !r) && ((s === q && this._ts > 0) || (!s && this._ts < 0)) && aQ(this, 1),
                  b ||
                    (a < 0 && !p) ||
                    (!s && !p && q) ||
                    (bq(this, s === q && a >= 0 ? "onComplete" : "onReverseComplete", !0),
                    this._prom && !(s < q && this.timeScale() > 0) && this._prom())));
            }
            return this;
          }),
          (c.add = function (a, b) {
            var c = this;
            if ((P(b) || (b = a8(this, b, a)), !(a instanceof bR))) {
              if (W(a))
                return (
                  a.forEach(function (a) {
                    return c.add(a, b);
                  }),
                  this
                );
              if (N(a)) return this.addLabel(a, b);
              if (!O(a)) return this;
              a = b8.delayedCall(0, a);
            }
            return this !== a ? a$(this, a, b) : this;
          }),
          (c.getChildren = function (a, b, c, d) {
            (void 0 === a && (a = !0),
              void 0 === b && (b = !0),
              void 0 === c && (c = !0),
              void 0 === d && (d = -1e8));
            for (var e = [], f = this._first; f;)
              (f._start >= d &&
                (f instanceof b8
                  ? b && e.push(f)
                  : (c && e.push(f), a && e.push.apply(e, f.getChildren(!0, b, c)))),
                (f = f._next));
            return e;
          }),
          (c.getById = function (a) {
            for (var b = this.getChildren(1, 1, 1), c = b.length; c--;)
              if (b[c].vars.id === a) return b[c];
          }),
          (c.remove = function (a) {
            return N(a)
              ? this.removeLabel(a)
              : O(a)
                ? this.killTweensOf(a)
                : (a.parent === this && aP(this, a),
                  a === this._recent && (this._recent = this._last),
                  aR(this));
          }),
          (c.totalTime = function (b, c) {
            return arguments.length
              ? ((this._forcing = 1),
                !this._dp &&
                  this._ts &&
                  (this._start = aA(
                    bC.time -
                      (this._ts > 0 ? b / this._ts : -((this.totalDuration() - b) / this._ts)),
                  )),
                a.prototype.totalTime.call(this, b, c),
                (this._forcing = 0),
                this)
              : this._tTime;
          }),
          (c.addLabel = function (a, b) {
            return ((this.labels[a] = a8(this, b)), this);
          }),
          (c.removeLabel = function (a) {
            return (delete this.labels[a], this);
          }),
          (c.addPause = function (a, b, c) {
            var d = b8.delayedCall(0, b || aj, c);
            return ((d.data = "isPause"), (this._hasPause = 1), a$(this, d, a8(this, a)));
          }),
          (c.removePause = function (a) {
            var b = this._first;
            for (a = a8(this, a); b;)
              (b._start === a && "isPause" === b.data && aQ(b), (b = b._next));
          }),
          (c.killTweensOf = function (a, b, c) {
            for (var d = this.getTweensOf(a, c), e = d.length; e--;) bX !== d[e] && d[e].kill(a, b);
            return this;
          }),
          (c.getTweensOf = function (a, b) {
            for (var c, d = [], e = bf(a), f = this._first, g = P(b); f;)
              (f instanceof b8
                ? aC(f._targets, e) &&
                  (g
                    ? (!bX || (f._initted && f._ts)) &&
                      f.globalTime(0) <= b &&
                      f.globalTime(f.totalDuration()) > b
                    : !b || f.isActive()) &&
                  d.push(f)
                : (c = f.getTweensOf(e, b)).length && d.push.apply(d, c),
                (f = f._next));
            return d;
          }),
          (c.tweenTo = function (a, b) {
            b = b || {};
            var c,
              d = this,
              e = a8(d, a),
              f = b,
              g = f.startAt,
              h = f.onStart,
              i = f.onStartParams,
              j = f.immediateRender,
              k = b8.to(
                d,
                aI(
                  {
                    ease: b.ease || "none",
                    lazy: !1,
                    immediateRender: !1,
                    time: e,
                    overwrite: "auto",
                    duration:
                      b.duration ||
                      Math.abs((e - (g && "time" in g ? g.time : d._time)) / d.timeScale()) ||
                      1e-8,
                    onStart: function () {
                      if ((d.pause(), !c)) {
                        var a =
                          b.duration ||
                          Math.abs((e - (g && "time" in g ? g.time : d._time)) / d.timeScale());
                        (k._dur !== a && a5(k, a, 0, 1).render(k._time, !0, !0), (c = 1));
                      }
                      h && h.apply(k, i || []);
                    },
                  },
                  b,
                ),
              );
            return j ? k.render(0) : k;
          }),
          (c.tweenFromTo = function (a, b, c) {
            return this.tweenTo(b, aI({ startAt: { time: a8(this, a) } }, c));
          }),
          (c.recent = function () {
            return this._recent;
          }),
          (c.nextLabel = function (a) {
            return (void 0 === a && (a = this._time), bp(this, a8(this, a)));
          }),
          (c.previousLabel = function (a) {
            return (void 0 === a && (a = this._time), bp(this, a8(this, a), 1));
          }),
          (c.currentLabel = function (a) {
            return arguments.length ? this.seek(a, !0) : this.previousLabel(this._time + 1e-8);
          }),
          (c.shiftChildren = function (a, b, c) {
            void 0 === c && (c = 0);
            var d,
              e = this._first,
              f = this.labels;
            for (a = aA(a); e;) (e._start >= c && ((e._start += a), (e._end += a)), (e = e._next));
            if (b) for (d in f) f[d] >= c && (f[d] += a);
            return aR(this);
          }),
          (c.invalidate = function (b) {
            var c = this._first;
            for (this._lock = 0; c;) (c.invalidate(b), (c = c._next));
            return a.prototype.invalidate.call(this, b);
          }),
          (c.clear = function (a) {
            void 0 === a && (a = !0);
            for (var b, c = this._first; c;) ((b = c._next), this.remove(c), (c = b));
            return (
              this._dp && (this._time = this._tTime = this._pTime = 0),
              a && (this.labels = {}),
              aR(this)
            );
          }),
          (c.totalDuration = function (a) {
            var b,
              c,
              d,
              e = 0,
              f = this._last,
              g = 1e8;
            if (arguments.length)
              return this.timeScale(
                (this._repeat < 0 ? this.duration() : this.totalDuration()) /
                  (this.reversed() ? -a : a),
              );
            if (this._dirty) {
              for (d = this.parent; f;)
                ((b = f._prev),
                  f._dirty && f.totalDuration(),
                  (c = f._start) > g && this._sort && f._ts && !this._lock
                    ? ((this._lock = 1), (a$(this, f, c - f._delay, 1)._lock = 0))
                    : (g = c),
                  c < 0 &&
                    f._ts &&
                    ((e -= c),
                    ((!d && !this._dp) || (d && d.smoothChildTiming)) &&
                      ((this._start += aA(c / this._ts)), (this._time -= c), (this._tTime -= c)),
                    this.shiftChildren(-c, !1, -1 / 0),
                    (g = 0)),
                  f._end > e && f._ts && (e = f._end),
                  (f = b));
              (a5(this, this === y && this._time > e ? this._time : e, 1, 1), (this._dirty = 0));
            }
            return this._tDur;
          }),
          (b.updateRoot = function (a) {
            if ((y._ts && (aF(y, aW(a, y)), (C = bC.frame)), bC.frame >= as)) {
              as += F.autoSleep || 120;
              var b = y._first;
              if ((!b || !b._ts) && F.autoSleep && bC._listeners.length < 2) {
                for (; b && !b._ts;) b = b._next;
                b || bC.sleep();
              }
            }
          }),
          b
        );
      })(bR);
      aI(bS.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
      var bT,
        bU,
        bV,
        bW,
        bX,
        bY,
        bZ = function (a, b, c, d, e, f, g) {
          var h,
            i,
            j,
            k,
            l,
            m,
            n,
            o,
            p = new cm(this._pt, a, b, 0, 1, cg, null, e),
            q = 0,
            r = 0;
          for (
            p.b = c,
              p.e = d,
              c += "",
              d += "",
              (n = ~d.indexOf("random(")) && (d = bn(d)),
              f && (f((o = [c, d]), a, b), (c = o[0]), (d = o[1])),
              i = c.match(aa) || [];
            (h = aa.exec(d));
          )
            ((k = h[0]),
              (l = d.substring(q, h.index)),
              j ? (j = (j + 1) % 5) : "rgba(" === l.substr(-5) && (j = 1),
              k !== i[r++] &&
                ((m = parseFloat(i[r - 1]) || 0),
                (p._pt = {
                  _next: p._pt,
                  p: l || 1 === r ? l : ",",
                  s: m,
                  c: "=" === k.charAt(1) ? aB(m, k) - m : parseFloat(k) - m,
                  m: j && j < 4 ? Math.round : 0,
                }),
                (q = aa.lastIndex)));
          return (
            (p.c = q < d.length ? d.substring(q, d.length) : ""),
            (p.fp = g),
            (ab.test(d) || n) && (p.e = 0),
            (this._pt = p),
            p
          );
        },
        b$ = function (a, b, c, d, e, f, g, h, i, j) {
          O(d) && (d = d(e || 0, a, f));
          var k,
            l = a[b],
            m =
              "get" !== c
                ? c
                : O(l)
                  ? i
                    ? a[b.indexOf("set") || !O(a["get" + b.substr(3)]) ? b : "get" + b.substr(3)](i)
                    : a[b]()
                  : l,
            n = O(l) ? (i ? cb : ca) : b9;
          if (
            (N(d) &&
              (~d.indexOf("random(") && (d = bn(d)),
              "=" === d.charAt(1) && ((k = aB(m, d) + (bc(m) || 0)) || 0 === k) && (d = k)),
            !j || m !== d || bY)
          )
            return isNaN(m * d) || "" === d
              ? (l || b in a || ag(b, d), bZ.call(this, a, b, m, d, n, h || F.stringFilter, i))
              : ((k = new cm(
                  this._pt,
                  a,
                  b,
                  +m || 0,
                  d - (m || 0),
                  "boolean" == typeof l ? cf : ce,
                  0,
                  n,
                )),
                i && (k.fp = i),
                g && k.modifier(g, this, a),
                (this._pt = k));
        },
        b_ = function (a, b, c, d, e) {
          if ((O(a) && (a = b5(a, e, b, c, d)), !R(a) || (a.style && a.nodeType) || W(a) || V(a)))
            return N(a) ? b5(a, e, b, c, d) : a;
          var f,
            g = {};
          for (f in a) g[f] = b5(a[f], e, b, c, d);
          return g;
        },
        b0 = function (a, b, c, d, e, f) {
          var g, h, i, j;
          if (
            aq[a] &&
            !1 !== (g = new aq[a]()).init(e, g.rawVars ? b[a] : b_(b[a], d, e, f, c), c, d, f) &&
            ((c._pt = h = new cm(c._pt, e, a, 0, 1, g.render, g, 0, g.priority)), c !== D)
          )
            for (i = c._ptLookup[c._targets.indexOf(e)], j = g._props.length; j--;)
              i[g._props[j]] = h;
          return g;
        },
        b1 = function a(b, c, d) {
          var e,
            f,
            g,
            h,
            i,
            j,
            k,
            l,
            m,
            n,
            o,
            p,
            q,
            r = b.vars,
            s = r.ease,
            t = r.startAt,
            u = r.immediateRender,
            x = r.lazy,
            z = r.onUpdate,
            A = r.runBackwards,
            B = r.yoyoEase,
            C = r.keyframes,
            D = r.autoRevert,
            E = b._dur,
            F = b._startAt,
            H = b._targets,
            I = b.parent,
            J = I && "nested" === I.data ? I.vars.targets : H,
            K = "auto" === b._overwrite && !v,
            L = b.timeline,
            M = r.easeReverse || B;
          if (
            (!L || (C && s) || (s = "none"),
            (b._ease = bL(s, G.ease)),
            (b._rEase = M && (bL(M) || b._ease)),
            (b._from = !L && !!r.runBackwards),
            b._from && (b.ratio = 1),
            !L || (C && !r.stagger))
          ) {
            if (
              ((p = (l = H[0] ? aw(H[0]).harness : 0) && r[l.prop]),
              (e = aL(r, an)),
              F &&
                (F._zTime < 0 && F.progress(1),
                c < 0 && A && u && !D ? F.render(-1, !0) : F.revert(A && E ? al : ak),
                (F._lazy = 0)),
              t)
            ) {
              if (
                (aQ(
                  (b._startAt = b8.set(
                    H,
                    aI(
                      {
                        data: "isStart",
                        overwrite: !1,
                        parent: I,
                        immediateRender: !0,
                        lazy: !F && S(x),
                        startAt: null,
                        delay: 0,
                        onUpdate:
                          z &&
                          function () {
                            return bq(b, "onUpdate");
                          },
                        stagger: 0,
                      },
                      t,
                    ),
                  )),
                ),
                (b._startAt._dp = 0),
                (b._startAt._sat = b),
                c < 0 && (w || (!u && !D)) && b._startAt.revert(al),
                u && E && c <= 0 && d <= 0)
              ) {
                c && (b._zTime = c);
                return;
              }
            } else if (A && E && !F)
              if (
                (c && (u = !1),
                (g = aI(
                  {
                    overwrite: !1,
                    data: "isFromStart",
                    lazy: u && !F && S(x),
                    immediateRender: u,
                    stagger: 0,
                    parent: I,
                  },
                  e,
                )),
                p && (g[l.prop] = p),
                aQ((b._startAt = b8.set(H, g))),
                (b._startAt._dp = 0),
                (b._startAt._sat = b),
                c < 0 && (w ? b._startAt.revert(al) : b._startAt.render(-1, !0)),
                (b._zTime = c),
                u)
              ) {
                if (!c) return;
              } else a(b._startAt, 1e-8, 1e-8);
            for (b._pt = b._ptCache = 0, x = (E && S(x)) || (x && !E), f = 0; f < H.length; f++) {
              if (
                ((k = (i = H[f])._gsap || av(H)[f]._gsap),
                (b._ptLookup[f] = n = {}),
                ap[k.id] && ao.length && aD(),
                (o = J === H ? f : J.indexOf(i)),
                l &&
                  !1 !== (m = new l()).init(i, p || e, b, o, J) &&
                  ((b._pt = h = new cm(b._pt, i, m.name, 0, 1, m.render, m, 0, m.priority)),
                  m._props.forEach(function (a) {
                    n[a] = h;
                  }),
                  m.priority && (j = 1)),
                !l || p)
              )
                for (g in e)
                  aq[g] && (m = b0(g, e, b, o, i, J))
                    ? m.priority && (j = 1)
                    : (n[g] = h = b$.call(b, i, g, "get", e[g], o, J, 0, r.stringFilter));
              (b._op && b._op[f] && b.kill(i, b._op[f]),
                K &&
                  b._pt &&
                  ((bX = b), y.killTweensOf(i, n, b.globalTime(c)), (q = !b.parent), (bX = 0)),
                b._pt && x && (ap[k.id] = 1));
            }
            (j && cl(b), b._onInit && b._onInit(b));
          }
          ((b._onUpdate = z),
            (b._initted = (!b._op || b._pt) && !q),
            C && c <= 0 && L.render(1e8, !0, !0));
        },
        b2 = function (a, b, c, d, e, f, g, h) {
          var i,
            j,
            k,
            l,
            m = ((a._pt && a._ptCache) || (a._ptCache = {}))[b];
          if (!m)
            for (m = a._ptCache[b] = [], k = a._ptLookup, l = a._targets.length; l--;) {
              if ((i = k[l][b]) && i.d && i.d._pt)
                for (i = i.d._pt; i && i.p !== b && i.fp !== b;) i = i._next;
              if (!i)
                return (
                  (bY = 1),
                  (a.vars[b] = "+=0"),
                  b1(a, g),
                  (bY = 0),
                  h
                    ? ah(b + " not eligible for reset. Try splitting into individual properties")
                    : 1
                );
              m.push(i);
            }
          for (l = m.length; l--;)
            (((i = (j = m[l])._pt || j).s = (d || 0 === d) && !e ? d : i.s + (d || 0) + f * i.c),
              (i.c = c - i.s),
              j.e && (j.e = az(c) + bc(j.e)),
              j.b && (j.b = i.s + bc(j.b)));
        },
        b3 = function (a, b) {
          var c,
            d,
            e,
            f,
            g = a[0] ? aw(a[0]).harness : 0,
            h = g && g.aliases;
          if (!h) return b;
          for (d in ((c = aJ({}, b)), h))
            if (d in c) for (e = (f = h[d].split(",")).length; e--;) c[f[e]] = c[d];
          return c;
        },
        b4 = function (a, b, c, d) {
          var e,
            f,
            g = b.ease || d || "power1.inOut";
          if (W(b))
            ((f = c[a] || (c[a] = [])),
              b.forEach(function (a, c) {
                return f.push({ t: (c / (b.length - 1)) * 100, v: a, e: g });
              }));
          else
            for (e in b)
              ((f = c[e] || (c[e] = [])),
                "ease" === e || f.push({ t: parseFloat(a), v: b[e], e: g }));
        },
        b5 = function (a, b, c, d, e) {
          return O(a) ? a.call(b, c, d, e) : N(a) && ~a.indexOf("random(") ? bn(a) : a;
        },
        b6 = au + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",
        b7 = {};
      (ay(b6 + ",id,stagger,delay,duration,paused,scrollTrigger", function (a) {
        return (b7[a] = 1);
      }),
        (b6 = b6.split(",")));
      var b8 = (function (a) {
        function b(b, c, d, f) {
          "number" == typeof c && ((d.duration = c), (c = d), (d = null));
          var g,
            h,
            i,
            j,
            k,
            l,
            m,
            n,
            o = a.call(this, f ? c : aM(c)) || this,
            p = o.vars,
            q = p.duration,
            r = p.delay,
            s = p.immediateRender,
            t = p.stagger,
            u = p.overwrite,
            w = p.keyframes,
            x = p.defaults,
            z = p.scrollTrigger,
            A = c.parent || y,
            B = (W(b) || V(b) ? P(b[0]) : "length" in c) ? [b] : bf(b);
          if (
            ((o._targets = B.length
              ? av(B)
              : ah("GSAP target " + b + " not found. https://gsap.com", !F.nullTargetWarn) || []),
            (o._ptLookup = []),
            (o._overwrite = u),
            w || t || U(q) || U(r))
          ) {
            var C = (c = o.vars).easeReverse || c.yoyoEase;
            if (
              ((g = o.timeline =
                new bS({
                  data: "nested",
                  defaults: x || {},
                  targets: A && "nested" === A.data ? A.vars.targets : B,
                })).kill(),
              (g.parent = g._dp = e(o)),
              (g._start = 0),
              t || U(q) || U(r))
            ) {
              if (((j = B.length), (m = t && bi(t)), R(t)))
                for (k in t) ~b6.indexOf(k) && (n || (n = {}), (n[k] = t[k]));
              for (h = 0; h < j; h++)
                (((i = aL(c, b7)).stagger = 0),
                  C && (i.easeReverse = C),
                  n && aJ(i, n),
                  (l = B[h]),
                  (i.duration = +b5(q, e(o), h, l, B)),
                  (i.delay = (+b5(r, e(o), h, l, B) || 0) - o._delay),
                  !t &&
                    1 === j &&
                    i.delay &&
                    ((o._delay = r = i.delay), (o._start += r), (i.delay = 0)),
                  g.to(l, i, m ? m(h, l, B) : 0),
                  (g._ease = bE.none));
              g.duration() ? (q = r = 0) : (o.timeline = 0);
            } else if (w) {
              (aM(aI(g.vars.defaults, { ease: "none" })),
                (g._ease = bL(w.ease || c.ease || "none")));
              var D,
                E,
                G,
                H = 0;
              if (W(w))
                (w.forEach(function (a) {
                  return g.to(B, a, ">");
                }),
                  g.duration());
              else {
                for (k in ((i = {}), w))
                  "ease" === k || "easeEach" === k || b4(k, w[k], i, w.easeEach);
                for (k in i)
                  for (
                    D = i[k].sort(function (a, b) {
                      return a.t - b.t;
                    }),
                      H = 0,
                      h = 0;
                    h < D.length;
                    h++
                  )
                    (((G = {
                      ease: (E = D[h]).e,
                      duration: ((E.t - (h ? D[h - 1].t : 0)) / 100) * q,
                    })[k] = E.v),
                      g.to(B, G, H),
                      (H += G.duration));
                g.duration() < q && g.to({}, { duration: q - g.duration() });
              }
            }
            q || o.duration((q = g.duration()));
          } else o.timeline = 0;
          return (
            !0 !== u || v || ((bX = e(o)), y.killTweensOf(B), (bX = 0)),
            a$(A, e(o), d),
            c.reversed && o.reverse(),
            c.paused && o.paused(!0),
            (s ||
              (!q &&
                !w &&
                o._start === aA(A._time) &&
                S(s) &&
                (function a(b) {
                  return !b || (b._ts && a(b.parent));
                })(e(o)) &&
                "nested" !== A.data)) &&
              ((o._tTime = -1e-8), o.render(Math.max(0, -r) || 0)),
            z && a_(e(o), z),
            o
          );
        }
        f(b, a);
        var c = b.prototype;
        return (
          (c.render = function (a, b, c) {
            var d,
              e,
              f,
              g,
              h,
              i,
              j,
              k,
              l = this._time,
              m = this._tDur,
              n = this._dur,
              o = a < 0,
              p = a > m - 1e-8 && !o ? m : a < 1e-8 ? 0 : a;
            if (n) {
              if (
                p !== this._tTime ||
                !a ||
                c ||
                (!this._initted && this._tTime) ||
                (this._startAt && this._zTime < 0 !== o) ||
                this._lazy
              ) {
                if (((d = p), (k = this.timeline), this._repeat)) {
                  if (((g = n + this._rDelay), this._repeat < -1 && o))
                    return this.totalTime(100 * g + a, b, c);
                  if (
                    ((d = aA(p % g)),
                    p === m
                      ? ((f = this._repeat), (d = n))
                      : (f = ~~(h = aA(p / g))) && f === h
                        ? ((d = n), f--)
                        : d > n && (d = n),
                    (i = this._yoyo && 1 & f) && (d = n - d),
                    (h = aV(this._tTime, g)),
                    d === l && !c && this._initted && f === h)
                  )
                    return ((this._tTime = p), this);
                  f !== h &&
                    this.vars.repeatRefresh &&
                    !i &&
                    !this._lock &&
                    d !== g &&
                    this._initted &&
                    ((this._lock = c = 1), (this.render(aA(g * f), !0).invalidate()._lock = 0));
                }
                if (!this._initted) {
                  if (a0(this, o ? a : d, c, b, p)) return ((this._tTime = 0), this);
                  if (l !== this._time && !(c && this.vars.repeatRefresh && f !== h)) return this;
                  if (n !== this._dur) return this.render(a, b, c);
                }
                if (this._rEase) {
                  var q = d < l;
                  if (q !== this._inv) {
                    var r = q ? l : n - l;
                    ((this._inv = q),
                      this._from && (this.ratio = 1 - this.ratio),
                      (this._invRatio = this.ratio),
                      (this._invTime = l),
                      (this._invRecip = r ? (q ? -1 : 1) / r : 0),
                      (this._invScale = q ? -this.ratio : 1 - this.ratio),
                      (this._invEase = q ? this._rEase : this._ease));
                  }
                  this.ratio = j =
                    this._invRatio +
                    this._invScale * this._invEase((d - this._invTime) * this._invRecip);
                } else this.ratio = j = this._ease(d / n);
                if (
                  (this._from && (this.ratio = j = 1 - j),
                  (this._tTime = p),
                  (this._time = d),
                  !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
                  !l && p && !b && !h && (bq(this, "onStart"), this._tTime !== p))
                )
                  return this;
                for (e = this._pt; e;) (e.r(j, e.d), (e = e._next));
                ((k && k.render(a < 0 ? a : k._dur * k._ease(d / this._dur), b, c)) ||
                  (this._startAt && (this._zTime = a)),
                  this._onUpdate && !b && (o && aT(this, a, b, c), bq(this, "onUpdate")),
                  this._repeat &&
                    f !== h &&
                    this.vars.onRepeat &&
                    !b &&
                    this.parent &&
                    bq(this, "onRepeat"),
                  (p === this._tDur || !p) &&
                    this._tTime === p &&
                    (o && !this._onUpdate && aT(this, a, !0, !0),
                    (a || !n) &&
                      ((p === this._tDur && this._ts > 0) || (!p && this._ts < 0)) &&
                      aQ(this, 1),
                    !b &&
                      !(o && !l) &&
                      (p || l || i) &&
                      (bq(this, p === m ? "onComplete" : "onReverseComplete", !0),
                      this._prom && !(p < m && this.timeScale() > 0) && this._prom())));
              }
            } else a3(this, a, b, c);
            return this;
          }),
          (c.targets = function () {
            return this._targets;
          }),
          (c.invalidate = function (b) {
            return (
              (b && this.vars.runBackwards) || (this._startAt = 0),
              (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
              (this._ptLookup = []),
              this.timeline && this.timeline.invalidate(b),
              a.prototype.invalidate.call(this, b)
            );
          }),
          (c.resetTo = function (a, b, c, d, e) {
            (E || bC.wake(), this._ts || this.play());
            var f = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
            return (this._initted || b1(this, f),
            b2(this, a, b, c, d, this._ease(f / this._dur), f, e))
              ? this.resetTo(a, b, c, d, 1)
              : (aY(this, 0),
                this.parent || aO(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0),
                this.render(0));
          }),
          (c.kill = function (a, b) {
            if ((void 0 === b && (b = "all"), !a && (!b || "all" === b)))
              return (
                (this._lazy = this._pt = 0),
                this.parent ? br(this) : this.scrollTrigger && this.scrollTrigger.kill(!!w),
                this
              );
            if (this.timeline) {
              var c = this.timeline.totalDuration();
              return (
                this.timeline.killTweensOf(a, b, bX && !0 !== bX.vars.overwrite)._first || br(this),
                this.parent &&
                  c !== this.timeline.totalDuration() &&
                  a5(this, (this._dur * this.timeline._tDur) / c, 0, 1),
                this
              );
            }
            var d,
              e,
              f,
              g,
              h,
              i,
              j,
              k = this._targets,
              l = a ? bf(a) : k,
              m = this._ptLookup,
              n = this._pt;
            if ((!b || "all" === b) && aN(k, l)) return ("all" === b && (this._pt = 0), br(this));
            for (
              d = this._op = this._op || [],
                "all" !== b &&
                  (N(b) &&
                    ((h = {}),
                    ay(b, function (a) {
                      return (h[a] = 1);
                    }),
                    (b = h)),
                  (b = b3(k, b))),
                j = k.length;
              j--;
            )
              if (~l.indexOf(k[j]))
                for (h in ((e = m[j]),
                "all" === b ? ((d[j] = b), (g = e), (f = {})) : ((f = d[j] = d[j] || {}), (g = b)),
                g))
                  ((i = e && e[h]) &&
                    (("kill" in i.d && !0 !== i.d.kill(h)) || aP(this, i, "_pt"), delete e[h]),
                    "all" !== f && (f[h] = 1));
            return (this._initted && !this._pt && n && br(this), this);
          }),
          (b.to = function (a, c) {
            return new b(a, c, arguments[2]);
          }),
          (b.from = function (a, b) {
            return a9(1, arguments);
          }),
          (b.delayedCall = function (a, c, d, e) {
            return new b(c, 0, {
              immediateRender: !1,
              lazy: !1,
              overwrite: !1,
              delay: a,
              onComplete: c,
              onReverseComplete: c,
              onCompleteParams: d,
              onReverseCompleteParams: d,
              callbackScope: e,
            });
          }),
          (b.fromTo = function (a, b, c) {
            return a9(2, arguments);
          }),
          (b.set = function (a, c) {
            return ((c.duration = 0), c.repeatDelay || (c.repeat = 0), new b(a, c));
          }),
          (b.killTweensOf = function (a, b, c) {
            return y.killTweensOf(a, b, c);
          }),
          b
        );
      })(bR);
      (aI(b8.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 }),
        ay("staggerTo,staggerFrom,staggerFromTo", function (a) {
          b8[a] = function () {
            var b = new bS(),
              c = bd.call(arguments, 0);
            return (c.splice("staggerFromTo" === a ? 5 : 4, 0, 0), b[a].apply(b, c));
          };
        }));
      var b9 = function (a, b, c) {
          return (a[b] = c);
        },
        ca = function (a, b, c) {
          return a[b](c);
        },
        cb = function (a, b, c, d) {
          return a[b](d.fp, c);
        },
        cc = function (a, b, c) {
          return a.setAttribute(b, c);
        },
        cd = function (a, b) {
          return O(a[b]) ? ca : Q(a[b]) && a.setAttribute ? cc : b9;
        },
        ce = function (a, b) {
          return b.set(b.t, b.p, Math.round((b.s + b.c * a) * 1e6) / 1e6, b);
        },
        cf = function (a, b) {
          return b.set(b.t, b.p, !!(b.s + b.c * a), b);
        },
        cg = function (a, b) {
          var c = b._pt,
            d = "";
          if (!a && b.b) d = b.b;
          else if (1 === a && b.e) d = b.e;
          else {
            for (; c;)
              ((d = c.p + (c.m ? c.m(c.s + c.c * a) : Math.round((c.s + c.c * a) * 1e4) / 1e4) + d),
                (c = c._next));
            d += b.c;
          }
          b.set(b.t, b.p, d, b);
        },
        ch = function (a, b) {
          for (var c = b._pt; c;) (c.r(a, c.d), (c = c._next));
        },
        ci = function (a, b, c, d) {
          for (var e, f = this._pt; f;) ((e = f._next), f.p === d && f.modifier(a, b, c), (f = e));
        },
        cj = function (a) {
          for (var b, c, d = this._pt; d;)
            ((c = d._next),
              (d.p !== a || d.op) && d.op !== a ? d.dep || (b = 1) : aP(this, d, "_pt"),
              (d = c));
          return !b;
        },
        ck = function (a, b, c, d) {
          d.mSet(a, b, d.m.call(d.tween, c, d.mt), d);
        },
        cl = function (a) {
          for (var b, c, d, e, f = a._pt; f;) {
            for (b = f._next, c = d; c && c.pr > f.pr;) c = c._next;
            ((f._prev = c ? c._prev : e) ? (f._prev._next = f) : (d = f),
              (f._next = c) ? (c._prev = f) : (e = f),
              (f = b));
          }
          a._pt = d;
        },
        cm = (function () {
          function a(a, b, c, d, e, f, g, h, i) {
            ((this.t = b),
              (this.s = d),
              (this.c = e),
              (this.p = c),
              (this.r = f || ce),
              (this.d = g || this),
              (this.set = h || b9),
              (this.pr = i || 0),
              (this._next = a),
              a && (a._prev = this));
          }
          return (
            (a.prototype.modifier = function (a, b, c) {
              ((this.mSet = this.mSet || this.set),
                (this.set = ck),
                (this.m = a),
                (this.mt = c),
                (this.tween = b));
            }),
            a
          );
        })();
      (ay(
        au +
          "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",
        function (a) {
          return (an[a] = 1);
        },
      ),
        (ae.TweenMax = ae.TweenLite = b8),
        (ae.TimelineLite = ae.TimelineMax = bS),
        (y = new bS({
          sortChildren: !1,
          defaults: G,
          autoRemoveChildren: !0,
          id: "root",
          smoothChildTiming: !0,
        })),
        (F.stringFilter = bB));
      var cn = [],
        co = {},
        cp = [],
        cq = 0,
        cr = 0,
        cs = function (a) {
          return (co[a] || cp).map(function (a) {
            return a();
          });
        },
        ct = function () {
          var a = Date.now(),
            b = [];
          a - cq > 2 &&
            (cs("matchMediaInit"),
            cn.forEach(function (a) {
              var c,
                d,
                e,
                f,
                g = a.queries,
                h = a.conditions;
              for (d in g)
                ((c = z.matchMedia(g[d]).matches) && (e = 1), c !== h[d] && ((h[d] = c), (f = 1)));
              f && (a.revert(), e && b.push(a));
            }),
            cs("matchMediaRevert"),
            b.forEach(function (a) {
              return a.onMatch(a, function (b) {
                return a.add(null, b);
              });
            }),
            (cq = a),
            cs("matchMedia"));
        },
        cu = (function () {
          function a(a, b) {
            ((this.selector = b && bg(b)),
              (this.data = []),
              (this._r = []),
              (this.isReverted = !1),
              (this.id = cr++),
              a && this.add(a));
          }
          var b = a.prototype;
          return (
            (b.add = function (a, b, c) {
              O(a) && ((c = b), (b = a), (a = O));
              var d = this,
                e = function () {
                  var a,
                    e = x,
                    f = d.selector;
                  return (
                    e && e !== d && e.data.push(d),
                    c && (d.selector = bg(c)),
                    (x = d),
                    (a = b.apply(d, arguments)),
                    O(a) && d._r.push(a),
                    (x = e),
                    (d.selector = f),
                    (d.isReverted = !1),
                    a
                  );
                };
              return (
                (d.last = e),
                a === O
                  ? e(d, function (a) {
                      return d.add(null, a);
                    })
                  : a
                    ? (d[a] = e)
                    : e
              );
            }),
            (b.ignore = function (a) {
              var b = x;
              ((x = null), a(this), (x = b));
            }),
            (b.getTweens = function () {
              var b = [];
              return (
                this.data.forEach(function (c) {
                  return c instanceof a
                    ? b.push.apply(b, c.getTweens())
                    : c instanceof b8 && !(c.parent && "nested" === c.parent.data) && b.push(c);
                }),
                b
              );
            }),
            (b.clear = function () {
              this._r.length = this.data.length = 0;
            }),
            (b.kill = function (a, b) {
              var c = this;
              if (a) {
                for (var d, e = c.getTweens(), f = c.data.length; f--;)
                  "isFlip" === (d = c.data[f]).data &&
                    (d.revert(),
                    d.getChildren(!0, !0, !1).forEach(function (a) {
                      return e.splice(e.indexOf(a), 1);
                    }));
                for (
                  e
                    .map(function (a) {
                      return {
                        g:
                          a._dur || a._delay || (a._sat && !a._sat.vars.immediateRender)
                            ? a.globalTime(0)
                            : -1 / 0,
                        t: a,
                      };
                    })
                    .sort(function (a, b) {
                      return b.g - a.g || -1 / 0;
                    })
                    .forEach(function (b) {
                      return b.t.revert(a);
                    }),
                    f = c.data.length;
                  f--;
                )
                  (d = c.data[f]) instanceof bS
                    ? "nested" !== d.data && (d.scrollTrigger && d.scrollTrigger.revert(), d.kill())
                    : d instanceof b8 || !d.revert || d.revert(a);
                (c._r.forEach(function (b) {
                  return b(a, c);
                }),
                  (c.isReverted = !0));
              } else
                this.data.forEach(function (a) {
                  return a.kill && a.kill();
                });
              if ((this.clear(), b)) {
                for (var g = cn.length; g--;) cn[g].id === this.id && cn.splice(g, 1);
                (this._mqs &&
                  this._mqs.forEach(function (a) {
                    return a.removeListener
                      ? a.removeListener(ct)
                      : a.removeEventListener("change", ct);
                  }),
                  (this._mqs = null));
              }
            }),
            (b.revert = function (a) {
              this.kill(a || {});
            }),
            a
          );
        })(),
        cv = (function () {
          function a(a) {
            ((this.contexts = []), (this.scope = a), x && x.data.push(this));
          }
          var b = a.prototype;
          return (
            (b.add = function (a, b, c) {
              R(a) || (a = { matches: a });
              var d,
                e,
                f,
                g = new cu(0, c || this.scope),
                h = (g.conditions = {});
              for (e in (x && !g.selector && (g.selector = x.selector),
              this.contexts.push(g),
              (b = g.add("onMatch", b)),
              (g.queries = a),
              a))
                "all" === e
                  ? (f = 1)
                  : (d = z.matchMedia(a[e])) &&
                    (0 > cn.indexOf(g) && cn.push(g),
                    (h[e] = d.matches) && (f = 1),
                    d.addListener ? d.addListener(ct) : d.addEventListener("change", ct),
                    (g._mqs || (g._mqs = [])).push(d));
              return (
                f &&
                  b(g, function (a) {
                    return g.add(null, a);
                  }),
                this
              );
            }),
            (b.revert = function (a) {
              this.kill(a || {});
            }),
            (b.kill = function (a) {
              this.contexts.forEach(function (b) {
                return b.kill(a, !0);
              });
            }),
            a
          );
        })(),
        cw = {
          registerPlugin: function () {
            for (var a = arguments.length, b = Array(a), c = 0; c < a; c++) b[c] = arguments[c];
            b.forEach(function (a) {
              return bt(a);
            });
          },
          timeline: function (a) {
            return new bS(a);
          },
          getTweensOf: function (a, b) {
            return y.getTweensOf(a, b);
          },
          getProperty: function (a, b, c, d) {
            N(a) && (a = bf(a)[0]);
            var e = aw(a || {}).get,
              f = c ? aH : aG;
            return (
              "native" === c && (c = ""),
              a
                ? b
                  ? f(((aq[b] && aq[b].get) || e)(a, b, c, d))
                  : function (b, c, d) {
                      return f(((aq[b] && aq[b].get) || e)(a, b, c, d));
                    }
                : a
            );
          },
          quickSetter: function (a, b, c) {
            if ((a = bf(a)).length > 1) {
              var d = a.map(function (a) {
                  return cA.quickSetter(a, b, c);
                }),
                e = d.length;
              return function (a) {
                for (var b = e; b--;) d[b](a);
              };
            }
            a = a[0] || {};
            var f = aq[b],
              g = aw(a),
              h = (g.harness && (g.harness.aliases || {})[b]) || b,
              i = f
                ? function (b) {
                    var d = new f();
                    ((D._pt = 0),
                      d.init(a, c ? b + c : b, D, 0, [a]),
                      d.render(1, d),
                      D._pt && ch(1, D));
                  }
                : g.set(a, h);
            return f
              ? i
              : function (b) {
                  return i(a, h, c ? b + c : b, g, 1);
                };
          },
          quickTo: function (a, b, c) {
            var d,
              e = cA.to(
                a,
                aI((((d = {})[b] = "+=0.1"), (d.paused = !0), (d.stagger = 0), d), c || {}),
              ),
              f = function (a, c, d) {
                return e.resetTo(b, a, c, d);
              };
            return ((f.tween = e), f);
          },
          isTweening: function (a) {
            return y.getTweensOf(a, !0).length > 0;
          },
          defaults: function (a) {
            return (a && a.ease && (a.ease = bL(a.ease, G.ease)), aK(G, a || {}));
          },
          config: function (a) {
            return aK(F, a || {});
          },
          registerEffect: function (a) {
            var b = a.name,
              c = a.effect,
              d = a.plugins,
              e = a.defaults,
              f = a.extendTimeline;
            ((d || "").split(",").forEach(function (a) {
              return a && !aq[a] && !ae[a] && ah(b + " effect requires " + a + " plugin.");
            }),
              (ar[b] = function (a, b, d) {
                return c(bf(a), aI(b || {}, e), d);
              }),
              f &&
                (bS.prototype[b] = function (a, c, d) {
                  return this.add(ar[b](a, R(c) ? c : (d = c) && {}, this), d);
                }));
          },
          registerEase: function (a, b) {
            bE[a] = bL(b);
          },
          parseEase: function (a, b) {
            return arguments.length ? bL(a, b) : bE;
          },
          getById: function (a) {
            return y.getById(a);
          },
          exportRoot: function (a, b) {
            void 0 === a && (a = {});
            var c,
              d,
              e = new bS(a);
            for (
              e.smoothChildTiming = S(a.smoothChildTiming),
                y.remove(e),
                e._dp = 0,
                e._time = e._tTime = y._time,
                c = y._first;
              c;
            )
              ((d = c._next),
                (b || !(!c._dur && c instanceof b8 && c.vars.onComplete === c._targets[0])) &&
                  a$(e, c, c._start - c._delay),
                (c = d));
            return (a$(y, e, 0), e);
          },
          context: function (a, b) {
            return a ? new cu(a, b) : x;
          },
          matchMedia: function (a) {
            return new cv(a);
          },
          matchMediaRefresh: function () {
            return (
              cn.forEach(function (a) {
                var b,
                  c,
                  d = a.conditions;
                for (c in d) d[c] && ((d[c] = !1), (b = 1));
                b && a.revert();
              }) || ct()
            );
          },
          addEventListener: function (a, b) {
            var c = co[a] || (co[a] = []);
            ~c.indexOf(b) || c.push(b);
          },
          removeEventListener: function (a, b) {
            var c = co[a],
              d = c && c.indexOf(b);
            d >= 0 && c.splice(d, 1);
          },
          utils: {
            wrap: function a(b, c, d) {
              var e = c - b;
              return W(b)
                ? bm(b, a(0, b.length), c)
                : ba(d, function (a) {
                    return ((e + ((a - b) % e)) % e) + b;
                  });
            },
            wrapYoyo: function a(b, c, d) {
              var e = c - b,
                f = 2 * e;
              return W(b)
                ? bm(b, a(0, b.length - 1), c)
                : ba(d, function (a) {
                    return ((a = (f + ((a - b) % f)) % f || 0), b + (a > e ? f - a : a));
                  });
            },
            distribute: bi,
            random: bl,
            snap: bk,
            normalize: function (a, b, c) {
              return bo(a, b, 0, 1, c);
            },
            getUnit: bc,
            clamp: function (a, b, c) {
              return ba(c, function (c) {
                return bb(a, b, c);
              });
            },
            splitColor: bw,
            toArray: bf,
            selector: bg,
            mapRange: bo,
            pipe: function () {
              for (var a = arguments.length, b = Array(a), c = 0; c < a; c++) b[c] = arguments[c];
              return function (a) {
                return b.reduce(function (a, b) {
                  return b(a);
                }, a);
              };
            },
            unitize: function (a, b) {
              return function (c) {
                return a(parseFloat(c)) + (b || bc(c));
              };
            },
            interpolate: function a(b, c, d, e) {
              var f = isNaN(b + c)
                ? 0
                : function (a) {
                    return (1 - a) * b + a * c;
                  };
              if (!f) {
                var g,
                  h,
                  i,
                  j,
                  k,
                  l = N(b),
                  m = {};
                if ((!0 === d && (e = 1) && (d = null), l)) ((b = { p: b }), (c = { p: c }));
                else if (W(b) && !W(c)) {
                  for (i = [], k = (j = b.length) - 2, h = 1; h < j; h++) i.push(a(b[h - 1], b[h]));
                  (j--,
                    (f = function (a) {
                      var b = Math.min(k, ~~(a *= j));
                      return i[b](a - b);
                    }),
                    (d = c));
                } else e || (b = aJ(W(b) ? [] : {}, b));
                if (!i) {
                  for (g in c) b$.call(m, b, g, "get", c[g]);
                  f = function (a) {
                    return ch(a, m) || (l ? b.p : b);
                  };
                }
              }
              return ba(d, f);
            },
            shuffle: bh,
          },
          install: function (a) {
            return (af = aJ(a, ae)) && cA;
          },
          effects: ar,
          ticker: bC,
          updateRoot: bS.updateRoot,
          plugins: aq,
          globalTimeline: y,
          core: {
            PropTween: cm,
            globals: ai,
            Tween: b8,
            Timeline: bS,
            Animation: bR,
            getCache: aw,
            _removeLinkedListItem: aP,
            reverting: function () {
              return w;
            },
            context: function (a) {
              return (a && x && (x.data.push(a), (a._ctx = x)), x);
            },
            suppressOverwrites: function (a) {
              return (v = a);
            },
          },
        };
      (ay("to,from,fromTo,delayedCall,set,killTweensOf", function (a) {
        return (cw[a] = b8[a]);
      }),
        bC.add(bS.updateRoot),
        (D = cw.to({}, { duration: 0 })));
      var cx = function (a, b) {
          for (var c = a._pt; c && c.p !== b && c.op !== b && c.fp !== b;) c = c._next;
          return c;
        },
        cy = function (a, b) {
          var c,
            d,
            e,
            f = a._targets;
          for (c in b)
            for (d = f.length; d--;)
              (e = a._ptLookup[d][c]) &&
                (e = e.d) &&
                (e._pt && (e = cx(e, c)), e && e.modifier && e.modifier(b[c], a, f[d], c));
        },
        cz = function (a, b) {
          return {
            name: a,
            headless: 1,
            rawVars: 1,
            init: function (a, c, d) {
              d._onInit = function (a) {
                var d, e;
                if (
                  (N(c) &&
                    ((d = {}),
                    ay(c, function (a) {
                      return (d[a] = 1);
                    }),
                    (c = d)),
                  b)
                ) {
                  for (e in ((d = {}), c)) d[e] = b(c[e]);
                  c = d;
                }
                cy(a, c);
              };
            },
          };
        },
        cA =
          cw.registerPlugin(
            {
              name: "attr",
              init: function (a, b, c, d, e) {
                var f, g, h;
                for (f in ((this.tween = c), b))
                  ((h = a.getAttribute(f) || ""),
                    ((g = this.add(a, "setAttribute", (h || 0) + "", b[f], d, e, 0, 0, f)).op = f),
                    (g.b = h),
                    this._props.push(f));
              },
              render: function (a, b) {
                for (var c = b._pt; c;) (w ? c.set(c.t, c.p, c.b, c) : c.r(a, c.d), (c = c._next));
              },
            },
            {
              name: "endArray",
              headless: 1,
              init: function (a, b) {
                for (var c = b.length; c--;) this.add(a, c, a[c] || 0, b[c], 0, 0, 0, 0, 0, 1);
              },
            },
            cz("roundProps", bj),
            cz("modifiers"),
            cz("snap", bk),
          ) || cw;
      ((b8.version = bS.version = cA.version = "3.15.1"),
        (B = 1),
        T() && bD(),
        bE.Power0,
        bE.Power1,
        bE.Power2,
        bE.Power3,
        bE.Power4,
        bE.Linear,
        bE.Quad,
        bE.Cubic,
        bE.Quart,
        bE.Quint,
        bE.Strong,
        bE.Elastic,
        bE.Back,
        bE.SteppedEase,
        bE.Bounce,
        bE.Sine,
        bE.Expo,
        bE.Circ);
      var cB,
        cC,
        cD,
        cE,
        cF,
        cG = {},
        cH = 180 / Math.PI,
        cI = Math.PI / 180,
        cJ = Math.atan2,
        cK = /([A-Z])/g,
        cL = /(left|right|width|margin|padding|x)/i,
        cM = /[\s,\(]\S/,
        cN = { autoAlpha: "opacity,visibility", scale: "scaleX,scaleY", alpha: "opacity" },
        cO = function (a, b) {
          return b.set(b.t, b.p, Math.round((b.s + b.c * a) * 1e4) / 1e4 + b.u, b);
        },
        cP = function (a, b) {
          return b.set(b.t, b.p, 1 === a ? b.e : Math.round((b.s + b.c * a) * 1e4) / 1e4 + b.u, b);
        },
        cQ = function (a, b) {
          return b.set(b.t, b.p, a ? Math.round((b.s + b.c * a) * 1e4) / 1e4 + b.u : b.b, b);
        },
        cR = function (a, b) {
          return b.set(
            b.t,
            b.p,
            1 === a ? b.e : a ? Math.round((b.s + b.c * a) * 1e4) / 1e4 + b.u : b.b,
            b,
          );
        },
        cS = function (a, b) {
          var c = b.s + b.c * a;
          b.set(b.t, b.p, ~~(c + (c < 0 ? -0.5 : 0.5)) + b.u, b);
        },
        cT = function (a, b) {
          return b.set(b.t, b.p, a ? b.e : b.b, b);
        },
        cU = function (a, b) {
          return b.set(b.t, b.p, 1 !== a ? b.b : b.e, b);
        },
        cV = function (a, b, c) {
          return (a.style[b] = c);
        },
        cW = function (a, b, c) {
          return a.style.setProperty(b, c);
        },
        cX = function (a, b, c) {
          return (a._gsap[b] = c);
        },
        cY = function (a, b, c) {
          return (a._gsap.scaleX = a._gsap.scaleY = c);
        },
        cZ = function (a, b, c, d, e) {
          var f = a._gsap;
          ((f.scaleX = f.scaleY = c), f.renderTransform(e, f));
        },
        c$ = function (a, b, c, d, e) {
          var f = a._gsap;
          ((f[b] = c), f.renderTransform(e, f));
        },
        c_ = "transform",
        c0 = c_ + "Origin",
        c1 = function a(b, c) {
          var d = this,
            e = this.target,
            f = e.style,
            g = e._gsap;
          if (b in cG && f) {
            if (((this.tfm = this.tfm || {}), "transform" === b))
              return cN.transform.split(",").forEach(function (b) {
                return a.call(d, b, c);
              });
            if (
              (~(b = cN[b] || b).indexOf(",")
                ? b.split(",").forEach(function (a) {
                    return (d.tfm[a] = dj(e, a));
                  })
                : (this.tfm[b] = g.x ? g[b] : dj(e, b)),
              b === c0 && (this.tfm.zOrigin = g.zOrigin),
              this.props.indexOf(c_) >= 0)
            )
              return;
            (g.svg && ((this.svgo = e.getAttribute("data-svg-origin")), this.props.push(c0, c, "")),
              (b = c_));
          }
          (f || c) && this.props.push(b, c, f[b]);
        },
        c2 = function (a) {
          a.translate &&
            (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
        },
        c3 = function () {
          var a,
            b,
            c = this.props,
            d = this.target,
            e = d.style,
            f = d._gsap;
          for (a = 0; a < c.length; a += 3)
            c[a + 1]
              ? 2 === c[a + 1]
                ? d[c[a]](c[a + 2])
                : (d[c[a]] = c[a + 2])
              : c[a + 2]
                ? (e[c[a]] = c[a + 2])
                : e.removeProperty(
                    "--" === c[a].substr(0, 2) ? c[a] : c[a].replace(cK, "-$1").toLowerCase(),
                  );
          if (this.tfm) {
            for (b in this.tfm) f[b] = this.tfm[b];
            (f.svg && (f.renderTransform(), d.setAttribute("data-svg-origin", this.svgo || "")),
              ((a = cF()) && a.isStart) ||
                e[c_] ||
                (c2(e),
                f.zOrigin &&
                  e[c0] &&
                  ((e[c0] += " " + f.zOrigin + "px"), (f.zOrigin = 0), f.renderTransform()),
                (f.uncache = 1)));
          }
        },
        c4 = function (a, b) {
          var c = { target: a, props: [], revert: c3, save: c1 };
          return (
            a._gsap || cA.core.getCache(a),
            b &&
              a.style &&
              a.nodeType &&
              b.split(",").forEach(function (a) {
                return c.save(a);
              }),
            c
          );
        },
        c5 = function (a, b) {
          var c = cB.createElementNS
            ? cB.createElementNS((b || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a)
            : cB.createElement(a);
          return c && c.style ? c : cB.createElement(a);
        },
        c6 = function a(b, c, d) {
          var e = getComputedStyle(b);
          return (
            e[c] ||
            e.getPropertyValue(c.replace(cK, "-$1").toLowerCase()) ||
            e.getPropertyValue(c) ||
            (!d && a(b, c8(c) || c, 1)) ||
            ""
          );
        },
        c7 = "O,Moz,ms,Ms,Webkit".split(","),
        c8 = function (a, b, c) {
          var d = (b || cD).style,
            e = 5;
          if (a in d && !c) return a;
          for (a = a.charAt(0).toUpperCase() + a.substr(1); e-- && !(c7[e] + a in d););
          return e < 0 ? null : (3 === e ? "ms" : e >= 0 ? c7[e] : "") + a;
        },
        c9 = function () {},
        da = function (a) {
          var b,
            c = a.ownerSVGElement,
            d = c5("svg", (c && c.getAttribute("xmlns")) || "http://www.w3.org/2000/svg"),
            e = a.cloneNode(!0);
          ((e.style.display = "block"), d.appendChild(e), cC.appendChild(d));
          try {
            b = e.getBBox();
          } catch (a) {}
          return (d.removeChild(e), cC.removeChild(d), b);
        },
        db = function (a, b) {
          for (var c = b.length; c--;) if (a.hasAttribute(b[c])) return a.getAttribute(b[c]);
        },
        dc = function (a) {
          var b, c;
          try {
            b = a.getBBox();
          } catch (d) {
            ((b = da(a)), (c = 1));
          }
          return (
            (b && (b.width || b.height)) || c || (b = da(a)),
            !b || b.width || b.x || b.y
              ? b
              : {
                  x: +db(a, ["x", "cx", "x1"]) || 0,
                  y: +db(a, ["y", "cy", "y1"]) || 0,
                  width: 0,
                  height: 0,
                }
          );
        },
        dd = function (a) {
          return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && dc(a));
        },
        de = function (a, b) {
          if (b) {
            var c,
              d = a.style;
            (b in cG && b !== c0 && (b = c_),
              d.removeProperty
                ? (("ms" === (c = b.substr(0, 2)) || "webkit" === b.substr(0, 6)) && (b = "-" + b),
                  d.removeProperty("--" === c ? b : b.replace(cK, "-$1").toLowerCase()))
                : d.removeAttribute(b));
          }
        },
        df = function (a, b, c, d, e, f) {
          var g = new cm(a._pt, b, c, 0, 1, f ? cU : cT);
          return ((a._pt = g), (g.b = d), (g.e = e), a._props.push(c), g);
        },
        dg = { deg: 1, rad: 1, turn: 1 },
        dh = { grid: 1, flex: 1 },
        di = function a(b, c, d, e) {
          var f,
            g,
            h,
            i,
            j = parseFloat(d) || 0,
            k = (d + "").trim().substr((j + "").length) || "px",
            l = cD.style,
            m = cL.test(c),
            n = "svg" === b.tagName.toLowerCase(),
            o = (n ? "client" : "offset") + (m ? "Width" : "Height"),
            p = "px" === e,
            q = "%" === e;
          if (e === k || !j || dg[e] || dg[k]) return j;
          if (
            ("px" === k || p || (j = a(b, c, d, "px")),
            (i = b.getCTM && dd(b)),
            (q || "%" === k) && (cG[c] || ~c.indexOf("adius")))
          )
            return (
              (f = i ? b.getBBox()[m ? "width" : "height"] : b[o]),
              az(q ? (j / f) * 100 : (j / 100) * f)
            );
          if (
            ((l[m ? "width" : "height"] = 100 + (p ? k : e)),
            (g =
              ("rem" !== e && ~c.indexOf("adius")) || ("em" === e && b.appendChild && !n)
                ? b
                : b.parentNode),
            i && (g = (b.ownerSVGElement || {}).parentNode),
            (g && g !== cB && g.appendChild) || (g = cB.body),
            (h = g._gsap) && q && h.width && m && h.time === bC.time && !h.uncache)
          )
            return az((j / h.width) * 100);
          if (q && ("height" === c || "width" === c)) {
            var r = b.style[c];
            ((b.style[c] = 100 + e), (f = b[o]), r ? (b.style[c] = r) : de(b, c));
          } else
            ((q || "%" === k) && !dh[c6(g, "display")] && (l.position = c6(b, "position")),
              g === b && (l.position = "static"),
              g.appendChild(cD),
              (f = cD[o]),
              g.removeChild(cD),
              (l.position = "absolute"));
          return (
            m && q && (((h = aw(g)).time = bC.time), (h.width = g[o])),
            az(p ? (f * j) / 100 : f && j ? (100 / f) * j : 0)
          );
        },
        dj = function (a, b, c, d) {
          var e;
          return (
            c9(),
            b in cN && "transform" !== b && ~(b = cN[b]).indexOf(",") && (b = b.split(",")[0]),
            cG[b] && "transform" !== b
              ? ((e = dw(a, d)),
                (e =
                  "transformOrigin" !== b
                    ? e[b]
                    : e.svg
                      ? e.origin
                      : dx(c6(a, c0)) + " " + e.zOrigin + "px"))
              : (!(e = a.style[b]) || "auto" === e || d || ~(e + "").indexOf("calc(")) &&
                (e = (dp[b] && dp[b](a, b, c)) || c6(a, b) || ax(a, b) || +("opacity" === b)),
            c && !~(e + "").trim().indexOf(" ") ? di(a, b, e, c) + c : e
          );
        },
        dk = function (a, b, c, d) {
          if (!c || "none" === c) {
            var e = c8(b, a, 1),
              f = e && c6(a, e, 1);
            f && f !== c
              ? ((b = e), (c = f))
              : "borderColor" === b && (c = c6(a, "borderTopColor"));
          }
          var g,
            h,
            i,
            j,
            k,
            l,
            m,
            n,
            o,
            p,
            q,
            r = new cm(this._pt, a.style, b, 0, 1, cg),
            s = 0,
            t = 0;
          if (
            ((r.b = c),
            (r.e = d),
            (c += ""),
            "var(--" === (d += "").substring(0, 6) && (d = c6(a, d.substring(4, d.indexOf(")")))),
            "auto" === d &&
              ((l = a.style[b]),
              (a.style[b] = d),
              (d = c6(a, b) || d),
              l ? (a.style[b] = l) : de(a, b)),
            bB((g = [c, d])),
            (c = g[0]),
            (d = g[1]),
            (i = c.match(_) || []),
            (d.match(_) || []).length)
          ) {
            for (; (h = _.exec(d));)
              ((m = h[0]),
                (o = d.substring(s, h.index)),
                k
                  ? (k = (k + 1) % 5)
                  : ("rgba(" === o.substr(-5) || "hsla(" === o.substr(-5)) && (k = 1),
                m !== (l = i[t++] || "") &&
                  ((j = parseFloat(l) || 0),
                  (q = l.substr((j + "").length)),
                  "=" === m.charAt(1) && (m = aB(j, m) + q),
                  (n = parseFloat(m)),
                  (p = m.substr((n + "").length)),
                  (s = _.lastIndex - p.length),
                  p || ((p = p || F.units[b] || q), s === d.length && ((d += p), (r.e += p))),
                  q !== p && (j = di(a, b, l, p) || 0),
                  (r._pt = {
                    _next: r._pt,
                    p: o || 1 === t ? o : ",",
                    s: j,
                    c: n - j,
                    m: (k && k < 4) || "zIndex" === b ? Math.round : 0,
                  })));
            r.c = s < d.length ? d.substring(s, d.length) : "";
          } else r.r = "display" === b && "none" === d ? cU : cT;
          return (ab.test(d) && (r.e = 0), (this._pt = r), r);
        },
        dl = { top: "0%", bottom: "100%", left: "0%", right: "100%", center: "50%" },
        dm = function (a) {
          var b = a.split(" "),
            c = b[0],
            d = b[1] || "50%";
          return (
            ("top" === c || "bottom" === c || "left" === d || "right" === d) &&
              ((a = c), (c = d), (d = a)),
            (b[0] = dl[c] || c),
            (b[1] = dl[d] || d),
            b.join(" ")
          );
        },
        dn = function (a, b) {
          if (b.tween && b.tween._time === b.tween._dur) {
            var c,
              d,
              e,
              f = b.t,
              g = f.style,
              h = b.u,
              i = f._gsap;
            if ("all" === h || !0 === h) ((g.cssText = ""), (d = 1));
            else
              for (e = (h = h.split(",")).length; --e > -1;)
                (cG[(c = h[e])] && ((d = 1), (c = "transformOrigin" === c ? c0 : c_)), de(f, c));
            d &&
              (de(f, c_),
              i &&
                (i.svg && f.removeAttribute("transform"),
                (g.scale = g.rotate = g.translate = "none"),
                dw(f, 1),
                (i.uncache = 1),
                c2(g)));
          }
        },
        dp = {
          clearProps: function (a, b, c, d, e) {
            if ("isFromStart" !== e.data) {
              var f = (a._pt = new cm(a._pt, b, c, 0, 0, dn));
              return ((f.u = d), (f.pr = -10), (f.tween = e), a._props.push(c), 1);
            }
          },
        },
        dq = [1, 0, 0, 1, 0, 0],
        dr = {},
        ds = function (a) {
          return "matrix(1, 0, 0, 1, 0, 0)" === a || "none" === a || !a;
        },
        dt = function (a) {
          var b = c6(a, c_);
          return ds(b) ? dq : b.substr(7).match($).map(az);
        },
        du = function (a, b) {
          var c,
            d,
            e,
            f,
            g = a._gsap || aw(a),
            h = a.style,
            i = dt(a);
          return g.svg && a.getAttribute("transform")
            ? "1,0,0,1,0,0" ===
              (i = [
                (e = a.transform.baseVal.consolidate().matrix).a,
                e.b,
                e.c,
                e.d,
                e.e,
                e.f,
              ]).join(",")
              ? dq
              : i
            : (i !== dq ||
                a.offsetParent ||
                a === cC ||
                g.svg ||
                ((e = h.display),
                (h.display = "block"),
                ((c = a.parentNode) && (a.offsetParent || a.getBoundingClientRect().width)) ||
                  ((f = 1), (d = a.nextElementSibling), cC.appendChild(a)),
                (i = dt(a)),
                e ? (h.display = e) : de(a, "display"),
                f && (d ? c.insertBefore(a, d) : c ? c.appendChild(a) : cC.removeChild(a))),
              b && i.length > 6 ? [i[0], i[1], i[4], i[5], i[12], i[13]] : i);
        },
        dv = function (a, b, c, d, e, f) {
          var g,
            h,
            i,
            j,
            k = a._gsap,
            l = e || du(a, !0),
            m = k.xOrigin || 0,
            n = k.yOrigin || 0,
            o = k.xOffset || 0,
            p = k.yOffset || 0,
            q = l[0],
            r = l[1],
            s = l[2],
            t = l[3],
            u = l[4],
            v = l[5],
            w = b.split(" "),
            x = parseFloat(w[0]) || 0,
            y = parseFloat(w[1]) || 0;
          (c
            ? l !== dq &&
              (h = q * t - r * s) &&
              ((i = (t / h) * x + (-s / h) * y + (s * v - t * u) / h),
              (j = (-r / h) * x + (q / h) * y - (q * v - r * u) / h),
              (x = i),
              (y = j))
            : ((x = (g = dc(a)).x + (~w[0].indexOf("%") ? (x / 100) * g.width : x)),
              (y = g.y + (~(w[1] || w[0]).indexOf("%") ? (y / 100) * g.height : y))),
            d || (!1 !== d && k.smooth)
              ? ((k.xOffset = o + ((u = x - m) * q + (v = y - n) * s) - u),
                (k.yOffset = p + (u * r + v * t) - v))
              : (k.xOffset = k.yOffset = 0),
            (k.xOrigin = x),
            (k.yOrigin = y),
            (k.smooth = !!d),
            (k.origin = b),
            (k.originIsAbsolute = !!c),
            (a.style[c0] = "0px 0px"),
            f &&
              (df(f, k, "xOrigin", m, x),
              df(f, k, "yOrigin", n, y),
              df(f, k, "xOffset", o, k.xOffset),
              df(f, k, "yOffset", p, k.yOffset)),
            a.setAttribute("data-svg-origin", x + " " + y));
        },
        dw = function (a, b) {
          var c = a._gsap || new bQ(a);
          if ("x" in c && !b && !c.uncache) return c;
          var d,
            e,
            f,
            g,
            h,
            i,
            j,
            k,
            l,
            m,
            n,
            o,
            p,
            q,
            r,
            s,
            t,
            u,
            v,
            w,
            x,
            y,
            z,
            A,
            B,
            C,
            D,
            E,
            G,
            H,
            I,
            J,
            K = a.style,
            L = c.scaleX < 0,
            M = getComputedStyle(a),
            N = c6(a, c0) || "0";
          return (
            (d = e = f = i = j = k = l = m = n = 0),
            (g = h = 1),
            (c.svg = !!(a.getCTM && dd(a))),
            M.translate &&
              (("none" !== M.translate || "none" !== M.scale || "none" !== M.rotate) &&
                (K[c_] =
                  ("none" !== M.translate
                    ? "translate3d(" +
                      (M.translate + " 0 0").split(" ").slice(0, 3).join(", ") +
                      ") "
                    : "") +
                  ("none" !== M.rotate ? "rotate(" + M.rotate + ") " : "") +
                  ("none" !== M.scale ? "scale(" + M.scale.split(" ").join(",") + ") " : "") +
                  ("none" !== M[c_] ? M[c_] : "")),
              (K.scale = K.rotate = K.translate = "none")),
            (q = du(a, c.svg)),
            c.svg &&
              (c.uncache
                ? ((B = a.getBBox()),
                  (N = c.xOrigin - B.x + "px " + (c.yOrigin - B.y) + "px"),
                  (A = ""))
                : (A = !b && a.getAttribute("data-svg-origin")),
              dv(a, A || N, !!A || c.originIsAbsolute, !1 !== c.smooth, q)),
            (o = c.xOrigin || 0),
            (p = c.yOrigin || 0),
            q !== dq &&
              ((u = q[0]),
              (v = q[1]),
              (w = q[2]),
              (x = q[3]),
              (d = y = q[4]),
              (e = z = q[5]),
              6 === q.length
                ? ((g = Math.sqrt(u * u + v * v)),
                  (h = Math.sqrt(x * x + w * w)),
                  (i = u || v ? cJ(v, u) * cH : 0),
                  (l = w || x ? cJ(w, x) * cH + i : 0) && (h *= Math.abs(Math.cos(l * cI))),
                  c.svg && ((d -= o - (o * u + p * w)), (e -= p - (o * v + p * x))))
                : ((J = q[6]),
                  (H = q[7]),
                  (D = q[8]),
                  (E = q[9]),
                  (G = q[10]),
                  (I = q[11]),
                  (d = q[12]),
                  (e = q[13]),
                  (f = q[14]),
                  (j = (r = cJ(J, G)) * cH),
                  r &&
                    ((A = y * (s = Math.cos(-r)) + D * (t = Math.sin(-r))),
                    (B = z * s + E * t),
                    (C = J * s + G * t),
                    (D = -(y * t) + D * s),
                    (E = -(z * t) + E * s),
                    (G = -(J * t) + G * s),
                    (I = -(H * t) + I * s),
                    (y = A),
                    (z = B),
                    (J = C)),
                  (k = (r = cJ(-w, G)) * cH),
                  r &&
                    ((A = u * (s = Math.cos(-r)) - D * (t = Math.sin(-r))),
                    (B = v * s - E * t),
                    (C = w * s - G * t),
                    (I = x * t + I * s),
                    (u = A),
                    (v = B),
                    (w = C)),
                  (i = (r = cJ(v, u)) * cH),
                  r &&
                    ((A = u * (s = Math.cos(r)) + v * (t = Math.sin(r))),
                    (B = y * s + z * t),
                    (v = v * s - u * t),
                    (z = z * s - y * t),
                    (u = A),
                    (y = B)),
                  j && Math.abs(j) + Math.abs(i) > 359.9 && ((j = i = 0), (k = 180 - k)),
                  (g = az(Math.sqrt(u * u + v * v + w * w))),
                  (h = az(Math.sqrt(z * z + J * J))),
                  (l = Math.abs((r = cJ(y, z))) > 2e-4 ? r * cH : 0),
                  (n = I ? 1 / (I < 0 ? -I : I) : 0)),
              c.svg &&
                ((A = a.getAttribute("transform")),
                (c.forceCSS = a.setAttribute("transform", "") || !ds(c6(a, c_))),
                A && a.setAttribute("transform", A))),
            Math.abs(l) > 90 &&
              270 > Math.abs(l) &&
              (L
                ? ((g *= -1), (l += i <= 0 ? 180 : -180), (i += i <= 0 ? 180 : -180))
                : ((h *= -1), (l += l <= 0 ? 180 : -180))),
            (b = b || c.uncache),
            (c.x =
              d -
              ((c.xPercent =
                d &&
                ((!b && c.xPercent) ||
                  (Math.round(a.offsetWidth / 2) === Math.round(-d) ? -50 : 0)))
                ? (a.offsetWidth * c.xPercent) / 100
                : 0) +
              "px"),
            (c.y =
              e -
              ((c.yPercent =
                e &&
                ((!b && c.yPercent) ||
                  (Math.round(a.offsetHeight / 2) === Math.round(-e) ? -50 : 0)))
                ? (a.offsetHeight * c.yPercent) / 100
                : 0) +
              "px"),
            (c.z = f + "px"),
            (c.scaleX = az(g)),
            (c.scaleY = az(h)),
            (c.rotation = az(i) + "deg"),
            (c.rotationX = az(j) + "deg"),
            (c.rotationY = az(k) + "deg"),
            (c.skewX = l + "deg"),
            (c.skewY = m + "deg"),
            (c.transformPerspective = n + "px"),
            (c.zOrigin = parseFloat(N.split(" ")[2]) || (!b && c.zOrigin) || 0) && (K[c0] = dx(N)),
            (c.xOffset = c.yOffset = 0),
            (c.force3D = F.force3D),
            (c.renderTransform = c.svg ? dC : dz),
            (c.uncache = 0),
            c
          );
        },
        dx = function (a) {
          return (a = a.split(" "))[0] + " " + a[1];
        },
        dy = function (a, b, c) {
          var d = bc(b);
          return az(parseFloat(b) + parseFloat(di(a, "x", c + "px", d))) + d;
        },
        dz = function (a, b) {
          ((b.z = "0px"), (b.rotationY = b.rotationX = "0deg"), (b.force3D = 0), dB(a, b));
        },
        dA = "0deg",
        dB = function (a, b) {
          var c = b || this,
            d = c.xPercent,
            e = c.yPercent,
            f = c.x,
            g = c.y,
            h = c.z,
            i = c.rotation,
            j = c.rotationY,
            k = c.rotationX,
            l = c.skewX,
            m = c.skewY,
            n = c.scaleX,
            o = c.scaleY,
            p = c.transformPerspective,
            q = c.force3D,
            r = c.target,
            s = c.zOrigin,
            t = "",
            u = ("auto" === q && a && 1 !== a) || !0 === q;
          if (s && (k !== dA || j !== dA)) {
            var v,
              w = parseFloat(j) * cI,
              x = Math.sin(w),
              y = Math.cos(w);
            ((f = dy(r, f, -(x * (v = Math.cos((w = parseFloat(k) * cI))) * s))),
              (g = dy(r, g, -(-Math.sin(w) * s))),
              (h = dy(r, h, -(y * v * s) + s)));
          }
          ("0px" !== p && (t += "perspective(" + p + ") "),
            (d || e) && (t += "translate(" + d + "%, " + e + "%) "),
            (u || "0px" !== f || "0px" !== g || "0px" !== h) &&
              (t +=
                "0px" !== h || u
                  ? "translate3d(" + f + ", " + g + ", " + h + ") "
                  : "translate(" + f + ", " + g + ") "),
            i !== dA && (t += "rotate(" + i + ") "),
            j !== dA && (t += "rotateY(" + j + ") "),
            k !== dA && (t += "rotateX(" + k + ") "),
            (l !== dA || m !== dA) && (t += "skew(" + l + ", " + m + ") "),
            (1 !== n || 1 !== o) && (t += "scale(" + n + ", " + o + ") "),
            (r.style[c_] = t || "translate(0, 0)"));
        },
        dC = function (a, b) {
          var c,
            d,
            e,
            f,
            g,
            h = b || this,
            i = h.xPercent,
            j = h.yPercent,
            k = h.x,
            l = h.y,
            m = h.rotation,
            n = h.skewX,
            o = h.skewY,
            p = h.scaleX,
            q = h.scaleY,
            r = h.target,
            s = h.xOrigin,
            t = h.yOrigin,
            u = h.xOffset,
            v = h.yOffset,
            w = h.forceCSS,
            x = parseFloat(k),
            y = parseFloat(l);
          ((m = parseFloat(m)),
            (n = parseFloat(n)),
            (o = parseFloat(o)) && ((n += o = parseFloat(o)), (m += o)),
            m || n
              ? ((m *= cI),
                (n *= cI),
                (c = Math.cos(m) * p),
                (d = Math.sin(m) * p),
                (e = -(Math.sin(m - n) * q)),
                (f = Math.cos(m - n) * q),
                n &&
                  ((o *= cI),
                  (e *= g = Math.sqrt(1 + (g = Math.tan(n - o)) * g)),
                  (f *= g),
                  o && ((c *= g = Math.sqrt(1 + (g = Math.tan(o)) * g)), (d *= g))),
                (c = az(c)),
                (d = az(d)),
                (e = az(e)),
                (f = az(f)))
              : ((c = p), (f = q), (d = e = 0)),
            ((x && !~(k + "").indexOf("px")) || (y && !~(l + "").indexOf("px"))) &&
              ((x = di(r, "x", k, "px")), (y = di(r, "y", l, "px"))),
            (s || t || u || v) &&
              ((x = az(x + s - (s * c + t * e) + u)), (y = az(y + t - (s * d + t * f) + v))),
            (i || j) &&
              ((x = az(x + (i / 100) * (g = r.getBBox()).width)),
              (y = az(y + (j / 100) * g.height))),
            (g = "matrix(" + c + "," + d + "," + e + "," + f + "," + x + "," + y + ")"),
            r.setAttribute("transform", g),
            w && (r.style[c_] = g));
        },
        dD = function (a, b, c, d, e) {
          var f,
            g,
            h = N(e),
            i = parseFloat(e) * (h && ~e.indexOf("rad") ? cH : 1) - d,
            j = d + i + "deg";
          return (
            h &&
              ("short" === (f = e.split("_")[1]) &&
                (i %= 360) != i % 180 &&
                (i += i < 0 ? 360 : -360),
              "cw" === f && i < 0
                ? (i = ((i + 36e9) % 360) - 360 * ~~(i / 360))
                : "ccw" === f && i > 0 && (i = ((i - 36e9) % 360) - 360 * ~~(i / 360))),
            (a._pt = g = new cm(a._pt, b, c, d, i, cP)),
            (g.e = j),
            (g.u = "deg"),
            a._props.push(c),
            g
          );
        },
        dE = function (a, b) {
          for (var c in b) a[c] = b[c];
          return a;
        },
        dF = function (a, b, c) {
          var d,
            e,
            f,
            g,
            h,
            i,
            j,
            k = dE({}, c._gsap),
            l = c.style;
          for (e in (k.svg
            ? ((f = c.getAttribute("transform")),
              c.setAttribute("transform", ""),
              (l[c_] = b),
              (d = dw(c, 1)),
              de(c, c_),
              c.setAttribute("transform", f))
            : ((f = getComputedStyle(c)[c_]), (l[c_] = b), (d = dw(c, 1)), (l[c_] = f)),
          cG))
            (f = k[e]) !== (g = d[e]) &&
              0 > "perspective,force3D,transformOrigin,svgOrigin".indexOf(e) &&
              ((h = bc(f) !== (j = bc(g)) ? di(c, e, f, j) : parseFloat(f)),
              (i = parseFloat(g)),
              (a._pt = new cm(a._pt, d, e, h, i - h, cO)),
              (a._pt.u = j || 0),
              a._props.push(e));
          dE(d, k);
        };
      ay("padding,margin,Width,Radius", function (a, b) {
        var c = "Right",
          d = "Bottom",
          e = "Left",
          f = (b < 3 ? ["Top", c, d, e] : ["Top" + e, "Top" + c, d + c, d + e]).map(function (c) {
            return b < 2 ? a + c : "border" + c + a;
          });
        dp[b > 1 ? "border" + a : a] = function (a, b, c, d, e) {
          var g, h;
          if (arguments.length < 4)
            return 5 ===
              (h = (g = f.map(function (b) {
                return dj(a, b, c);
              })).join(" ")).split(g[0]).length
              ? g[0]
              : h;
          ((g = (d + "").split(" ")),
            (h = {}),
            f.forEach(function (a, b) {
              return (h[a] = g[b] = g[b] || g[((b - 1) / 2) | 0]);
            }),
            a.init(b, h, e));
        };
      });
      var dG = {
        name: "css",
        register: c9,
        targetTest: function (a) {
          return a.style && a.nodeType;
        },
        init: function (a, b, c, d, e) {
          var f,
            g,
            h,
            i,
            j,
            k,
            l,
            m,
            n,
            o,
            p,
            q,
            r,
            s,
            t,
            u,
            v,
            w = this._props,
            x = a.style,
            y = c.vars.startAt;
          for (l in (c9(),
          (this.styles = this.styles || c4(a)),
          (u = this.styles.props),
          (this.tween = c),
          b))
            if ("autoRound" !== l && ((g = b[l]), !(aq[l] && b0(l, b, c, d, a, e)))) {
              if (
                ((j = typeof g),
                (k = dp[l]),
                "function" === j && (j = typeof (g = g.call(c, d, a, e))),
                "string" === j && ~g.indexOf("random(") && (g = bn(g)),
                k)
              )
                k(this, a, l, g, c) && (t = 1);
              else if ("--" === l.substr(0, 2))
                ((f = (getComputedStyle(a).getPropertyValue(l) + "").trim()),
                  (g += ""),
                  (bz.lastIndex = 0),
                  !bz.test(f) &&
                    ((m = bc(f)),
                    (n = bc(g)) ? m !== n && (f = di(a, l, f, n) + n) : m && (g += m)),
                  this.add(x, "setProperty", f, g, d, e, 0, 0, l),
                  w.push(l),
                  u.push(l, 0, x[l]));
              else if ("undefined" !== j) {
                if (
                  (y && l in y
                    ? (N((f = "function" == typeof y[l] ? y[l].call(c, d, a, e) : y[l])) &&
                        ~f.indexOf("random(") &&
                        (f = bn(f)),
                      bc(f + "") || "auto" === f || (f += F.units[l] || bc(dj(a, l)) || ""),
                      "=" === (f + "").charAt(1) && (f = dj(a, l)))
                    : (f = dj(a, l)),
                  (i = parseFloat(f)),
                  (o = "string" === j && "=" === g.charAt(1) && g.substr(0, 2)) &&
                    (g = g.substr(2)),
                  (h = parseFloat(g)),
                  l in cN &&
                    ("autoAlpha" === l &&
                      (1 === i && "hidden" === dj(a, "visibility") && h && (i = 0),
                      u.push("visibility", 0, x.visibility),
                      df(
                        this,
                        x,
                        "visibility",
                        i ? "inherit" : "hidden",
                        h ? "inherit" : "hidden",
                        !h,
                      )),
                    "scale" !== l &&
                      "transform" !== l &&
                      ~(l = cN[l]).indexOf(",") &&
                      (l = l.split(",")[0])),
                  (p = l in cG))
                ) {
                  if (
                    (this.styles.save(l), (v = g), "string" === j && "var(--" === g.substring(0, 6))
                  ) {
                    if ("calc(" === (g = c6(a, g.substring(4, g.indexOf(")")))).substring(0, 5)) {
                      var z = a.style.perspective;
                      ((a.style.perspective = g),
                        (g = c6(a, "perspective")),
                        z ? (a.style.perspective = z) : de(a, "perspective"));
                    }
                    h = parseFloat(g);
                  }
                  if (
                    (q ||
                      (((r = a._gsap).renderTransform && !b.parseTransform) ||
                        dw(a, b.parseTransform),
                      (s = !1 !== b.smoothOrigin && r.smooth),
                      ((q = this._pt =
                        new cm(this._pt, x, c_, 0, 1, r.renderTransform, r, 0, -1)).dep = 1)),
                    "scale" === l)
                  )
                    ((this._pt = new cm(
                      this._pt,
                      r,
                      "scaleY",
                      r.scaleY,
                      (o ? aB(r.scaleY, o + h) : h) - r.scaleY || 0,
                      cO,
                    )),
                      (this._pt.u = 0),
                      w.push("scaleY", l),
                      (l += "X"));
                  else if ("transformOrigin" === l) {
                    (u.push(c0, 0, x[c0]),
                      (g = dm(g)),
                      r.svg
                        ? dv(a, g, 0, s, 0, this)
                        : ((n = parseFloat(g.split(" ")[2]) || 0) !== r.zOrigin &&
                            df(this, r, "zOrigin", r.zOrigin, n),
                          df(this, x, l, dx(f), dx(g))));
                    continue;
                  } else if ("svgOrigin" === l) {
                    dv(a, g, 1, s, 0, this);
                    continue;
                  } else if (l in dr) {
                    dD(this, r, l, i, o ? aB(i, o + g) : g);
                    continue;
                  } else if ("smoothOrigin" === l) {
                    df(this, r, "smooth", r.smooth, g);
                    continue;
                  } else if ("force3D" === l) {
                    r[l] = g;
                    continue;
                  } else if ("transform" === l) {
                    dF(this, g, a);
                    continue;
                  }
                } else l in x || (l = c8(l) || l);
                if (p || ((h || 0 === h) && (i || 0 === i) && !cM.test(g) && l in x))
                  ((m = (f + "").substr((i + "").length)),
                    h || (h = 0),
                    (n = bc(g) || (l in F.units ? F.units[l] : m)),
                    m !== n && (i = di(a, l, f, n)),
                    (this._pt = new cm(
                      this._pt,
                      p ? r : x,
                      l,
                      i,
                      (o ? aB(i, o + h) : h) - i,
                      !p && ("px" === n || "zIndex" === l) && !1 !== b.autoRound ? cS : cO,
                    )),
                    (this._pt.u = n || 0),
                    p && v !== g
                      ? ((this._pt.b = f), (this._pt.e = v), (this._pt.r = cR))
                      : m !== n && "%" !== n && ((this._pt.b = f), (this._pt.r = cQ)));
                else if (l in x) dk.call(this, a, l, f, o ? o + g : g);
                else if (l in a) this.add(a, l, f || a[l], o ? o + g : g, d, e);
                else if ("parseTransform" !== l) {
                  ag(l, g);
                  continue;
                }
                (p ||
                  (l in x
                    ? u.push(l, 0, x[l])
                    : "function" == typeof a[l]
                      ? u.push(l, 2, a[l]())
                      : u.push(l, 1, f || a[l])),
                  w.push(l));
              }
            }
          t && cl(this);
        },
        render: function (a, b) {
          if (b.tween._time || !cF()) for (var c = b._pt; c;) (c.r(a, c.d), (c = c._next));
          else b.styles.revert();
        },
        get: dj,
        aliases: cN,
        getSetter: function (a, b, c) {
          var d = cN[b];
          return (
            d && 0 > d.indexOf(",") && (b = d),
            b in cG && b !== c0 && (a._gsap.x || dj(a, "x"))
              ? c && cE === c
                ? "scale" === b
                  ? cY
                  : cX
                : ((cE = c || {}), "scale" === b ? cZ : c$)
              : a.style && !Q(a.style[b])
                ? cV
                : ~b.indexOf("-")
                  ? cW
                  : cd(a, b)
          );
        },
        core: { _removeProperty: de, _getMatrix: du },
      };
      ((cA.utils.checkPrefix = c8),
        (cA.core.getStyleSaver = c4),
        (dJ = ay(
          "x,y,z,scale,scaleX,scaleY,xPercent,yPercent," +
            (dI = "rotation,rotationX,rotationY,skewX,skewY") +
            ",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
          function (a) {
            cG[a] = 1;
          },
        )),
        ay(dI, function (a) {
          ((F.units[a] = "deg"), (dr[a] = 1));
        }),
        (cN[dJ[13]] = "x,y,z,scale,scaleX,scaleY,xPercent,yPercent," + dI),
        ay(
          "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",
          function (a) {
            var b = a.split(":");
            cN[b[1]] = dJ[b[0]];
          },
        ),
        ay(
          "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
          function (a) {
            F.units[a] = "px";
          },
        ),
        cA.registerPlugin(dG));
      var dH = cA.registerPlugin(dG) || cA;
      dH.core.Tween;
      var dI,
        dJ,
        dK,
        dL,
        dM,
        dN,
        dO,
        dP,
        dQ,
        dR,
        dS,
        dT,
        dU,
        dV,
        dW,
        dX = function () {
          return dK || !1;
        },
        dY = 1,
        dZ = [],
        d$ = [],
        d_ = [],
        d0 = Date.now,
        d1 = function (a, b) {
          return b;
        },
        d2 = function () {
          var a = dS.core,
            b = a.bridge || {},
            c = a._scrollers,
            d = a._proxies;
          (c.push.apply(c, d$),
            d.push.apply(d, d_),
            (d$ = c),
            (d_ = d),
            (d1 = function (a, c) {
              return b[a](c);
            }));
        },
        d3 = function (a, b) {
          return ~d_.indexOf(a) && d_[d_.indexOf(a) + 1][b];
        },
        d4 = function (a) {
          return !!~dT.indexOf(a);
        },
        d5 = function (a, b, c, d, e) {
          return a.addEventListener(b, c, { passive: !1 !== d, capture: !!e });
        },
        d6 = function (a, b, c, d) {
          return a.removeEventListener(b, c, !!d);
        },
        d7 = "scrollLeft",
        d8 = "scrollTop",
        d9 = function () {
          return (dU && dU.isPressed) || d$.cache++;
        },
        ea = function (a, b) {
          var c = function c(d) {
            if (d || 0 === d) {
              dY &&
                "manual" !== dM.history.scrollRestoration &&
                (dM.history.scrollRestoration = "manual");
              var e = dU && dU.isPressed;
              (a((d = c.v = Math.round(d) || (dU && dU.iOS ? 1 : 0))),
                (c.cacheID = d$.cache),
                e && d1("ss", d));
            } else
              (b || d$.cache !== c.cacheID || d1("ref")) && ((c.cacheID = d$.cache), (c.v = a()));
            return c.v + c.offset;
          };
          return ((c.offset = 0), a && c);
        },
        eb = {
          s: d7,
          p: "left",
          p2: "Left",
          os: "right",
          os2: "Right",
          d: "width",
          d2: "Width",
          a: "x",
          sc: ea(function (a) {
            return arguments.length
              ? dM.scrollTo(a, ec.sc())
              : dM.pageXOffset || dN[d7] || dO[d7] || dP[d7] || 0;
          }),
        },
        ec = {
          s: d8,
          p: "top",
          p2: "Top",
          os: "bottom",
          os2: "Bottom",
          d: "height",
          d2: "Height",
          a: "y",
          op: eb,
          sc: ea(function (a) {
            return arguments.length
              ? dM.scrollTo(eb.sc(), a)
              : dM.pageYOffset || dN[d8] || dO[d8] || dP[d8] || 0;
          }),
        },
        ed = function (a, b) {
          return (
            ((b && b._ctx && b._ctx.selector) || dK.utils.toArray)(a)[0] ||
            ("string" == typeof a && !1 !== dK.config().nullTargetWarn
              ? console.warn("Element not found:", a)
              : null)
          );
        },
        ee = function (a, b) {
          for (var c = b.length; c--;) if (b[c] === a || b[c].contains(a)) return !0;
          return !1;
        },
        ef = function (a, b) {
          var c = b.s,
            d = b.sc;
          d4(a) && (a = dN.scrollingElement || dO);
          var e = d$.indexOf(a),
            f = d === ec.sc ? 1 : 2;
          (~e || (e = d$.push(a) - 1), d$[e + f] || d5(a, "scroll", d9));
          var g = d$[e + f],
            h =
              g ||
              (d$[e + f] =
                ea(d3(a, c), !0) ||
                (d4(a)
                  ? d
                  : ea(function (b) {
                      return arguments.length ? (a[c] = b) : a[c];
                    })));
          return (
            (h.target = a),
            g || (h.smooth = "smooth" === dK.getProperty(a, "scrollBehavior")),
            h
          );
        },
        eg = function (a, b, c) {
          var d = a,
            e = a,
            f = d0(),
            g = f,
            h = b || 50,
            i = Math.max(500, 3 * h),
            j = function (a, b) {
              var i = d0();
              b || i - f > h
                ? ((e = d), (d = a), (g = f), (f = i))
                : c
                  ? (d += a)
                  : (d = e + ((a - e) / (i - g)) * (f - g));
            };
          return {
            update: j,
            reset: function () {
              ((e = d = c ? 0 : d), (g = f = 0));
            },
            getVelocity: function (a) {
              var b = g,
                h = e,
                k = d0();
              return (
                (a || 0 === a) && a !== d && j(a),
                f === g || k - g > i ? 0 : ((d + (c ? h : -h)) / ((c ? k : f) - b)) * 1e3
              );
            },
          };
        },
        eh = function (a, b) {
          return (
            b && !a._gsapAllow && !1 !== a.cancelable && a.preventDefault(),
            a.changedTouches ? a.changedTouches[0] : a
          );
        },
        ei = function (a) {
          var b = Math.max.apply(Math, a),
            c = Math.min.apply(Math, a);
          return Math.abs(b) >= Math.abs(c) ? b : c;
        },
        ej = function () {
          (dS = dK.core.globals().ScrollTrigger) && dS.core && d2();
        },
        ek = function (a) {
          return (
            (dK = a || dX()),
            !dL &&
              dK &&
              "u" > typeof document &&
              document.body &&
              ((dM = window),
              (dO = (dN = document).documentElement),
              (dP = dN.body),
              (dT = [dM, dN, dO, dP]),
              dK.utils.clamp,
              (dW = dK.core.context || function () {}),
              (dR = "onpointerenter" in dP ? "pointer" : "mouse"),
              (dQ = el.isTouch =
                dM.matchMedia && dM.matchMedia("(hover: none), (pointer: coarse)").matches
                  ? 1
                  : 2 *
                    ("ontouchstart" in dM ||
                      navigator.maxTouchPoints > 0 ||
                      navigator.msMaxTouchPoints > 0)),
              (dV = el.eventTypes =
                (
                  "ontouchstart" in dO
                    ? "touchstart,touchmove,touchcancel,touchend"
                    : !("onpointerdown" in dO)
                      ? "mousedown,mousemove,mouseup,mouseup"
                      : "pointerdown,pointermove,pointercancel,pointerup"
                ).split(",")),
              setTimeout(function () {
                return (dY = 0);
              }, 500),
              (dL = 1)),
            dS || ej(),
            dL
          );
        };
      ((eb.op = ec), (d$.cache = 0));
      var el = (function () {
        var a;
        function b(a) {
          this.init(a);
        }
        return (
          (b.prototype.init = function (a) {
            (dL || ek(dK) || console.warn("Please gsap.registerPlugin(Observer)"), dS || ej());
            var b = a.tolerance,
              c = a.dragMinimum,
              d = a.type,
              e = a.target,
              f = a.lineHeight,
              g = a.debounce,
              h = a.preventDefault,
              i = a.onStop,
              j = a.onStopDelay,
              k = a.ignore,
              l = a.wheelSpeed,
              m = a.event,
              n = a.onDragStart,
              o = a.onDragEnd,
              p = a.onDrag,
              q = a.onPress,
              r = a.onRelease,
              s = a.onRight,
              t = a.onLeft,
              u = a.onUp,
              v = a.onDown,
              w = a.onChangeX,
              x = a.onChangeY,
              y = a.onChange,
              z = a.onToggleX,
              A = a.onToggleY,
              B = a.onHover,
              C = a.onHoverEnd,
              D = a.onMove,
              E = a.ignoreCheck,
              F = a.isNormalizer,
              G = a.onGestureStart,
              H = a.onGestureEnd,
              I = a.onWheel,
              J = a.onEnable,
              K = a.onDisable,
              L = a.onClick,
              M = a.scrollSpeed,
              N = a.capture,
              O = a.allowClicks,
              P = a.lockAxis,
              Q = a.onLockAxis;
            ((this.target = e = ed(e) || dO),
              (this.vars = a),
              k && (k = dK.utils.toArray(k)),
              (b = b || 1e-9),
              (c = c || 0),
              (l = l || 1),
              (M = M || 1),
              (d = d || "wheel,touch,pointer"),
              (g = !1 !== g),
              f || (f = parseFloat(dM.getComputedStyle(dP).lineHeight) || 22));
            var R,
              S,
              T,
              U,
              V,
              W,
              X,
              Y = this,
              Z = 0,
              $ = 0,
              _ = a.passive || (!h && !1 !== a.passive),
              aa = ef(e, eb),
              ab = ef(e, ec),
              ac = aa(),
              ad = ab(),
              ae = ~d.indexOf("touch") && !~d.indexOf("pointer") && "pointerdown" === dV[0],
              af = d4(e),
              ag = e.ownerDocument || dN,
              ah = [0, 0, 0],
              ai = [0, 0, 0],
              aj = 0,
              ak = function () {
                return (aj = d0());
              },
              al = function (a, b) {
                return (
                  ((Y.event = a) && k && ee(a.target, k)) ||
                  (b && ae && "touch" !== a.pointerType) ||
                  (E && E(a, b))
                );
              },
              am = function () {
                var a = (Y.deltaX = ei(ah)),
                  c = (Y.deltaY = ei(ai)),
                  d = Math.abs(a) >= b,
                  e = Math.abs(c) >= b;
                (y && (d || e) && y(Y, a, c, ah, ai),
                  d &&
                    (s && Y.deltaX > 0 && s(Y),
                    t && Y.deltaX < 0 && t(Y),
                    w && w(Y),
                    z && Y.deltaX < 0 != Z < 0 && z(Y),
                    (Z = Y.deltaX),
                    (ah[0] = ah[1] = ah[2] = 0)),
                  e &&
                    (v && Y.deltaY > 0 && v(Y),
                    u && Y.deltaY < 0 && u(Y),
                    x && x(Y),
                    A && Y.deltaY < 0 != $ < 0 && A(Y),
                    ($ = Y.deltaY),
                    (ai[0] = ai[1] = ai[2] = 0)),
                  (U || T) &&
                    (D && D(Y), T && (n && 1 === T && n(Y), p && p(Y), (T = 0)), (U = !1)),
                  W && ((W = !1), 1) && Q && Q(Y),
                  V && (I(Y), (V = !1)),
                  (R = 0));
              },
              an = function (a, b, c) {
                ((ah[c] += a),
                  (ai[c] += b),
                  Y._vx.update(a),
                  Y._vy.update(b),
                  g ? R || (R = requestAnimationFrame(am)) : am());
              },
              ao = function (a, b) {
                (P && !X && ((Y.axis = X = Math.abs(a) > Math.abs(b) ? "x" : "y"), (W = !0)),
                  "y" !== X && ((ah[2] += a), Y._vx.update(a, !0)),
                  "x" !== X && ((ai[2] += b), Y._vy.update(b, !0)),
                  g ? R || (R = requestAnimationFrame(am)) : am());
              },
              ap = function (a) {
                if (!al(a, 1)) {
                  var b = (a = eh(a, h)).clientX,
                    d = a.clientY,
                    e = b - Y.x,
                    f = d - Y.y,
                    g = Y.isDragging;
                  ((Y.x = b),
                    (Y.y = d),
                    (g ||
                      ((e || f) && (Math.abs(Y.startX - b) >= c || Math.abs(Y.startY - d) >= c))) &&
                      (T || (T = g ? 2 : 1), g || (Y.isDragging = !0), ao(e, f)));
                }
              },
              aq = (Y.onPress = function (a) {
                al(a, 1) ||
                  (a && a.button) ||
                  ((Y.axis = X = null),
                  S.pause(),
                  (Y.isPressed = !0),
                  (a = eh(a)),
                  (Z = $ = 0),
                  (Y.startX = Y.x = a.clientX),
                  (Y.startY = Y.y = a.clientY),
                  Y._vx.reset(),
                  Y._vy.reset(),
                  d5(F ? e : ag, dV[1], ap, _, !0),
                  (Y.deltaX = Y.deltaY = 0),
                  q && q(Y));
              }),
              ar = (Y.onRelease = function (a) {
                if (!al(a, 1)) {
                  d6(F ? e : ag, dV[1], ap, !0);
                  var b = !isNaN(Y.y - Y.startY),
                    c = Y.isDragging,
                    d = c && (Math.abs(Y.x - Y.startX) > 3 || Math.abs(Y.y - Y.startY) > 3),
                    f = eh(a);
                  (!d &&
                    b &&
                    (Y._vx.reset(),
                    Y._vy.reset(),
                    h &&
                      O &&
                      dK.delayedCall(0.08, function () {
                        if (d0() - aj > 300 && !a.defaultPrevented) {
                          if (a.target.click) a.target.click();
                          else if (ag.createEvent) {
                            var b = ag.createEvent("MouseEvents");
                            (b.initMouseEvent(
                              "click",
                              !0,
                              !0,
                              dM,
                              1,
                              f.screenX,
                              f.screenY,
                              f.clientX,
                              f.clientY,
                              !1,
                              !1,
                              !1,
                              !1,
                              0,
                              null,
                            ),
                              a.target.dispatchEvent(b));
                          }
                        }
                      })),
                    (Y.isDragging = Y.isGesturing = Y.isPressed = !1),
                    i && c && !F && S.restart(!0),
                    T && am(),
                    o && c && o(Y),
                    r && r(Y, d));
                }
              }),
              as = function (a) {
                return (
                  a.touches && a.touches.length > 1 && (Y.isGesturing = !0) && G(a, Y.isDragging)
                );
              },
              at = function () {
                return ((Y.isGesturing = !1), H(Y));
              },
              au = function (a) {
                if (!al(a)) {
                  var b = aa(),
                    c = ab();
                  (an((b - ac) * M, (c - ad) * M, 1), (ac = b), (ad = c), i && S.restart(!0));
                }
              },
              av = function (a) {
                if (!al(a)) {
                  ((a = eh(a, h)), I && (V = !0));
                  var b = (1 === a.deltaMode ? f : 2 === a.deltaMode ? dM.innerHeight : 1) * l;
                  (an(a.deltaX * b, a.deltaY * b, 0), i && !F && S.restart(!0));
                }
              },
              aw = function (a) {
                if (!al(a)) {
                  var b = a.clientX,
                    c = a.clientY,
                    d = b - Y.x,
                    e = c - Y.y;
                  ((Y.x = b), (Y.y = c), (U = !0), i && S.restart(!0), (d || e) && ao(d, e));
                }
              },
              ax = function (a) {
                ((Y.event = a), B(Y));
              },
              ay = function (a) {
                ((Y.event = a), C(Y));
              },
              az = function (a) {
                return al(a) || (eh(a, h) && L(Y));
              };
            ((S = Y._dc =
              dK
                .delayedCall(j || 0.25, function () {
                  (Y._vx.reset(), Y._vy.reset(), S.pause(), i && i(Y));
                })
                .pause()),
              (Y.deltaX = Y.deltaY = 0),
              (Y._vx = eg(0, 50, !0)),
              (Y._vy = eg(0, 50, !0)),
              (Y.scrollX = aa),
              (Y.scrollY = ab),
              (Y.isDragging = Y.isGesturing = Y.isPressed = !1),
              dW(this),
              (Y.enable = function (a) {
                return (
                  !Y.isEnabled &&
                    (d5(af ? ag : e, "scroll", d9),
                    d.indexOf("scroll") >= 0 && d5(af ? ag : e, "scroll", au, _, N),
                    d.indexOf("wheel") >= 0 && d5(e, "wheel", av, _, N),
                    ((d.indexOf("touch") >= 0 && dQ) || d.indexOf("pointer") >= 0) &&
                      (d5(e, dV[0], aq, _, N),
                      d5(ag, dV[2], ar),
                      d5(ag, dV[3], ar),
                      O && d5(e, "click", ak, !0, !0),
                      L && d5(e, "click", az),
                      G && d5(ag, "gesturestart", as),
                      H && d5(ag, "gestureend", at),
                      B && d5(e, dR + "enter", ax),
                      C && d5(e, dR + "leave", ay),
                      D && d5(e, dR + "move", aw)),
                    (Y.isEnabled = !0),
                    (Y.isDragging = Y.isGesturing = Y.isPressed = U = T = !1),
                    Y._vx.reset(),
                    Y._vy.reset(),
                    (ac = aa()),
                    (ad = ab()),
                    a && a.type && aq(a),
                    J && J(Y)),
                  Y
                );
              }),
              (Y.disable = function () {
                Y.isEnabled &&
                  (dZ.filter(function (a) {
                    return a !== Y && d4(a.target);
                  }).length || d6(af ? ag : e, "scroll", d9),
                  Y.isPressed && (Y._vx.reset(), Y._vy.reset(), d6(F ? e : ag, dV[1], ap, !0)),
                  d6(af ? ag : e, "scroll", au, N),
                  d6(e, "wheel", av, N),
                  d6(e, dV[0], aq, N),
                  d6(ag, dV[2], ar),
                  d6(ag, dV[3], ar),
                  d6(e, "click", ak, !0),
                  d6(e, "click", az),
                  d6(ag, "gesturestart", as),
                  d6(ag, "gestureend", at),
                  d6(e, dR + "enter", ax),
                  d6(e, dR + "leave", ay),
                  d6(e, dR + "move", aw),
                  (Y.isEnabled = Y.isPressed = Y.isDragging = !1),
                  K && K(Y));
              }),
              (Y.kill = Y.revert =
                function () {
                  Y.disable();
                  var a = dZ.indexOf(Y);
                  (a >= 0 && dZ.splice(a, 1), dU === Y && (dU = 0));
                }),
              dZ.push(Y),
              F && d4(e) && (dU = Y),
              Y.enable(m));
          }),
          (a = [
            {
              key: "velocityX",
              get: function () {
                return this._vx.getVelocity();
              },
            },
            {
              key: "velocityY",
              get: function () {
                return this._vy.getVelocity();
              },
            },
          ]),
          (function (a, b) {
            for (var c = 0; c < b.length; c++) {
              var d = b[c];
              ((d.enumerable = d.enumerable || !1),
                (d.configurable = !0),
                "value" in d && (d.writable = !0),
                Object.defineProperty(a, d.key, d));
            }
          })(b.prototype, a),
          b
        );
      })();
      ((el.version = "3.15.1"),
        (el.create = function (a) {
          return new el(a);
        }),
        (el.register = ek),
        (el.getAll = function () {
          return dZ.slice();
        }),
        (el.getById = function (a) {
          return dZ.filter(function (b) {
            return b.vars.id === a;
          })[0];
        }),
        dX() && dK.registerPlugin(el));
      var em,
        en,
        eo,
        ep,
        eq,
        er,
        es,
        et,
        eu,
        ev,
        ew,
        ex,
        ey,
        ez,
        eA,
        eB,
        eC,
        eD,
        eE,
        eF,
        eG,
        eH,
        eI,
        eJ,
        eK,
        eL,
        eM,
        eN,
        eO,
        eP,
        eQ,
        eR,
        eS,
        eT,
        eU,
        eV,
        eW,
        eX,
        eY = 1,
        eZ = Date.now,
        e$ = eZ(),
        e_ = 0,
        e0 = 0,
        e1 = function (a, b, c) {
          var d = ff(a) && ("clamp(" === a.substr(0, 6) || a.indexOf("max") > -1);
          return ((c["_" + b + "Clamp"] = d), d ? a.substr(6, a.length - 7) : a);
        },
        e2 = function (a, b) {
          return b && (!ff(a) || "clamp(" !== a.substr(0, 6)) ? "clamp(" + a + ")" : a;
        },
        e3 = function () {
          return (ez = 1);
        },
        e4 = function () {
          return (ez = 0);
        },
        e5 = function (a) {
          return a;
        },
        e6 = function (a) {
          return Math.round(1e5 * a) / 1e5 || 0;
        },
        e7 = function () {
          return !1;
        },
        e8 = function () {
          return em || (e7() && (em = window.gsap) && em.registerPlugin && em);
        },
        e9 = function (a) {
          return !!~es.indexOf(a);
        },
        fa = function (a) {
          return ("Height" === a ? eQ : eo["inner" + a]) || eq["client" + a] || er["client" + a];
        },
        fb = function (a) {
          return (
            d3(a, "getBoundingClientRect") ||
            (e9(a)
              ? function () {
                  return ((gi.width = eo.innerWidth), (gi.height = eQ), gi);
                }
              : function () {
                  return fB(a);
                })
          );
        },
        fc = function (a, b, c) {
          var d = c.d,
            e = c.d2,
            f = c.a;
          return (f = d3(a, "getBoundingClientRect"))
            ? function () {
                return f()[d];
              }
            : function () {
                return (b ? fa(e) : a["client" + e]) || 0;
              };
        },
        fd = function (a, b) {
          var c = b.s,
            d = b.d2,
            e = b.d,
            f = b.a;
          return Math.max(
            0,
            (f = d3(a, (c = "scroll" + d)))
              ? f() - fb(a)()[e]
              : e9(a)
                ? (eq[c] || er[c]) - fa(d)
                : a[c] - a["offset" + d],
          );
        },
        fe = function (a, b) {
          for (var c = 0; c < eE.length; c += 3)
            (!b || ~b.indexOf(eE[c + 1])) && a(eE[c], eE[c + 1], eE[c + 2]);
        },
        ff = function (a) {
          return "string" == typeof a;
        },
        fg = function (a) {
          return "function" == typeof a;
        },
        fh = function (a) {
          return "number" == typeof a;
        },
        fi = function (a) {
          return "object" == typeof a;
        },
        fj = function (a, b, c) {
          return a && a.progress(+!b) && c && a.pause();
        },
        fk = function (a, b, c) {
          if (a.enabled) {
            var d = a._ctx
              ? a._ctx.add(function () {
                  return b(a, c);
                })
              : b(a, c);
            d && d.totalTime && (a.callbackAnimation = d);
          }
        },
        fl = Math.abs,
        fm = "left",
        fn = "right",
        fo = "bottom",
        fp = "width",
        fq = "height",
        fr = "Right",
        fs = "Left",
        ft = "Bottom",
        fu = "padding",
        fv = "margin",
        fw = "Width",
        fx = "Height",
        fy = function (a) {
          return eo.getComputedStyle(a.nodeType === Node.DOCUMENT_NODE ? a.scrollingElement : a);
        },
        fz = function (a) {
          var b = fy(a).position;
          a.style.position = "absolute" === b || "fixed" === b ? b : "relative";
        },
        fA = function (a, b) {
          for (var c in b) c in a || (a[c] = b[c]);
          return a;
        },
        fB = function (a, b) {
          var c =
              b &&
              "matrix(1, 0, 0, 1, 0, 0)" !== fy(a)[eA] &&
              em
                .to(a, {
                  x: 0,
                  y: 0,
                  xPercent: 0,
                  yPercent: 0,
                  rotation: 0,
                  rotationX: 0,
                  rotationY: 0,
                  scale: 1,
                  skewX: 0,
                  skewY: 0,
                })
                .progress(1),
            d = a.getBoundingClientRect
              ? a.getBoundingClientRect()
              : a.scrollingElement.getBoundingClientRect();
          return (c && c.progress(0).kill(), d);
        },
        fC = function (a, b) {
          var c = b.d2;
          return a["offset" + c] || a["client" + c] || 0;
        },
        fD = function (a) {
          var b,
            c = [],
            d = a.labels,
            e = a.duration();
          for (b in d) c.push(d[b] / e);
          return c;
        },
        fE = function (a) {
          var b = em.utils.snap(a),
            c =
              Array.isArray(a) &&
              a.slice(0).sort(function (a, b) {
                return a - b;
              });
          return c
            ? function (a, d, e) {
                var f;
                if ((void 0 === e && (e = 0.001), !d)) return b(a);
                if (d > 0) {
                  for (a -= e, f = 0; f < c.length; f++) if (c[f] >= a) return c[f];
                  return c[f - 1];
                }
                for (f = c.length, a += e; f--;) if (c[f] <= a) return c[f];
                return c[0];
              }
            : function (c, d, e) {
                void 0 === e && (e = 0.001);
                var f = b(c);
                return !d || Math.abs(f - c) < e || f - c < 0 == d < 0
                  ? f
                  : b(d < 0 ? c - a : c + a);
              };
        },
        fF = function (a, b, c, d) {
          return c.split(",").forEach(function (c) {
            return a(b, c, d);
          });
        },
        fG = function (a, b, c, d, e) {
          return a.addEventListener(b, c, { passive: !d, capture: !!e });
        },
        fH = function (a, b, c, d) {
          return a.removeEventListener(b, c, !!d);
        },
        fI = function (a, b, c) {
          (c = c && c.wheelHandler) && (a(b, "wheel", c), a(b, "touchmove", c));
        },
        fJ = {
          startColor: "green",
          endColor: "red",
          indent: 0,
          fontSize: "16px",
          fontWeight: "normal",
        },
        fK = { toggleActions: "play", anticipatePin: 0 },
        fL = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
        fM = function (a, b) {
          if (ff(a)) {
            var c = a.indexOf("="),
              d = ~c ? (a.charAt(c - 1) + 1) * parseFloat(a.substr(c + 1)) : 0;
            (~c && (a.indexOf("%") > c && (d *= b / 100), (a = a.substr(0, c - 1))),
              (a =
                d +
                (a in fL
                  ? fL[a] * b
                  : ~a.indexOf("%")
                    ? (parseFloat(a) * b) / 100
                    : parseFloat(a) || 0)));
          }
          return a;
        },
        fN = function (a, b, c, d, e, f, g, h) {
          var i = e.startColor,
            j = e.endColor,
            k = e.fontSize,
            l = e.indent,
            m = e.fontWeight,
            n = ep.createElement("div"),
            o = e9(c) || "fixed" === d3(c, "pinType"),
            p = -1 !== a.indexOf("scroller"),
            q = o ? er : "IFRAME" === c.tagName ? c.contentDocument.body : c,
            r = -1 !== a.indexOf("start"),
            s = r ? i : j,
            t =
              "border-color:" +
              s +
              ";font-size:" +
              k +
              ";color:" +
              s +
              ";font-weight:" +
              m +
              ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
          return (
            (t += "position:" + ((p || h) && o ? "fixed;" : "absolute;")),
            (p || h || !o) && (t += (d === ec ? fn : fo) + ":" + (f + parseFloat(l)) + "px;"),
            g && (t += "box-sizing:border-box;text-align:left;width:" + g.offsetWidth + "px;"),
            (n._isStart = r),
            n.setAttribute("class", "gsap-marker-" + a + (b ? " marker-" + b : "")),
            (n.style.cssText = t),
            (n.innerText = b || 0 === b ? a + "-" + b : a),
            q.children[0] ? q.insertBefore(n, q.children[0]) : q.appendChild(n),
            (n._offset = n["offset" + d.op.d2]),
            fO(n, 0, d, r),
            n
          );
        },
        fO = function (a, b, c, d) {
          var e = { display: "block" },
            f = c[d ? "os2" : "p2"],
            g = c[d ? "p2" : "os2"];
          ((a._isFlipped = d),
            (e[c.a + "Percent"] = d ? -100 : 0),
            (e[c.a] = d ? "1px" : 0),
            (e["border" + f + fw] = 1),
            (e["border" + g + fw] = 0),
            (e[c.p] = b + "px"),
            em.set(a, e));
        },
        fP = [],
        fQ = {},
        fR = function () {
          return eZ() - e_ > 34 && (eU || (eU = requestAnimationFrame(f9)));
        },
        fS = function () {
          (eI && eI.isPressed && !(eI.startX > er.clientWidth)) ||
            (d$.cache++,
            eI ? eU || (eU = requestAnimationFrame(f9)) : f9(),
            e_ || fY("scrollStart"),
            (e_ = eZ()));
        },
        fT = function () {
          ((eL = eo.innerWidth), (eK = eo.innerHeight));
        },
        fU = function (a) {
          (d$.cache++,
            (!0 === a ||
              (!ey &&
                !eH &&
                !ep.fullscreenElement &&
                !ep.webkitFullscreenElement &&
                (!eJ ||
                  eL !== eo.innerWidth ||
                  Math.abs(eo.innerHeight - eK) > 0.25 * eo.innerHeight))) &&
              et.restart(!0));
        },
        fV = {},
        fW = [],
        fX = function a() {
          return fH(gp, "scrollEnd", a) || f6(!0);
        },
        fY = function (a) {
          return (
            (fV[a] &&
              fV[a].map(function (a) {
                return a();
              })) ||
            fW
          );
        },
        fZ = [],
        f$ = function (a) {
          for (var b = 0; b < fZ.length; b += 5)
            (!a || (fZ[b + 4] && fZ[b + 4].query === a)) &&
              ((fZ[b].style.cssText = fZ[b + 1]),
              fZ[b].getBBox && fZ[b].setAttribute("transform", fZ[b + 2] || ""),
              (fZ[b + 3].uncache = 1));
        },
        f_ = function () {
          (d$.cache++,
            d$.forEach(function (a) {
              return fg(a) && (a.rec = a());
            }));
        },
        f0 = function (a, b) {
          var c;
          for (eB = 0; eB < fP.length; eB++)
            (c = fP[eB]) && (!b || c._ctx === b) && (a ? c.kill(1) : c.revert(!0, !0));
          ((eR = !0), b && f$(b), b || fY("revert"));
        },
        f1 = function (a, b) {
          (d$.cache++,
            (b || !eV) &&
              d$.forEach(function (a) {
                return fg(a) && a.cacheID++ && (a.rec = 0);
              }),
            ff(a) &&
              ((eO = a), eo.history.scrollRestoration !== a && (eo.history.scrollRestoration = a)));
        },
        f2 = 0,
        f3 = function () {
          if (eW !== f2) {
            var a = (eW = f2);
            requestAnimationFrame(function () {
              return a === f2 && f6(!0);
            });
          }
        },
        f4 = function () {
          (er.appendChild(eP),
            (eQ = (!eI && eP.offsetHeight) || eo.innerHeight),
            er.removeChild(eP));
        },
        f5 = function (a) {
          return eu(
            ".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end",
          ).forEach(function (b) {
            return (b.style.display = a ? "none" : "block");
          });
        },
        f6 = function (a, b) {
          if (((eq = ep.documentElement), (er = ep.body), (es = [eo, ep, eq, er]), e_ && !a && !eR))
            return void fG(gp, "scrollEnd", fX);
          (f4(), (eV = gp.isRefreshing = !0), eR || f_());
          var c = fY("refreshInit");
          (eF && gp.sort(),
            b || f0(),
            d$.forEach(function (a) {
              fg(a) && (a.smooth && (a.target.style.scrollBehavior = "auto"), a(0));
            }),
            fP.slice(0).forEach(function (a) {
              return a.refresh();
            }),
            (eR = !1),
            fP.forEach(function (a) {
              if (a._subPinOffset && a.pin) {
                var b = a.vars.horizontal ? "offsetWidth" : "offsetHeight",
                  c = a.pin[b];
                (a.revert(!0, 1), a.adjustPinSpacing(a.pin[b] - c), a.refresh());
              }
            }),
            (eS = 1),
            f5(!0),
            fP.forEach(function (a) {
              var b = fd(a.scroller, a._dir),
                c = "max" === a.vars.end || (a._endClamp && a.end > b),
                d = a._startClamp && a.start >= b;
              (c || d) &&
                a.setPositions(
                  d ? b - 1 : a.start,
                  c ? Math.max(d ? b : a.start + 1, b) : a.end,
                  !0,
                );
            }),
            f5(!1),
            (eS = 0),
            c.forEach(function (a) {
              return a && a.render && a.render(-1);
            }),
            d$.forEach(function (a) {
              fg(a) &&
                (a.smooth &&
                  requestAnimationFrame(function () {
                    return (a.target.style.scrollBehavior = "smooth");
                  }),
                a.rec && a(a.rec));
            }),
            f1(eO, 1),
            et.pause(),
            f2++,
            (eV = 2),
            f9(2),
            fP.forEach(function (a) {
              return fg(a.vars.onRefresh) && a.vars.onRefresh(a);
            }),
            (eV = gp.isRefreshing = !1),
            fY("refresh"));
        },
        f7 = 0,
        f8 = 1,
        f9 = function (a) {
          if (2 === a || (!eV && !eR)) {
            ((gp.isUpdating = !0), eX && eX.update(0));
            var b = fP.length,
              c = eZ(),
              d = c - e$ >= 50,
              e = b && fP[0].scroll();
            if (
              ((f8 = f7 > e ? -1 : 1),
              eV || (f7 = e),
              d && (e_ && !ez && c - e_ > 200 && ((e_ = 0), fY("scrollEnd")), (ew = e$), (e$ = c)),
              f8 < 0)
            ) {
              for (eB = b; eB-- > 0;) fP[eB] && fP[eB].update(0, d);
              f8 = 1;
            } else for (eB = 0; eB < b; eB++) fP[eB] && fP[eB].update(0, d);
            gp.isUpdating = !1;
          }
          eU = 0;
        },
        ga = [
          fm,
          "top",
          fo,
          fn,
          fv + ft,
          fv + fr,
          fv + "Top",
          fv + fs,
          "display",
          "flexShrink",
          "float",
          "zIndex",
          "gridColumnStart",
          "gridColumnEnd",
          "gridRowStart",
          "gridRowEnd",
          "gridArea",
          "justifySelf",
          "alignSelf",
          "placeSelf",
          "order",
        ],
        gb = ga.concat([
          fp,
          fq,
          "boxSizing",
          "max" + fw,
          "max" + fx,
          "position",
          fv,
          fu,
          fu + "Top",
          fu + fr,
          fu + ft,
          fu + fs,
        ]),
        gc = function (a, b, c) {
          gf(c);
          var d = a._gsap;
          if (d.spacerIsNative) gf(d.spacerState);
          else if (a._gsap.swappedIn) {
            var e = b.parentNode;
            e && (e.insertBefore(a, b), e.removeChild(b));
          }
          a._gsap.swappedIn = !1;
        },
        gd = function (a, b, c, d) {
          if (!a._gsap.swappedIn) {
            for (var e, f = ga.length, g = b.style, h = a.style; f--;) g[(e = ga[f])] = c[e];
            ((g.position = "absolute" === c.position ? "absolute" : "relative"),
              "inline" === c.display && (g.display = "inline-block"),
              (h[fo] = h[fn] = "auto"),
              (g.flexBasis = c.flexBasis || "auto"),
              (g.overflow = "visible"),
              (g.boxSizing = "border-box"),
              (g[fp] = fC(a, eb) + "px"),
              (g[fq] = fC(a, ec) + "px"),
              (g[fu] = h[fv] = h.top = h[fm] = "0"),
              gf(d),
              (h[fp] = h["max" + fw] = c[fp]),
              (h[fq] = h["max" + fx] = c[fq]),
              (h[fu] = c[fu]),
              a.parentNode !== b && (a.parentNode.insertBefore(b, a), b.appendChild(a)),
              (a._gsap.swappedIn = !0));
          }
        },
        ge = /([A-Z])/g,
        gf = function (a) {
          if (a) {
            var b,
              c,
              d = a.t.style,
              e = a.length,
              f = 0;
            for ((a.t._gsap || em.core.getCache(a.t)).uncache = 1; f < e; f += 2)
              ((c = a[f + 1]),
                (b = a[f]),
                c ? (d[b] = c) : d[b] && d.removeProperty(b.replace(ge, "-$1").toLowerCase()));
          }
        },
        gg = function (a) {
          for (var b = gb.length, c = a.style, d = [], e = 0; e < b; e++) d.push(gb[e], c[gb[e]]);
          return ((d.t = a), d);
        },
        gh = function (a, b, c) {
          for (var d, e = [], f = a.length, g = 8 * !!c; g < f; g += 2)
            ((d = a[g]), e.push(d, d in b ? b[d] : a[g + 1]));
          return ((e.t = a.t), e);
        },
        gi = { left: 0, top: 0 },
        gj = function (a, b, c, d, e, f, g, h, i, j, k, l, m, n) {
          (fg(a) && (a = a(h)),
            ff(a) &&
              "max" === a.substr(0, 3) &&
              (a = l + ("=" === a.charAt(4) ? fM("0" + a.substr(3), c) : 0)));
          var o,
            p,
            q,
            r = m ? m.time() : 0;
          if ((m && m.seek(0), isNaN(a) || (a *= 1), fh(a)))
            (m && (a = em.utils.mapRange(m.scrollTrigger.start, m.scrollTrigger.end, 0, l, a)),
              g && fO(g, c, d, !0));
          else {
            fg(b) && (b = b(h));
            var s,
              t,
              u,
              v,
              w = (a || "0").split(" ");
            ((s = fB((q = ed(b, h) || er)) || {}).left ||
              s.top ||
              "none" !== fy(q).display ||
              ((v = q.style.display),
              (q.style.display = "block"),
              (s = fB(q)),
              v ? (q.style.display = v) : q.style.removeProperty("display")),
              (t = fM(w[0], s[d.d])),
              (u = fM(w[1] || "0", c)),
              (a = s[d.p] - i[d.p] - j + t + e - u),
              g && fO(g, u, d, c - u < 20 || (g._isStart && u > 20)),
              (c -= c - u));
          }
          if ((n && ((h[n] = a || -0.001), a < 0 && (a = 0)), f)) {
            var x = a + c,
              y = f._isStart;
            ((o = "scroll" + d.d2),
              fO(
                f,
                x,
                d,
                (y && x > 20) || (!y && (k ? Math.max(er[o], eq[o]) : f.parentNode[o]) <= x + 1),
              ),
              k && ((i = fB(g)), k && (f.style[d.op.p] = i[d.op.p] - d.op.m - f._offset + "px")));
          }
          return (
            m &&
              q &&
              ((o = fB(q)),
              m.seek(l),
              (p = fB(q)),
              (m._caScrollDist = o[d.p] - p[d.p]),
              (a = (a / m._caScrollDist) * l)),
            m && m.seek(r),
            m ? a : Math.round(a)
          );
        },
        gk = /(webkit|moz|length|cssText|inset)/i,
        gl = function (a, b, c, d) {
          if (a.parentNode !== b) {
            var e,
              f,
              g = a.style;
            if (b === er) {
              for (e in ((a._stOrig = g.cssText), (f = fy(a))))
                +e || gk.test(e) || !f[e] || "string" != typeof g[e] || "0" === e || (g[e] = f[e]);
              ((g.top = c), (g.left = d));
            } else g.cssText = a._stOrig;
            ((em.core.getCache(a).uncache = 1), b.appendChild(a));
          }
        },
        gm = function (a, b, c) {
          var d = b,
            e = d;
          return function (b) {
            var f = Math.round(a());
            return (
              f !== d &&
                f !== e &&
                Math.abs(f - d) > 3 &&
                Math.abs(f - e) > 3 &&
                ((b = f), c && c()),
              (e = d),
              (d = Math.round(b))
            );
          };
        },
        gn = function (a, b, c) {
          var d = {};
          ((d[b.p] = "+=" + c), em.set(a, d));
        },
        go = function (a, b) {
          var c = ef(a, b),
            d = "_scroll" + b.p2,
            e = function b(e, f, g, h, i) {
              var j = b.tween,
                k = f.onComplete,
                l = {};
              g = g || c();
              var m = gm(c, g, function () {
                (j.kill(), (b.tween = 0));
              });
              return (
                (i = (h && i) || 0),
                (h = h || e - g),
                j && j.kill(),
                (f[d] = e),
                (f.inherit = !1),
                (f.modifiers = l),
                (l[d] = function () {
                  return m(g + h * j.ratio + i * j.ratio * j.ratio);
                }),
                (f.onUpdate = function () {
                  (d$.cache++, b.tween && f9());
                }),
                (f.onComplete = function () {
                  ((b.tween = 0), k && k.call(j));
                }),
                (j = b.tween = em.to(a, f))
              );
            };
          return (
            (a[d] = c),
            (c.wheelHandler = function () {
              return e.tween && e.tween.kill() && (e.tween = 0);
            }),
            fG(a, "wheel", c.wheelHandler),
            gp.isTouch && fG(a, "touchmove", c.wheelHandler),
            e
          );
        },
        gp = (function () {
          function a(b, c) {
            (en || a.register(em) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
              eN(this),
              this.init(b, c));
          }
          return (
            (a.prototype.init = function (b, c) {
              if (((this.progress = this.start = 0), this.vars && this.kill(!0, !0), !e0)) {
                this.update = this.refresh = this.kill = e5;
                return;
              }
              var d,
                e,
                f,
                g,
                h,
                i,
                j,
                k,
                l,
                m,
                n,
                o,
                p,
                q,
                r,
                s,
                t,
                u,
                v,
                w,
                x,
                y,
                z,
                A,
                B,
                C,
                D,
                E,
                F,
                G,
                H,
                I,
                J,
                K,
                L,
                M,
                N,
                O,
                P,
                Q,
                R,
                S = (b = fA(ff(b) || fh(b) || b.nodeType ? { trigger: b } : b, fK)),
                T = S.onUpdate,
                U = S.toggleClass,
                V = S.id,
                W = S.onToggle,
                X = S.onRefresh,
                Y = S.scrub,
                Z = S.trigger,
                $ = S.pin,
                _ = S.pinSpacing,
                aa = S.invalidateOnRefresh,
                ab = S.anticipatePin,
                ac = S.onScrubComplete,
                ad = S.onSnapComplete,
                ae = S.once,
                af = S.snap,
                ag = S.pinReparent,
                ah = S.pinSpacer,
                ai = S.containerAnimation,
                aj = S.fastScrollEnd,
                ak = S.preventOverlaps,
                al = b.horizontal || (b.containerAnimation && !1 !== b.horizontal) ? eb : ec,
                am = !Y && 0 !== Y,
                an = ed(b.scroller || eo),
                ao = em.core.getCache(an),
                ap = e9(an),
                aq =
                  ("pinType" in b ? b.pinType : d3(an, "pinType") || (ap && "fixed")) === "fixed",
                ar = [b.onEnter, b.onLeave, b.onEnterBack, b.onLeaveBack],
                as = am && b.toggleActions.split(" "),
                at = "markers" in b ? b.markers : fK.markers,
                au = ap ? 0 : parseFloat(fy(an)["border" + al.p2 + fw]) || 0,
                av = this,
                aw =
                  b.onRefreshInit &&
                  function () {
                    return b.onRefreshInit(av);
                  },
                ax = fc(an, ap, al),
                ay =
                  !ap || ~d_.indexOf(an)
                    ? fb(an)
                    : function () {
                        return gi;
                      },
                az = 0,
                aA = 0,
                aB = 0,
                aC = ef(an, al);
              if (
                ((av._startClamp = av._endClamp = !1),
                (av._dir = al),
                (ab *= 45),
                (av.scroller = an),
                (av.scroll = ai ? ai.time.bind(ai) : aC),
                (i = aC()),
                eR && null == aC.rec && (aC.rec = i),
                (av.vars = b),
                (c = c || b.animation),
                "refreshPriority" in b && ((eF = 1), -9999 === b.refreshPriority && (eX = av)),
                (ao.tweenScroll = ao.tweenScroll || { top: go(an, ec), left: go(an, eb) }),
                (av.tweenTo = f = ao.tweenScroll[al.p]),
                (av.scrubDuration = function (a) {
                  (L = fh(a) && a)
                    ? K
                      ? K.duration(a)
                      : (K = em.to(c, {
                          ease: "expo",
                          totalProgress: "+=0",
                          inherit: !1,
                          duration: L,
                          paused: !0,
                          onComplete: function () {
                            return ac && ac(av);
                          },
                        }))
                    : (K && K.progress(1).kill(), (K = 0));
                }),
                c &&
                  ((c.vars.lazy = !1),
                  (c._initted && !av.isReverted) ||
                    (!1 !== c.vars.immediateRender &&
                      !1 !== b.immediateRender &&
                      c.duration() &&
                      c.render(0, !0, !0)),
                  (av.animation = c.pause()),
                  (c.scrollTrigger = av),
                  av.scrubDuration(Y),
                  (I = 0),
                  V || (V = c.vars.id)),
                af &&
                  ((!fi(af) || af.push) && (af = { snapTo: af }),
                  "scrollBehavior" in er.style &&
                    em.set(ap ? [er, eq] : an, { scrollBehavior: "auto" }),
                  d$.forEach(function (a) {
                    return (
                      fg(a) && a.target === (ap ? ep.scrollingElement || eq : an) && (a.smooth = !1)
                    );
                  }),
                  (h = fg(af.snapTo)
                    ? af.snapTo
                    : "labels" === af.snapTo
                      ? ((d = c),
                        function (a) {
                          return em.utils.snap(fD(d), a);
                        })
                      : "labelsDirectional" === af.snapTo
                        ? ((e = c),
                          function (a, b) {
                            return fE(fD(e))(a, b.direction);
                          })
                        : !1 !== af.directional
                          ? function (a, b) {
                              return fE(af.snapTo)(a, eZ() - aA < 500 ? 0 : b.direction);
                            }
                          : em.utils.snap(af.snapTo)),
                  (M = fi((M = af.duration || { min: 0.1, max: 2 })) ? ev(M.min, M.max) : ev(M, M)),
                  (N = em
                    .delayedCall(af.delay || L / 2 || 0.1, function () {
                      var a = aC(),
                        b = eZ() - aA < 500,
                        d = f.tween;
                      if ((b || 10 > Math.abs(av.getVelocity())) && !d && !ez && az !== a) {
                        var e,
                          g,
                          i = (a - k) / s,
                          j = c && !am ? c.totalProgress() : i,
                          m = b ? 0 : ((j - J) / (eZ() - ew)) * 1e3 || 0,
                          n = em.utils.clamp(-i, 1 - i, (fl(m / 2) * m) / 0.185),
                          o = i + (!1 === af.inertia ? 0 : n),
                          p = af,
                          q = p.onStart,
                          r = p.onInterrupt,
                          t = p.onComplete;
                        if (
                          (fh((e = h(o, av))) || (e = o),
                          (g = Math.max(0, Math.round(k + e * s))),
                          a <= l && a >= k && g !== a)
                        ) {
                          if (d && !d._initted && d.data <= fl(g - a)) return;
                          (!1 === af.inertia && (n = e - i),
                            f(
                              g,
                              {
                                duration: M(
                                  fl((0.185 * Math.max(fl(o - j), fl(e - j))) / m / 0.05 || 0),
                                ),
                                ease: af.ease || "power3",
                                data: fl(g - a),
                                onInterrupt: function () {
                                  return N.restart(!0) && r && fk(av, r);
                                },
                                onComplete: function () {
                                  (av.update(),
                                    (az = aC()),
                                    c &&
                                      !am &&
                                      (K
                                        ? K.resetTo("totalProgress", e, c._tTime / c._tDur)
                                        : c.progress(e)),
                                    (I = J = c && !am ? c.totalProgress() : av.progress),
                                    ad && ad(av),
                                    t && fk(av, t));
                                },
                              },
                              a,
                              n * s,
                              g - a - n * s,
                            ),
                            q && fk(av, q, f.tween));
                        }
                      } else av.isActive && az !== a && N.restart(!0);
                    })
                    .pause())),
                V && (fQ[V] = av),
                (R = (Z = av.trigger = ed(Z || (!0 !== $ && $))) && Z._gsap && Z._gsap.stRevert) &&
                  (R = R(av)),
                ($ = !0 === $ ? Z : ed($)),
                ff(U) && (U = { targets: Z, className: U }),
                $ &&
                  (!1 === _ ||
                    _ === fv ||
                    (_ =
                      (!!_ ||
                        !$.parentNode ||
                        !$.parentNode.style ||
                        "flex" !== fy($.parentNode).display) &&
                      fu),
                  (av.pin = $),
                  (g = em.core.getCache($)).spacer
                    ? (t = g.pinState)
                    : (ah &&
                        ((ah = ed(ah)) && !ah.nodeType && (ah = ah.current || ah.nativeElement),
                        (g.spacerIsNative = !!ah),
                        ah && (g.spacerState = gg(ah))),
                      (g.spacer = w = ah || ep.createElement("div")),
                      w.classList.add("pin-spacer"),
                      V && w.classList.add("pin-spacer-" + V),
                      (g.pinState = t = gg($))),
                  !1 !== b.force3D && em.set($, { force3D: !0 }),
                  (av.spacer = w = g.spacer),
                  (C = (H = fy($))[_ + al.os2]),
                  (y = em.getProperty($)),
                  (z = em.quickSetter($, al.a, "px")),
                  gd($, w, H),
                  (v = gg($))),
                at)
              ) {
                ((q = fi(at) ? fA(at, fJ) : fJ),
                  (o = fN("scroller-start", V, an, al, q, 0)),
                  (p = fN("scroller-end", V, an, al, q, 0, o)),
                  (x = o["offset" + al.op.d2]));
                var aD = ed(d3(an, "content") || an);
                ((m = this.markerStart = fN("start", V, aD, al, q, x, 0, ai)),
                  (n = this.markerEnd = fN("end", V, aD, al, q, x, 0, ai)),
                  ai && (Q = em.quickSetter([m, n], al.a, "px")),
                  aq ||
                    (d_.length && !0 === d3(an, "fixedMarkers")) ||
                    (fz(ap ? er : an),
                    em.set([o, p], { force3D: !0 }),
                    (E = em.quickSetter(o, al.a, "px")),
                    (G = em.quickSetter(p, al.a, "px"))));
              }
              if (ai) {
                var aE = ai.vars.onUpdate,
                  aF = ai.vars.onUpdateParams;
                ai.eventCallback("onUpdate", function () {
                  (av.update(0, 0, 1), aE && aE.apply(ai, aF || []));
                });
              }
              if (
                ((av.previous = function () {
                  return fP[fP.indexOf(av) - 1];
                }),
                (av.next = function () {
                  return fP[fP.indexOf(av) + 1];
                }),
                (av.revert = function (a, b) {
                  if (!b) return av.kill(!0);
                  var d = !1 !== a || !av.enabled,
                    e = ey;
                  d !== av.isReverted &&
                    (d &&
                      ((O = Math.max(aC(), av.scroll.rec || 0)),
                      (aB = av.progress),
                      (P = c && c.progress())),
                    m &&
                      [m, n, o, p].forEach(function (a) {
                        return (a.style.display = d ? "none" : "block");
                      }),
                    d && ((ey = av), av.update(d)),
                    !$ || (ag && av.isActive) || (d ? gc($, w, t) : gd($, w, fy($), D)),
                    d || av.update(d),
                    (ey = e),
                    (av.isReverted = d));
                }),
                (av.refresh = function (d, e, g, h) {
                  if ((!ey && av.enabled) || e) {
                    if ($ && d && e_) return void fG(a, "scrollEnd", fX);
                    (!eV && aw && aw(av),
                      (ey = av),
                      f.tween && !g && (f.tween.kill(), (f.tween = 0)),
                      K && K.pause(),
                      aa &&
                        c &&
                        (c.revert({ kill: !1 }).invalidate(),
                        c.getChildren
                          ? c.getChildren(!0, !0, !1).forEach(function (a) {
                              return a.vars.immediateRender && a.render(0, !0, !0);
                            })
                          : c.vars.immediateRender && c.render(0, !0, !0)),
                      av.isReverted || av.revert(!0, !0),
                      (av._subPinOffset = !1));
                    var q,
                      x,
                      z,
                      C,
                      E,
                      G,
                      H,
                      I,
                      J,
                      L,
                      M,
                      Q,
                      R,
                      S = ax(),
                      T = ay(),
                      U = ai ? ai.duration() : fd(an, al),
                      V = s <= 0.01 || !s,
                      W = 0,
                      Y = h || 0,
                      ab = fi(g) ? g.end : b.end,
                      ac = b.endTrigger || Z,
                      ad = fi(g)
                        ? g.start
                        : b.start || (0 !== b.start && Z ? ($ ? "0 0" : "0 100%") : 0),
                      ae = (av.pinnedContainer = b.pinnedContainer && ed(b.pinnedContainer, av)),
                      af = (Z && Math.max(0, fP.indexOf(av))) || 0,
                      ah = af;
                    for (
                      at && fi(g) && ((Q = em.getProperty(o, al.p)), (R = em.getProperty(p, al.p)));
                      ah-- > 0;
                    )
                      ((G = fP[ah]).end || G.refresh(0, 1) || (ey = av),
                        (H = G.pin) &&
                          (H === Z || H === $ || H === ae) &&
                          !G.isReverted &&
                          (L || (L = []), L.unshift(G), G.revert(!0, !0)),
                        G !== fP[ah] && (af--, ah--));
                    for (
                      fg(ad) && (ad = ad(av)),
                        k =
                          gj(
                            (ad = e1(ad, "start", av)),
                            Z,
                            S,
                            al,
                            aC(),
                            m,
                            o,
                            av,
                            T,
                            au,
                            aq,
                            U,
                            ai,
                            av._startClamp && "_startClamp",
                          ) || ($ ? -0.001 : 0),
                        fg(ab) && (ab = ab(av)),
                        ff(ab) &&
                          !ab.indexOf("+=") &&
                          (~ab.indexOf(" ")
                            ? (ab = (ff(ad) ? ad.split(" ")[0] : "") + ab)
                            : ((W = fM(ab.substr(2), S)),
                              (ab = ff(ad)
                                ? ad
                                : (ai
                                    ? em.utils.mapRange(
                                        0,
                                        ai.duration(),
                                        ai.scrollTrigger.start,
                                        ai.scrollTrigger.end,
                                        k,
                                      )
                                    : k) + W),
                              (ac = Z))),
                        ab = e1(ab, "end", av),
                        l =
                          Math.max(
                            k,
                            gj(
                              ab || (ac ? "100% 0" : U),
                              ac,
                              S,
                              al,
                              aC() + W,
                              n,
                              p,
                              av,
                              T,
                              au,
                              aq,
                              U,
                              ai,
                              av._endClamp && "_endClamp",
                            ),
                          ) || -0.001,
                        W = 0,
                        ah = af;
                      ah--;
                    )
                      (H = (G = fP[ah] || {}).pin) &&
                        G.start - G._pinPush <= k &&
                        !ai &&
                        G.end > 0 &&
                        ((q = G.end - (av._startClamp ? Math.max(0, G.start) : G.start)),
                        ((H === Z && G.start - G._pinPush < k) || H === ae) &&
                          isNaN(ad) &&
                          (W += q * (1 - G.progress)),
                        H === $ && (Y += q));
                    if (
                      ((k += W),
                      (l += W),
                      av._startClamp && (av._startClamp += W),
                      av._endClamp &&
                        !eV &&
                        ((av._endClamp = l || -0.001), (l = Math.min(l, fd(an, al)))),
                      (s = l - k || ((k -= 0.01) && 0.001)),
                      V && (aB = em.utils.clamp(0, 1, em.utils.normalize(k, l, O))),
                      (av._pinPush = Y),
                      m &&
                        W &&
                        (((q = {})[al.a] = "+=" + W),
                        ae && (q[al.p] = "-=" + aC()),
                        em.set([m, n], q)),
                      $ && !(eS && av.end >= fd(an, al)))
                    )
                      ((q = fy($)),
                        (C = al === ec),
                        (z = aC()),
                        (A = parseFloat(y(al.a)) + Y),
                        !U &&
                          l > 1 &&
                          ((M = {
                            style: (M = (ap ? ep.scrollingElement || eq : an).style),
                            value: M["overflow" + al.a.toUpperCase()],
                          }),
                          ap &&
                            "scroll" !== fy(er)["overflow" + al.a.toUpperCase()] &&
                            (M.style["overflow" + al.a.toUpperCase()] = "scroll")),
                        gd($, w, q),
                        (v = gg($)),
                        (x = fB($, !0)),
                        (I = aq && ef(an, C ? eb : ec)()),
                        _
                          ? (((D = [_ + al.os2, s + Y + "px"]).t = w),
                            (ah = _ === fu ? fC($, al) + s + Y : 0) &&
                              (D.push(al.d, ah + "px"),
                              "auto" !== w.style.flexBasis && (w.style.flexBasis = ah + "px")),
                            gf(D),
                            ae &&
                              fP.forEach(function (a) {
                                a.pin === ae && !1 !== a.vars.pinSpacing && (a._subPinOffset = !0);
                              }),
                            aq && aC(O))
                          : (ah = fC($, al)) &&
                            "auto" !== w.style.flexBasis &&
                            (w.style.flexBasis = ah + "px"),
                        aq &&
                          (((E = {
                            top: x.top + (C ? z - k : I) + "px",
                            left: x.left + (C ? I : z - k) + "px",
                            boxSizing: "border-box",
                            position: "fixed",
                          })[fp] = E["max" + fw] =
                            Math.ceil(x.width) + "px"),
                          (E[fq] = E["max" + fx] = Math.ceil(x.height) + "px"),
                          (E[fv] = E[fv + "Top"] = E[fv + fr] = E[fv + ft] = E[fv + fs] = "0"),
                          (E[fu] = q[fu]),
                          (E[fu + "Top"] = q[fu + "Top"]),
                          (E[fu + fr] = q[fu + fr]),
                          (E[fu + ft] = q[fu + ft]),
                          (E[fu + fs] = q[fu + fs]),
                          (u = gh(t, E, ag)),
                          eV && aC(0)),
                        c
                          ? ((J = c._initted),
                            eG(1),
                            c.render(c.duration(), !0, !0),
                            (B = y(al.a) - A + s + Y),
                            (F = Math.abs(s - B) > 1),
                            aq && F && u.splice(u.length - 2, 2),
                            c.render(0, !0, !0),
                            J || c.invalidate(!0),
                            c.parent || c.totalTime(c.totalTime()),
                            eG(0))
                          : (B = s),
                        M &&
                          (M.value
                            ? (M.style["overflow" + al.a.toUpperCase()] = M.value)
                            : M.style.removeProperty("overflow-" + al.a)));
                    else if (Z && aC() && !ai)
                      for (x = Z.parentNode; x && x !== er;)
                        (x._pinOffset && ((k -= x._pinOffset), (l -= x._pinOffset)),
                          (x = x.parentNode));
                    (L &&
                      L.forEach(function (a) {
                        return a.revert(!1, !0);
                      }),
                      (av.start = k),
                      (av.end = l),
                      (i = j = eV ? O : aC()),
                      ai || eV || eR || (i < O && aC(O), (av.scroll.rec = 0)),
                      av.revert(!1, !0),
                      (aA = eZ()),
                      N && ((az = -1), N.restart(!0)),
                      (ey = 0),
                      c &&
                        am &&
                        (c._initted || P) &&
                        c.progress() !== P &&
                        c.progress(P || 0, !0).render(c.time(), !0, !0),
                      (V || aB !== av.progress || ai || aa || (c && !c._initted)) &&
                        (c &&
                          !am &&
                          (c._initted || aB || !1 !== c.vars.immediateRender) &&
                          c.totalProgress(
                            ai && k < -0.001 && !aB ? em.utils.normalize(k, l, 0) : aB,
                            !0,
                          ),
                        (av.progress = V || (i - k) / s === aB ? 0 : aB)),
                      $ && _ && (w._pinOffset = Math.round(av.progress * B)),
                      K && K.invalidate(),
                      isNaN(Q) ||
                        ((Q -= em.getProperty(o, al.p)),
                        (R -= em.getProperty(p, al.p)),
                        gn(o, al, Q),
                        gn(m, al, Q - (h || 0)),
                        gn(p, al, R),
                        gn(n, al, R - (h || 0))),
                      V && !eV && av.update(),
                      !X || eV || r || ((r = !0), X(av), (r = !1)));
                  }
                }),
                (av.getVelocity = function () {
                  return ((aC() - j) / (eZ() - ew)) * 1e3 || 0;
                }),
                (av.endAnimation = function () {
                  (fj(av.callbackAnimation),
                    c &&
                      (K
                        ? K.progress(1)
                        : c.paused()
                          ? am || fj(c, av.direction < 0, 1)
                          : fj(c, c.reversed())));
                }),
                (av.labelToScroll = function (a) {
                  return (
                    (c &&
                      c.labels &&
                      (k || av.refresh() || k) + (c.labels[a] / c.duration()) * s) ||
                    0
                  );
                }),
                (av.getTrailing = function (a) {
                  var b = fP.indexOf(av),
                    c = av.direction > 0 ? fP.slice(0, b).reverse() : fP.slice(b + 1);
                  return (
                    ff(a)
                      ? c.filter(function (b) {
                          return b.vars.preventOverlaps === a;
                        })
                      : c
                  ).filter(function (a) {
                    return av.direction > 0 ? a.end <= k : a.start >= l;
                  });
                }),
                (av.update = function (a, b, d) {
                  if (!ai || d || a) {
                    var e,
                      g,
                      h,
                      m,
                      n,
                      p,
                      q,
                      r = !0 === eV ? O : av.scroll(),
                      t = a ? 0 : (r - k) / s,
                      x = t < 0 ? 0 : t > 1 ? 1 : t || 0,
                      y = av.progress;
                    if (
                      (b &&
                        ((j = i),
                        (i = ai ? aC() : r),
                        af && ((J = I), (I = c && !am ? c.totalProgress() : x))),
                      ab &&
                        $ &&
                        !ey &&
                        !eY &&
                        e_ &&
                        (!x && k < r + ((r - j) / (eZ() - ew)) * ab
                          ? (x = 1e-4)
                          : 1 === x && l > r + ((r - j) / (eZ() - ew)) * ab && (x = 0.9999)),
                      x !== y && av.enabled)
                    ) {
                      if (
                        ((m =
                          (n = (e = av.isActive = !!x && x < 1) != (!!y && y < 1)) || !!x != !!y),
                        (av.direction = x > y ? 1 : -1),
                        (av.progress = x),
                        m &&
                          !ey &&
                          ((g = x && !y ? 0 : 1 === x ? 1 : 1 === y ? 2 : 3),
                          am &&
                            ((h = (!n && "none" !== as[g + 1] && as[g + 1]) || as[g]),
                            (q = c && ("complete" === h || "reset" === h || h in c)))),
                        ak &&
                          (n || q) &&
                          (q || Y || !c) &&
                          (fg(ak)
                            ? ak(av)
                            : av.getTrailing(ak).forEach(function (a) {
                                return a.endAnimation();
                              })),
                        !am &&
                          (!K || ey || eY
                            ? c && c.totalProgress(x, !!(ey && (aA || a)))
                            : (K._dp._time - K._start !== K._time &&
                                K.render(K._dp._time - K._start),
                              K.resetTo
                                ? K.resetTo("totalProgress", x, c._tTime / c._tDur)
                                : ((K.vars.totalProgress = x), K.invalidate().restart()))),
                        $)
                      )
                        if ((a && _ && (w.style[_ + al.os2] = C), aq)) {
                          if (m) {
                            if (((p = !a && x > y && l + 1 > r && r + 1 >= fd(an, al)), ag))
                              if (!a && (e || p)) {
                                var D = fB($, !0),
                                  H = r - k;
                                gl(
                                  $,
                                  er,
                                  D.top + (al === ec ? H : 0) + "px",
                                  D.left + (al === ec ? 0 : H) + "px",
                                );
                              } else gl($, w);
                            (gf(e || p ? u : v),
                              (F && x < 1 && e) || z(A + (1 !== x || p ? 0 : B)));
                          }
                        } else z(e6(A + B * x));
                      (!af || f.tween || ey || eY || N.restart(!0),
                        U &&
                          (n || (ae && x && (x < 1 || !eT))) &&
                          eu(U.targets).forEach(function (a) {
                            return a.classList[e || ae ? "add" : "remove"](U.className);
                          }),
                        !T || am || a || T(av),
                        m && !ey
                          ? (am &&
                              (q &&
                                ("complete" === h
                                  ? c.pause().totalProgress(1)
                                  : "reset" === h
                                    ? c.restart(!0).pause()
                                    : "restart" === h
                                      ? c.restart(!0)
                                      : c[h]()),
                              T && T(av)),
                            (n || !eT) &&
                              (W && n && fk(av, W),
                              ar[g] && fk(av, ar[g]),
                              ae && (1 === x ? av.kill(!1, 1) : (ar[g] = 0)),
                              !n && ar[(g = 1 === x ? 1 : 3)] && fk(av, ar[g])),
                            aj &&
                              !e &&
                              Math.abs(av.getVelocity()) > (fh(aj) ? aj : 2500) &&
                              (fj(av.callbackAnimation),
                              K ? K.progress(1) : fj(c, "reverse" === h ? 1 : !x, 1)))
                          : am && T && !ey && T(av));
                    }
                    if (G) {
                      var L = ai ? (r / ai.duration()) * (ai._caScrollDist || 0) : r;
                      (E(L + +!!o._isFlipped), G(L));
                    }
                    Q && Q((-r / ai.duration()) * (ai._caScrollDist || 0));
                  }
                }),
                (av.enable = function (b, c) {
                  av.enabled ||
                    ((av.enabled = !0),
                    fG(an, "resize", fU),
                    ap || fG(an, "scroll", fS),
                    aw && fG(a, "refreshInit", aw),
                    !1 !== b && ((av.progress = aB = 0), (i = j = az = aC())),
                    !1 !== c && av.refresh());
                }),
                (av.getTween = function (a) {
                  return a && f ? f.tween : K;
                }),
                (av.setPositions = function (a, b, c, d) {
                  if (ai) {
                    var e = ai.scrollTrigger,
                      f = ai.duration(),
                      g = e.end - e.start;
                    ((a = e.start + (g * a) / f), (b = e.start + (g * b) / f));
                  }
                  (av.refresh(
                    !1,
                    !1,
                    { start: e2(a, c && !!av._startClamp), end: e2(b, c && !!av._endClamp) },
                    d,
                  ),
                    av.update());
                }),
                (av.adjustPinSpacing = function (a) {
                  if (D && a) {
                    var b = D.indexOf(al.d) + 1;
                    ((D[b] = parseFloat(D[b]) + a + "px"),
                      (D[1] = parseFloat(D[1]) + a + "px"),
                      gf(D));
                  }
                }),
                (av.disable = function (b, c) {
                  if (
                    (!1 !== b && av.revert(!0, !0),
                    av.enabled &&
                      ((av.enabled = av.isActive = !1),
                      c || (K && K.pause()),
                      (O = 0),
                      g && (g.uncache = 1),
                      aw && fH(a, "refreshInit", aw),
                      N && (N.pause(), f.tween && f.tween.kill() && (f.tween = 0)),
                      !ap))
                  ) {
                    for (var d = fP.length; d--;) if (fP[d].scroller === an && fP[d] !== av) return;
                    (fH(an, "resize", fU), ap || fH(an, "scroll", fS));
                  }
                }),
                (av.kill = function (a, d) {
                  (av.disable(a, d), K && !d && K.kill(), V && delete fQ[V]);
                  var e = fP.indexOf(av);
                  (e >= 0 && fP.splice(e, 1),
                    e === eB && f8 > 0 && eB--,
                    (e = 0),
                    fP.forEach(function (a) {
                      return a.scroller === av.scroller && (e = 1);
                    }),
                    e || eV || eR || (av.scroll.rec = 0),
                    c && ((c.scrollTrigger = null), a && c.revert({ kill: !1 }), d || c.kill()),
                    m &&
                      [m, n, o, p].forEach(function (a) {
                        return a.parentNode && a.parentNode.removeChild(a);
                      }),
                    eX === av && (eX = 0),
                    $ &&
                      (g && (g.uncache = 1),
                      (e = 0),
                      fP.forEach(function (a) {
                        return a.pin === $ && e++;
                      }),
                      e || (g.spacer = 0)),
                    b.onKill && b.onKill(av));
                }),
                fP.push(av),
                av.enable(!1, !1),
                R && R(av),
                c && c.add && !s)
              ) {
                var aG = av.update;
                ((av.update = function () {
                  ((av.update = aG), d$.cache++, k || l || av.refresh());
                }),
                  em.delayedCall(0.01, av.update),
                  (s = 0.01),
                  (k = l = 0));
              } else av.refresh();
              $ && f3();
            }),
            (a.register = function (b) {
              return (
                en || ((em = b || e8()), e7() && window.document && a.enable(), (en = e0)),
                en
              );
            }),
            (a.defaults = function (a) {
              if (a) for (var b in a) fK[b] = a[b];
              return fK;
            }),
            (a.disable = function (a, b) {
              ((e0 = 0),
                fP.forEach(function (c) {
                  return c[b ? "kill" : "disable"](a);
                }),
                fH(eo, "wheel", fS),
                fH(ep, "scroll", fS),
                clearInterval(ex),
                fH(ep, "touchcancel", e5),
                fH(er, "touchstart", e5),
                fF(fH, ep, "pointerdown,touchstart,mousedown", e3),
                fF(fH, ep, "pointerup,touchend,mouseup", e4),
                et.kill(),
                fe(fH));
              for (var c = 0; c < d$.length; c += 3)
                (fI(fH, d$[c], d$[c + 1]), fI(fH, d$[c], d$[c + 2]));
            }),
            (a.enable = function () {
              if (((eo = window), (eq = (ep = document).documentElement), (er = ep.body), em))
                if (
                  ((eu = em.utils.toArray),
                  (ev = em.utils.clamp),
                  (eN = em.core.context || e5),
                  (eG = em.core.suppressOverwrites || e5),
                  (eO = eo.history.scrollRestoration || "auto"),
                  (f7 = eo.pageYOffset || 0),
                  em.core.globals("ScrollTrigger", a),
                  er)
                ) {
                  ((e0 = 1),
                    ((eP = document.createElement("div")).style.height = "100vh"),
                    (eP.style.position = "absolute"),
                    f4(),
                    (function a() {
                      return e0 && requestAnimationFrame(a);
                    })(),
                    el.register(em),
                    (a.isTouch = el.isTouch),
                    (eM = el.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
                    (eJ = 1 === el.isTouch),
                    fG(eo, "wheel", fS),
                    (es = [eo, ep, eq, er]),
                    em.matchMedia
                      ? ((a.matchMedia = function (a) {
                          var b,
                            c = em.matchMedia();
                          for (b in a) c.add(b, a[b]);
                          return c;
                        }),
                        em.addEventListener("matchMediaInit", function () {
                          (f_(), f0());
                        }),
                        em.addEventListener("matchMediaRevert", function () {
                          return f$();
                        }),
                        em.addEventListener("matchMedia", function () {
                          (f6(0, 1), fY("matchMedia"));
                        }),
                        em.matchMedia().add("(orientation: portrait)", function () {
                          return (fT(), fT);
                        }))
                      : console.warn("Requires GSAP 3.11.0 or later"),
                    fT(),
                    fG(ep, "scroll", fS));
                  var b,
                    c,
                    d = er.hasAttribute("style"),
                    e = er.style,
                    f = e.borderTopStyle,
                    g = em.core.Animation.prototype;
                  for (
                    g.revert ||
                      Object.defineProperty(g, "revert", {
                        value: function () {
                          return this.time(-0.01, !0);
                        },
                      }),
                      e.borderTopStyle = "solid",
                      ec.m = Math.round((b = fB(er)).top + ec.sc()) || 0,
                      eb.m = Math.round(b.left + eb.sc()) || 0,
                      f ? (e.borderTopStyle = f) : e.removeProperty("border-top-style"),
                      d || (er.setAttribute("style", ""), er.removeAttribute("style")),
                      ex = setInterval(fR, 250),
                      em.delayedCall(0.5, function () {
                        return (eY = 0);
                      }),
                      fG(ep, "touchcancel", e5),
                      fG(er, "touchstart", e5),
                      fF(fG, ep, "pointerdown,touchstart,mousedown", e3),
                      fF(fG, ep, "pointerup,touchend,mouseup", e4),
                      eA = em.utils.checkPrefix("transform"),
                      gb.push(eA),
                      en = eZ(),
                      et = em.delayedCall(0.2, f6).pause(),
                      eE = [
                        ep,
                        "visibilitychange",
                        function () {
                          var a = eo.innerWidth,
                            b = eo.innerHeight;
                          ep.hidden ? ((eC = a), (eD = b)) : (eC !== a || eD !== b) && fU();
                        },
                        ep,
                        "DOMContentLoaded",
                        f6,
                        eo,
                        "load",
                        f6,
                        eo,
                        "resize",
                        fU,
                      ],
                      fe(fG),
                      fP.forEach(function (a) {
                        return a.enable(0, 1);
                      }),
                      c = 0;
                    c < d$.length;
                    c += 3
                  )
                    (fI(fH, d$[c], d$[c + 1]), fI(fH, d$[c], d$[c + 2]));
                } else
                  ep &&
                    ep.addEventListener("DOMContentLoaded", function b() {
                      (a.enable(), ep.removeEventListener("DOMContentLoaded", b));
                    });
            }),
            (a.config = function (b) {
              "limitCallbacks" in b && (eT = !!b.limitCallbacks);
              var c = b.syncInterval;
              ((c && clearInterval(ex)) || ((ex = c) && setInterval(fR, c)),
                "ignoreMobileResize" in b && (eJ = 1 === a.isTouch && b.ignoreMobileResize),
                "autoRefreshEvents" in b &&
                  (fe(fH) || fe(fG, b.autoRefreshEvents || "none"),
                  (eH = -1 === (b.autoRefreshEvents + "").indexOf("resize"))));
            }),
            (a.scrollerProxy = function (a, b) {
              var c = ed(a),
                d = d$.indexOf(c),
                e = e9(c);
              (~d && d$.splice(d, e ? 6 : 2),
                b && (e ? d_.unshift(eo, b, er, b, eq, b) : d_.unshift(c, b)));
            }),
            (a.clearMatchMedia = function (a) {
              fP.forEach(function (b) {
                return b._ctx && b._ctx.query === a && b._ctx.kill(!0, !0);
              });
            }),
            (a.isInViewport = function (a, b, c) {
              var d = (ff(a) ? ed(a) : a).getBoundingClientRect(),
                e = d[c ? fp : fq] * b || 0;
              return c
                ? d.right - e > 0 && d.left + e < eo.innerWidth
                : d.bottom - e > 0 && d.top + e < eo.innerHeight;
            }),
            (a.positionInViewport = function (a, b, c) {
              ff(a) && (a = ed(a));
              var d = a.getBoundingClientRect(),
                e = d[c ? fp : fq],
                f =
                  null == b
                    ? e / 2
                    : b in fL
                      ? fL[b] * e
                      : ~b.indexOf("%")
                        ? (parseFloat(b) * e) / 100
                        : parseFloat(b) || 0;
              return c ? (d.left + f) / eo.innerWidth : (d.top + f) / eo.innerHeight;
            }),
            (a.killAll = function (a) {
              if (
                (fP.slice(0).forEach(function (a) {
                  return "ScrollSmoother" !== a.vars.id && a.kill();
                }),
                !0 !== a)
              ) {
                var b = fV.killAll || [];
                ((fV = {}),
                  b.forEach(function (a) {
                    return a();
                  }));
              }
            }),
            a
          );
        })();
      ((gp.version = "3.15.1"),
        (gp.saveStyles = function (a) {
          return a
            ? eu(a).forEach(function (a) {
                if (a && a.style) {
                  var b = fZ.indexOf(a);
                  (b >= 0 && fZ.splice(b, 5),
                    fZ.push(
                      a,
                      a.style.cssText,
                      a.getBBox && a.getAttribute("transform"),
                      em.core.getCache(a),
                      eN(),
                    ));
                }
              })
            : fZ;
        }),
        (gp.revert = function (a, b) {
          return f0(!a, b);
        }),
        (gp.create = function (a, b) {
          return new gp(a, b);
        }),
        (gp.refresh = function (a) {
          return a ? fU(!0) : (en || gp.register()) && f6(!0);
        }),
        (gp.update = function (a) {
          return ++d$.cache && f9(2 * (!0 === a));
        }),
        (gp.clearScrollMemory = f1),
        (gp.maxScroll = function (a, b) {
          return fd(a, b ? eb : ec);
        }),
        (gp.getScrollFunc = function (a, b) {
          return ef(ed(a), b ? eb : ec);
        }),
        (gp.getById = function (a) {
          return fQ[a];
        }),
        (gp.getAll = function () {
          return fP.filter(function (a) {
            return "ScrollSmoother" !== a.vars.id;
          });
        }),
        (gp.isScrolling = function () {
          return !!e_;
        }),
        (gp.snapDirectional = fE),
        (gp.addEventListener = function (a, b) {
          var c = fV[a] || (fV[a] = []);
          ~c.indexOf(b) || c.push(b);
        }),
        (gp.removeEventListener = function (a, b) {
          var c = fV[a],
            d = c && c.indexOf(b);
          d >= 0 && c.splice(d, 1);
        }),
        (gp.batch = function (a, b) {
          var c,
            d = [],
            e = {},
            f = b.interval || 0.016,
            g = b.batchMax || 1e9,
            h = function (a, b) {
              var c = [],
                d = [],
                e = em
                  .delayedCall(f, function () {
                    (b(c, d), (c = []), (d = []));
                  })
                  .pause();
              return function (a) {
                (c.length || e.restart(!0),
                  c.push(a.trigger),
                  d.push(a),
                  g <= c.length && e.progress(1));
              };
            };
          for (c in b)
            e[c] = "on" === c.substr(0, 2) && fg(b[c]) && "onRefreshInit" !== c ? h(c, b[c]) : b[c];
          return (
            fg(g) &&
              ((g = g()),
              fG(gp, "refresh", function () {
                return (g = b.batchMax());
              })),
            eu(a).forEach(function (a) {
              var b = {};
              for (c in e) b[c] = e[c];
              ((b.trigger = a), d.push(gp.create(b)));
            }),
            d
          );
        }));
      var gq,
        gr = function (a, b, c, d) {
          return (
            b > d ? a(d) : b < 0 && a(0),
            c > d ? (d - b) / (c - b) : c < 0 ? b / (b - c) : 1
          );
        },
        gs = function a(b, c) {
          (!0 === c
            ? b.style.removeProperty("touch-action")
            : (b.style.touchAction =
                !0 === c ? "auto" : c ? "pan-" + c + (el.isTouch ? " pinch-zoom" : "") : "none"),
            b === eq && a(er, c));
        },
        gt = { auto: 1, scroll: 1 },
        gu = function (a) {
          var b,
            c = a.event,
            d = a.target,
            e = a.axis,
            f = (c.changedTouches ? c.changedTouches[0] : c).target,
            g = f._gsap || em.core.getCache(f),
            h = eZ();
          if (!g._isScrollT || h - g._isScrollT > 2e3) {
            for (
              ;
              f &&
              f !== er &&
              ((f.scrollHeight <= f.clientHeight && f.scrollWidth <= f.clientWidth) ||
                !(gt[(b = fy(f)).overflowY] || gt[b.overflowX]));
            )
              f = f.parentNode;
            ((g._isScroll =
              f && f !== d && !e9(f) && (gt[(b = fy(f)).overflowY] || gt[b.overflowX])),
              (g._isScrollT = h));
          }
          (g._isScroll || "x" === e) && (c.stopPropagation(), (c._gsapAllow = !0));
        },
        gv = function (a, b, c, d) {
          return el.create({
            target: a,
            capture: !0,
            debounce: !1,
            lockAxis: !0,
            type: b,
            onWheel: (d = d && gu),
            onPress: d,
            onDrag: d,
            onScroll: d,
            onEnable: function () {
              return c && fG(ep, el.eventTypes[0], gx, !1, !0);
            },
            onDisable: function () {
              return fH(ep, el.eventTypes[0], gx, !0);
            },
          });
        },
        gw = /(input|label|select|textarea)/i,
        gx = function (a) {
          var b = gw.test(a.target.tagName);
          (b || gq) && ((a._gsapAllow = !0), (gq = b));
        },
        gy = function (a) {
          (fi(a) || (a = {}),
            (a.preventDefault = a.isNormalizer = a.allowClicks = !0),
            a.type || (a.type = "wheel,touch"),
            (a.debounce = !!a.debounce),
            (a.id = a.id || "normalizer"));
          var b,
            c,
            d,
            e,
            f,
            g,
            h,
            i,
            j = a,
            k = j.normalizeScrollX,
            l = j.momentum,
            m = j.allowNestedScroll,
            n = j.onRelease,
            o = ed(a.target) || eq,
            p = em.core.globals().ScrollSmoother,
            q = p && p.get(),
            r =
              eM &&
              ((a.content && ed(a.content)) ||
                (q && !1 !== a.content && !q.smooth() && q.content())),
            s = ef(o, ec),
            t = ef(o, eb),
            u = 1,
            v =
              (el.isTouch && eo.visualViewport
                ? eo.visualViewport.scale * eo.visualViewport.width
                : eo.outerWidth) / eo.innerWidth,
            w = 0,
            x = fg(l)
              ? function () {
                  return l(b);
                }
              : function () {
                  return l || 2.8;
                },
            y = gv(o, a.type, !0, m),
            z = function () {
              return (e = !1);
            },
            A = e5,
            B = e5,
            C = function () {
              ((c = fd(o, ec)), (B = ev(+!!eM, c)), k && (A = ev(0, fd(o, eb))), (d = f2));
            },
            D = function () {
              ((r._gsap.y = e6(parseFloat(r._gsap.y) + s.offset) + "px"),
                (r.style.transform =
                  "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
                  parseFloat(r._gsap.y) +
                  ", 0, 1)"),
                (s.offset = s.cacheID = 0));
            },
            E = function () {
              if (e) {
                requestAnimationFrame(z);
                var a = e6(b.deltaY / 2),
                  c = B(s.v - a);
                if (r && c !== s.v + s.offset) {
                  s.offset = c - s.v;
                  var d = e6((parseFloat(r && r._gsap.y) || 0) - s.offset);
                  ((r.style.transform =
                    "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + d + ", 0, 1)"),
                    (r._gsap.y = d + "px"),
                    (s.cacheID = d$.cache),
                    f9());
                }
                return !0;
              }
              (s.offset && D(), (e = !0));
            },
            F = function () {
              (C(),
                f.isActive() &&
                  f.vars.scrollY > c &&
                  (s() > c ? f.progress(1) && s(c) : f.resetTo("scrollY", c)));
            };
          return (
            r && em.set(r, { y: "+=0" }),
            (a.ignoreCheck = function (a) {
              return (
                (eM && "touchmove" === a.type && E()) ||
                (u > 1.05 && "touchstart" !== a.type) ||
                b.isGesturing ||
                (a.touches && a.touches.length > 1)
              );
            }),
            (a.onPress = function () {
              e = !1;
              var a = u;
              ((u = e6(((eo.visualViewport && eo.visualViewport.scale) || 1) / v)),
                f.pause(),
                a !== u && gs(o, u > 1.01 || (!k && "x")),
                (g = t()),
                (h = s()),
                C(),
                (d = f2));
            }),
            (a.onRelease = a.onGestureStart =
              function (a, b) {
                if ((s.offset && D(), b)) {
                  d$.cache++;
                  var d,
                    e,
                    g = x();
                  (k &&
                    ((e = (d = t()) + -(0.05 * g * a.velocityX) / 0.227),
                    (g *= gr(t, d, e, fd(o, eb))),
                    (f.vars.scrollX = A(e))),
                    (e = (d = s()) + -(0.05 * g * a.velocityY) / 0.227),
                    (g *= gr(s, d, e, fd(o, ec))),
                    (f.vars.scrollY = B(e)),
                    f.invalidate().duration(g).play(0.01),
                    ((eM && f.vars.scrollY >= c) || d >= c - 1) &&
                      em.to({}, { onUpdate: F, duration: g }));
                } else i.restart(!0);
                n && n(a);
              }),
            (a.onWheel = function () {
              (f._ts && f.pause(), eZ() - w > 1e3 && ((d = 0), (w = eZ())));
            }),
            (a.onChange = function (a, b, c, e, f) {
              if (
                (f2 !== d && C(),
                b && k && t(A(e[2] === b ? g + (a.startX - a.x) : t() + b - e[1])),
                c)
              ) {
                s.offset && D();
                var i = f[2] === c,
                  j = i ? h + a.startY - a.y : s() + c - f[1],
                  l = B(j);
                (i && j !== l && (h += l - j), s(l));
              }
              (c || b) && f9();
            }),
            (a.onEnable = function () {
              (gs(o, !k && "x"),
                gp.addEventListener("refresh", F),
                fG(eo, "resize", F),
                s.smooth && ((s.target.style.scrollBehavior = "auto"), (s.smooth = t.smooth = !1)),
                y.enable());
            }),
            (a.onDisable = function () {
              (gs(o, !0), fH(eo, "resize", F), gp.removeEventListener("refresh", F), y.kill());
            }),
            (a.lockAxis = !1 !== a.lockAxis),
            ((b = new el(a)).iOS = eM),
            eM && !s() && s(1),
            eM && em.ticker.add(e5),
            (i = b._dc),
            (f = em.to(b, {
              ease: "power4",
              paused: !0,
              inherit: !1,
              scrollX: k ? "+=0.1" : "+=0",
              scrollY: "+=0.1",
              modifiers: {
                scrollY: gm(s, s(), function () {
                  return f.pause();
                }),
              },
              onUpdate: f9,
              onComplete: i.vars.onComplete,
            })),
            b
          );
        };
      ((gp.sort = function (a) {
        if (fg(a)) return fP.sort(a);
        var b = eo.pageYOffset || 0;
        return (
          gp.getAll().forEach(function (a) {
            return (a._sortY = a.trigger
              ? b + a.trigger.getBoundingClientRect().top
              : a.start + eo.innerHeight);
          }),
          fP.sort(
            a ||
              function (a, b) {
                return (
                  -1e6 * (a.vars.refreshPriority || 0) +
                  (a.vars.containerAnimation ? 1e6 : a._sortY) -
                  ((b.vars.containerAnimation ? 1e6 : b._sortY) +
                    -1e6 * (b.vars.refreshPriority || 0))
                );
              },
          )
        );
      }),
        (gp.observe = function (a) {
          return new el(a);
        }),
        (gp.normalizeScroll = function (a) {
          if (void 0 === a) return eI;
          if (!0 === a && eI) return eI.enable();
          if (!1 === a) {
            (eI && eI.kill(), (eI = a));
            return;
          }
          var b = a instanceof el ? a : gy(a);
          return (eI && eI.target === b.target && eI.kill(), e9(b.target) && (eI = b), b);
        }),
        (gp.core = {
          _getVelocityProp: eg,
          _inputObserver: gv,
          _scrollers: d$,
          _proxies: d_,
          bridge: {
            ss: function () {
              (e_ || fY("scrollStart"), (e_ = eZ()));
            },
            ref: function () {
              return ey;
            },
          },
        }),
        e8() && em.registerPlugin(gp));
      var gz = "1.3.30";
      function gA(a, b, c) {
        return Math.max(a, Math.min(b, c));
      }
      var gB = class {
          isRunning = !1;
          value = 0;
          from = 0;
          to = 0;
          currentTime = 0;
          lerp;
          duration;
          easing;
          onUpdate;
          advance(a) {
            if (!this.isRunning) return;
            let b = !1;
            if (this.duration && this.easing) {
              this.currentTime += a;
              let c = gA(0, this.currentTime / this.duration, 1),
                d = (b = c >= 1) ? 1 : this.easing(c);
              this.value = this.from + (this.to - this.from) * d;
            } else if (this.lerp) {
              var c, d, e, f;
              ((this.value =
                ((c = this.value),
                (d = this.to),
                (e = 60 * this.lerp),
                (1 - (f = 1 - Math.exp(-e * a))) * c + f * d)),
                0.05 > Math.abs(this.to - this.value) && ((this.value = this.to), (b = !0)));
            } else ((this.value = this.to), (b = !0));
            (b && this.stop(), this.onUpdate?.(this.value, b));
          }
          stop() {
            this.isRunning = !1;
          }
          fromTo(a, b, { lerp: c, duration: d, easing: e, onStart: f, onUpdate: g }) {
            ((this.from = this.value = a),
              (this.to = b),
              (this.lerp = c),
              (this.duration = d),
              (this.easing = e),
              (this.currentTime = 0),
              (this.isRunning = !0),
              f?.(),
              (this.onUpdate = g));
          }
        },
        gC = class {
          wrapper;
          content;
          width = 0;
          height = 0;
          scrollHeight = 0;
          scrollWidth = 0;
          debouncedResize;
          wrapperResizeObserver;
          contentResizeObserver;
          constructor(a, b, { autoResize: c = !0, debounce: d = 250 } = {}) {
            if (((this.wrapper = a), (this.content = b), c)) {
              var e;
              let a;
              ((this.debouncedResize =
                ((e = this.resize),
                function (...b) {
                  (clearTimeout(a),
                    (a = setTimeout(() => {
                      ((a = void 0), e.apply(this, b));
                    }, d)));
                })),
                this.wrapper instanceof Window
                  ? window.addEventListener("resize", this.debouncedResize)
                  : ((this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize)),
                    this.wrapperResizeObserver.observe(this.wrapper)),
                (this.contentResizeObserver = new ResizeObserver(this.debouncedResize)),
                this.contentResizeObserver.observe(this.content));
            }
            this.resize();
          }
          destroy() {
            (this.wrapperResizeObserver?.disconnect(),
              this.contentResizeObserver?.disconnect(),
              this.wrapper === window &&
                this.debouncedResize &&
                window.removeEventListener("resize", this.debouncedResize));
          }
          resize = () => {
            (this.onWrapperResize(), this.onContentResize());
          };
          onWrapperResize = () => {
            this.wrapper instanceof Window
              ? ((this.width = window.innerWidth), (this.height = window.innerHeight))
              : ((this.width = this.wrapper.clientWidth),
                (this.height = this.wrapper.clientHeight));
          };
          onContentResize = () => {
            this.wrapper instanceof Window
              ? ((this.scrollHeight = this.content.scrollHeight),
                (this.scrollWidth = this.content.scrollWidth))
              : ((this.scrollHeight = this.wrapper.scrollHeight),
                (this.scrollWidth = this.wrapper.scrollWidth));
          };
          get limit() {
            return { x: this.scrollWidth - this.width, y: this.scrollHeight - this.height };
          }
        },
        gD = class {
          events = {};
          emit(a, ...b) {
            let c = this.events[a] || [];
            for (let a = 0, d = c.length; a < d; a++) c[a]?.(...b);
          }
          on(a, b) {
            return (
              this.events[a] ? this.events[a].push(b) : (this.events[a] = [b]),
              () => {
                this.events[a] = this.events[a]?.filter((a) => b !== a);
              }
            );
          }
          off(a, b) {
            this.events[a] = this.events[a]?.filter((a) => b !== a);
          }
          destroy() {
            this.events = {};
          }
        };
      let gE = 100 / 6,
        gF = { passive: !1 };
      function gG(a, b) {
        return 1 === a ? gE : 2 === a ? b : 1;
      }
      var gH = class {
        element;
        options;
        touchStart = { x: 0, y: 0 };
        lastDelta = { x: 0, y: 0 };
        window = { width: 0, height: 0 };
        emitter = new gD();
        constructor(a, b = { wheelMultiplier: 1, touchMultiplier: 1 }) {
          ((this.element = a),
            (this.options = b),
            window.addEventListener("resize", this.onWindowResize),
            this.onWindowResize(),
            this.element.addEventListener("wheel", this.onWheel, gF),
            this.element.addEventListener("touchstart", this.onTouchStart, gF),
            this.element.addEventListener("touchmove", this.onTouchMove, gF),
            this.element.addEventListener("touchend", this.onTouchEnd, gF));
        }
        on(a, b) {
          return this.emitter.on(a, b);
        }
        destroy() {
          (this.emitter.destroy(),
            window.removeEventListener("resize", this.onWindowResize),
            this.element.removeEventListener("wheel", this.onWheel, gF),
            this.element.removeEventListener("touchstart", this.onTouchStart, gF),
            this.element.removeEventListener("touchmove", this.onTouchMove, gF),
            this.element.removeEventListener("touchend", this.onTouchEnd, gF));
        }
        onTouchStart = (a) => {
          let { clientX: b, clientY: c } = a.targetTouches ? a.targetTouches[0] : a;
          ((this.touchStart.x = b),
            (this.touchStart.y = c),
            (this.lastDelta = { x: 0, y: 0 }),
            this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: a }));
        };
        onTouchMove = (a) => {
          let { clientX: b, clientY: c } = a.targetTouches ? a.targetTouches[0] : a,
            d = -(b - this.touchStart.x) * this.options.touchMultiplier,
            e = -(c - this.touchStart.y) * this.options.touchMultiplier;
          ((this.touchStart.x = b),
            (this.touchStart.y = c),
            (this.lastDelta = { x: d, y: e }),
            this.emitter.emit("scroll", { deltaX: d, deltaY: e, event: a }));
        };
        onTouchEnd = (a) => {
          this.emitter.emit("scroll", {
            deltaX: this.lastDelta.x,
            deltaY: this.lastDelta.y,
            event: a,
          });
        };
        onWheel = (a) => {
          let { deltaX: b, deltaY: c, deltaMode: d } = a,
            e = gG(d, this.window.width),
            f = gG(d, this.window.height);
          ((b *= e),
            (c *= f),
            (b *= this.options.wheelMultiplier),
            (c *= this.options.wheelMultiplier),
            this.emitter.emit("scroll", { deltaX: b, deltaY: c, event: a }));
        };
        onWindowResize = () => {
          this.window = { width: window.innerWidth, height: window.innerHeight };
        };
      };
      let gI = (a) => Math.min(1, 1.001 - 2 ** (-10 * a)),
        gJ = new WeakMap();
      var gK = class a {
          _isScrolling = !1;
          _isStopped = !1;
          _isLocked = !1;
          _isManuallyLocked = !1;
          _preventNextNativeScrollEvent = !1;
          _resetVelocityTimeout = null;
          _rafId = null;
          _isDraggingSelection = !1;
          nestedInstances = new Set();
          _nestedSweepFrame = 0;
          _adopter = null;
          reducedMotionMediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
          isTouching;
          isIos;
          time = 0;
          userData = {};
          lastVelocity = 0;
          velocity = 0;
          direction = 0;
          options;
          targetScroll;
          animatedScroll;
          animate = new gB();
          emitter = new gD();
          dimensions;
          virtualScroll;
          static get(a) {
            return gJ.get(a);
          }
          constructor({
            wrapper: a = window,
            content: b = document.documentElement,
            eventsTarget: c = a,
            smoothWheel: d = !0,
            syncTouch: e = !1,
            syncTouchLerp: f = 0.075,
            touchInertiaExponent: g = 1.7,
            duration: h,
            easing: i,
            lerp: j = 0.1,
            infinite: k = !1,
            orientation: l = "vertical",
            gestureOrientation: m = "horizontal" === l ? "both" : "vertical",
            touchMultiplier: n = 1,
            wheelMultiplier: o = 1,
            autoResize: p = !0,
            prevent: q,
            virtualScroll: r,
            overscroll: s = !0,
            autoRaf: t = !1,
            anchors: u = !1,
            autoToggle: v = !1,
            allowNestedScroll: w = !1,
            __experimental__naiveDimensions: x = !1,
            naiveDimensions: y = x,
            stopInertiaOnNavigate: z = !1,
            respectReducedMotion: A = !0,
          } = {}) {
            ((window.lenisVersion = gz),
              window.lenis || (window.lenis = {}),
              (window.lenis.version = gz),
              "horizontal" === l && (window.lenis.horizontal = !0),
              !0 === e && (window.lenis.touch = !0),
              (this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent)),
              (a && a !== document.documentElement) || (a = window),
              "number" == typeof h && "function" != typeof i
                ? (i = gI)
                : "function" == typeof i && "number" != typeof h && (h = 1),
              (this.options = {
                wrapper: a,
                content: b,
                eventsTarget: c,
                smoothWheel: d,
                syncTouch: e,
                syncTouchLerp: f,
                touchInertiaExponent: g,
                duration: h,
                easing: i,
                lerp: j,
                infinite: k,
                gestureOrientation: m,
                orientation: l,
                touchMultiplier: n,
                wheelMultiplier: o,
                autoResize: p,
                prevent: q,
                virtualScroll: r,
                overscroll: s,
                autoRaf: t,
                anchors: u,
                autoToggle: v,
                allowNestedScroll: w,
                naiveDimensions: y,
                stopInertiaOnNavigate: z,
                respectReducedMotion: A,
              }),
              (this.dimensions = new gC(a, b, { autoResize: p })),
              this.updateClassName(),
              (this.targetScroll = this.animatedScroll = this.actualScroll),
              this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
              this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, { capture: !0 }),
              (this.options.anchors || this.options.stopInertiaOnNavigate) &&
                this.options.wrapper.addEventListener("click", this.onClick),
              this.options.wrapper.addEventListener("pointerdown", this.onPointerDown),
              (this.virtualScroll = new gH(c, { touchMultiplier: n, wheelMultiplier: o })),
              this.virtualScroll.on("scroll", this.onVirtualScroll),
              this.options.autoToggle &&
                (this.checkOverflow(),
                this.rootElement.addEventListener("transitionend", this.onTransitionEnd)),
              gJ.set(this.rootElement, this));
          }
          destroy() {
            for (let a of this.nestedInstances) a.destroy();
            (this.nestedInstances.clear(),
              gJ.get(this.rootElement) === this && gJ.delete(this.rootElement),
              this.emitter.destroy(),
              null !== this._resetVelocityTimeout &&
                (clearTimeout(this._resetVelocityTimeout), (this._resetVelocityTimeout = null)),
              this.options.wrapper.removeEventListener("scroll", this.onNativeScroll),
              this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
                capture: !0,
              }),
              this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown),
              (this.options.anchors || this.options.stopInertiaOnNavigate) &&
                this.options.wrapper.removeEventListener("click", this.onClick),
              this.options.autoToggle &&
                this.rootElement.removeEventListener("transitionend", this.onTransitionEnd),
              this.virtualScroll.destroy(),
              this.dimensions.destroy(),
              this.cleanUpClassName(),
              this._rafId && cancelAnimationFrame(this._rafId));
          }
          on(a, b) {
            return this.emitter.on(a, b);
          }
          off(a, b) {
            return this.emitter.off(a, b);
          }
          onScrollEnd = (a) => {
            a instanceof CustomEvent ||
              ("smooth" !== this.isScrolling && !1 !== this.isScrolling) ||
              a.stopPropagation();
          };
          dispatchScrollendEvent = () => {
            this.options.wrapper.dispatchEvent(
              new CustomEvent("scrollend", {
                bubbles: this.options.wrapper === window,
                detail: { lenisScrollEnd: !0 },
              }),
            );
          };
          get overflow() {
            let a = this.isHorizontal ? "overflow-x" : "overflow-y";
            return getComputedStyle(this.rootElement)[a];
          }
          checkOverflow() {
            ["hidden", "clip"].includes(this.overflow) ? this.internalStop() : this.internalStart();
          }
          onTransitionEnd = (a) => {
            a.propertyName?.includes("overflow") &&
              a.target === this.rootElement &&
              this.checkOverflow();
          };
          setScroll(a) {
            this.isHorizontal
              ? this.options.wrapper.scrollTo({ left: a, behavior: "instant" })
              : this.options.wrapper.scrollTo({ top: a, behavior: "instant" });
          }
          onClick = (a) => {
            let b = a
                .composedPath()
                .filter((a) => a instanceof HTMLAnchorElement && a.href)
                .map((a) => new URL(a.href)),
              c = new URL(window.location.href);
            if (this.options.anchors) {
              let a = b.find((a) => c.host === a.host && c.pathname === a.pathname && a.hash);
              if (a) {
                let b =
                    "object" == typeof this.options.anchors && this.options.anchors
                      ? this.options.anchors
                      : void 0,
                  c = decodeURIComponent(a.hash);
                this.scrollTo(c, b);
                return;
              }
            }
            if (
              this.options.stopInertiaOnNavigate &&
              b.some((a) => c.host === a.host && c.pathname !== a.pathname)
            )
              return void this.internalReset();
          };
          onPointerDown = (a) => {
            1 === a.button && this.internalReset();
          };
          isTouchOnSelectionHandle(a) {
            let b = window.getSelection();
            if (!b || b.isCollapsed || 0 === b.rangeCount) return !1;
            let c = a.targetTouches[0] ?? a.changedTouches[0];
            if (!c) return !1;
            let d = b.getRangeAt(0).getClientRects();
            if (0 === d.length) return !1;
            let e = d[0],
              f = d[d.length - 1],
              g = 40 >= Math.hypot(c.clientX - e.left, c.clientY - e.top),
              h = 40 >= Math.hypot(c.clientX - f.right, c.clientY - f.bottom);
            return g || h;
          }
          onVirtualScroll = (a) => {
            if (
              "function" == typeof this.options.virtualScroll &&
              !1 === this.options.virtualScroll(a)
            )
              return;
            let { deltaX: b, deltaY: c, event: d } = a;
            if (
              (this.emitter.emit("virtual-scroll", { deltaX: b, deltaY: c, event: d }),
              d.ctrlKey || d.lenisStopPropagation)
            )
              return;
            let e = d.type.includes("touch"),
              f = d.type.includes("wheel");
            if (
              e &&
              this.isIos &&
              ("touchstart" === d.type &&
                (this._isDraggingSelection = this.isTouchOnSelectionHandle(d)),
              this._isDraggingSelection)
            ) {
              "touchend" === d.type && (this._isDraggingSelection = !1);
              return;
            }
            this.isTouching = "touchstart" === d.type || "touchmove" === d.type;
            let g = 0 === b && 0 === c;
            if (
              this.options.syncTouch &&
              e &&
              "touchstart" === d.type &&
              g &&
              !this.isStopped &&
              !this.isLocked
            )
              return void this.internalReset();
            let h =
                ("vertical" === this.options.gestureOrientation && 0 === c) ||
                ("horizontal" === this.options.gestureOrientation && 0 === b),
              i = "smooth" === this.options.allowNestedScroll;
            if (g || (h && !i)) return;
            let j = Math.abs(b) >= Math.abs(c) ? "horizontal" : "vertical";
            if (this._adopter && j !== (this.isHorizontal ? "horizontal" : "vertical")) return;
            let k = d.composedPath();
            k = k.slice(0, k.indexOf(this.rootElement));
            let l = this.options.prevent,
              m = (a) =>
                ("function" == typeof l && l?.(a)) ||
                a.hasAttribute?.("data-lenis-prevent") ||
                ("vertical" === j && a.hasAttribute?.("data-lenis-prevent-vertical")) ||
                ("horizontal" === j && a.hasAttribute?.("data-lenis-prevent-horizontal")) ||
                (e && a.hasAttribute?.("data-lenis-prevent-touch")) ||
                (f && a.hasAttribute?.("data-lenis-prevent-wheel")),
              n = k.find(
                (a) =>
                  a instanceof HTMLElement &&
                  (m(a) ||
                    (this.options.allowNestedScroll &&
                      this.hasNestedScroll(a, { deltaX: b, deltaY: c }))),
              );
            if (n) {
              i &&
                ((f && this.options.smoothWheel) || (e && this.options.syncTouch)) &&
                !k.slice(k.indexOf(n)).some((a) => a instanceof HTMLElement && m(a)) &&
                this.isNestedAdoptable(n) &&
                this.adoptNestedScroller(n, a);
              return;
            }
            if (h) return;
            let o = (this.options.syncTouch && e) || (this.options.smoothWheel && f),
              p = !o && "touchmove" === d.type && !d.cancelable;
            if (this.isStopped || (this.isLocked && !p)) {
              d.cancelable && d.preventDefault();
              return;
            }
            if (!o) {
              ((this.isScrolling = "native"),
                (this.isLocked = !1),
                this.animate.stop(),
                this.settleNativeScrollLater(),
                (d.lenisStopPropagation = !0));
              return;
            }
            let q = c;
            ("both" === this.options.gestureOrientation
              ? (q = Math.abs(c) > Math.abs(b) ? c : b)
              : "horizontal" === this.options.gestureOrientation && (q = b),
              (!this.options.overscroll ||
                this.options.infinite ||
                (this.options.wrapper !== window &&
                  this.limit > 0 &&
                  ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
                    (0 === this.animatedScroll && (this._adopter ? q : c) > 0) ||
                    (this.animatedScroll === this.limit && (this._adopter ? q : c) < 0)))) &&
                (d.lenisStopPropagation = !0),
              d.cancelable && d.preventDefault());
            let r = e && this.options.syncTouch,
              s = e && "touchend" === d.type;
            (s && (q = Math.sign(q) * Math.abs(this.velocity) ** this.options.touchInertiaExponent),
              this.scrollTo(this.targetScroll + q, {
                programmatic: !1,
                ...(r
                  ? { lerp: s ? this.options.syncTouchLerp : 1 }
                  : {
                      lerp: this.options.lerp,
                      duration: this.options.duration,
                      easing: this.options.easing,
                    }),
              }));
          };
          resize() {
            (this.sweepNestedInstances(),
              this.dimensions.resize(),
              (this.animatedScroll = this.targetScroll = this.actualScroll),
              this.emit());
          }
          emit() {
            this.emitter.emit("scroll", this);
          }
          onNativeScroll = () => {
            if (
              (null !== this._resetVelocityTimeout &&
                (clearTimeout(this._resetVelocityTimeout), (this._resetVelocityTimeout = null)),
              this._preventNextNativeScrollEvent)
            ) {
              this._preventNextNativeScrollEvent = !1;
              return;
            }
            if (!1 === this.isScrolling || "native" === this.isScrolling) {
              let a = this.animatedScroll;
              ((this.animatedScroll = this.targetScroll = this.actualScroll),
                (this.lastVelocity = this.velocity),
                (this.velocity = this.animatedScroll - a),
                (this.direction = Math.sign(this.animatedScroll - a)),
                this.isStopped || (this.isScrolling = "native"),
                this.emit(),
                this.settleNativeScrollLater());
            }
          };
          settleNativeScrollLater() {
            (null !== this._resetVelocityTimeout && clearTimeout(this._resetVelocityTimeout),
              (this._resetVelocityTimeout = setTimeout(() => {
                ((this._resetVelocityTimeout = null),
                  "smooth" === this.isScrolling ||
                    ((!1 !== this.isScrolling || 0 !== this.velocity) &&
                      ((this.lastVelocity = this.velocity),
                      (this.velocity = 0),
                      (this.isScrolling = !1),
                      this.emit())));
              }, 400)));
          }
          internalReset() {
            ((this.isLocked = !1),
              (this.isScrolling = !1),
              (this.animatedScroll = this.targetScroll = this.actualScroll),
              (this.lastVelocity = this.velocity = 0),
              this.animate.stop());
          }
          reset() {
            (this.internalReset(), this.emit());
          }
          start() {
            if (this.isStopped) {
              if (this.options.autoToggle)
                return void this.rootElement.style.removeProperty("overflow");
              this.internalStart();
            }
          }
          internalStart() {
            this.isStopped && (this.internalReset(), (this.isStopped = !1), this.emit());
          }
          stop() {
            if (!this.isStopped) {
              if (this.options.autoToggle)
                return void this.rootElement.style.setProperty("overflow", "clip");
              this.internalStop();
            }
          }
          internalStop() {
            this.isStopped || (this.internalReset(), (this.isStopped = !0), this.emit());
          }
          lock() {
            ((this._isManuallyLocked = !0), this.updateClassName());
          }
          unlock() {
            ((this._isManuallyLocked = !1), (this._isLocked = !1), this.updateClassName());
          }
          raf = (a) => {
            let b = this.time || a;
            if (
              ((this.time = a),
              this.animate.advance((a - b) * 0.001),
              this.nestedInstances.size > 0)
            ) {
              for (let c of this.nestedInstances) ((c.time = b), c.raf(a));
              ++this._nestedSweepFrame >= 60 &&
                ((this._nestedSweepFrame = 0), this.sweepNestedInstances());
            }
            this.options.autoRaf &&
              (this._rafId = this.isAnimating ? requestAnimationFrame(this.raf) : null);
          };
          get isAnimating() {
            if (this.animate.isRunning) return !0;
            for (let a of this.nestedInstances) if (a.isAnimating) return !0;
            return !1;
          }
          startRaf() {
            if (this._adopter) return this._adopter.startRaf();
            this.options.autoRaf &&
              null === this._rafId &&
              (this._rafId = requestAnimationFrame((a) => {
                ((this.time = a - 1e3 / 60), this.raf(a));
              }));
          }
          scrollTo(
            a,
            {
              offset: b = 0,
              immediate: c = !1,
              lock: d = !1,
              programmatic: e = !0,
              lerp: f = e ? this.options.lerp : void 0,
              duration: g = e ? this.options.duration : void 0,
              easing: h = e ? this.options.easing : void 0,
              onStart: i,
              onComplete: j,
              force: k = !1,
              userData: l,
            } = {},
          ) {
            if (
              (this.prefersReducedMotion && (e ? (c = !0) : ((f = 1), (g = void 0), (h = void 0))),
              (this.isStopped || this._isLocked) && !k)
            )
              return;
            let m = a,
              n = b;
            if ("string" == typeof m && ["top", "left", "start", "#"].includes(m)) m = 0;
            else if ("string" == typeof m && ["bottom", "right", "end"].includes(m)) m = this.limit;
            else {
              let a = null;
              if (
                ("string" == typeof m
                  ? (a = m.startsWith("#")
                      ? document.getElementById(m.slice(1))
                      : document.querySelector(m)) ||
                    ("#top" === m ? (m = 0) : console.warn("Lenis: Target not found", m))
                  : m instanceof Element && (a = m),
                a)
              ) {
                if (this.options.wrapper !== window) {
                  let a = this.rootElement.getBoundingClientRect();
                  n -= this.isHorizontal ? a.left : a.top;
                }
                let b = a.getBoundingClientRect(),
                  c = getComputedStyle(a),
                  d = this.isHorizontal
                    ? Number.parseFloat(c.scrollMarginLeft)
                    : Number.parseFloat(c.scrollMarginTop),
                  e = getComputedStyle(this.rootElement),
                  f = this.isHorizontal
                    ? Number.parseFloat(e.scrollPaddingLeft)
                    : Number.parseFloat(e.scrollPaddingTop);
                m =
                  (this.isHorizontal ? b.left : b.top) +
                  this.animatedScroll -
                  (Number.isNaN(d) ? 0 : d) -
                  (Number.isNaN(f) ? 0 : f);
              }
            }
            if ("number" == typeof m) {
              if (((m += n), this.options.infinite)) {
                if (e) {
                  this.targetScroll = this.animatedScroll = this.scroll;
                  let a = m - this.animatedScroll;
                  a > this.limit / 2 ? (m -= this.limit) : a < -this.limit / 2 && (m += this.limit);
                }
              } else m = gA(0, m, this.limit);
              if (m === this.targetScroll) {
                (i?.(this), j?.(this));
                return;
              }
              if (((this.userData = l ?? {}), c)) {
                ((this.animatedScroll = this.targetScroll = m),
                  this.setScroll(this.scroll),
                  this.internalReset(),
                  this.preventNextNativeScrollEvent(),
                  this.emit(),
                  j?.(this),
                  (this.userData = {}),
                  requestAnimationFrame(() => {
                    this.dispatchScrollendEvent();
                  }));
                return;
              }
              (e || (this.targetScroll = m),
                "number" == typeof g && "function" != typeof h
                  ? (h = gI)
                  : "function" == typeof h && "number" != typeof g && (g = 1),
                this.animate.fromTo(this.animatedScroll, m, {
                  duration: g,
                  easing: h,
                  lerp: f,
                  onStart: () => {
                    (d && (this.isLocked = !0), (this.isScrolling = "smooth"), i?.(this));
                  },
                  onUpdate: (a, b) => {
                    ((this.isScrolling = "smooth"),
                      (this.lastVelocity = this.velocity),
                      (this.velocity = a - this.animatedScroll),
                      (this.direction = Math.sign(this.velocity)),
                      (this.animatedScroll = a),
                      this.setScroll(this.scroll),
                      e && (this.targetScroll = a),
                      b || this.emit(),
                      b &&
                        (this.internalReset(),
                        this.emit(),
                        j?.(this),
                        (this.userData = {}),
                        requestAnimationFrame(() => {
                          this.dispatchScrollendEvent();
                        }),
                        this.preventNextNativeScrollEvent()));
                  },
                }),
                this.startRaf());
            }
          }
          preventNextNativeScrollEvent() {
            ((this._preventNextNativeScrollEvent = !0),
              requestAnimationFrame(() => {
                this._preventNextNativeScrollEvent = !1;
              }));
          }
          sweepNestedInstances() {
            for (let a of this.nestedInstances)
              a.rootElement.isConnected || (this.nestedInstances.delete(a), a.destroy());
          }
          isNestedAdoptable(a) {
            return !(
              gJ.has(a) ||
              a instanceof HTMLInputElement ||
              a instanceof HTMLTextAreaElement ||
              a instanceof HTMLSelectElement ||
              a.isContentEditable
            );
          }
          adoptNestedScroller(b, c) {
            let d = getComputedStyle(b),
              e =
                ["auto", "overlay", "scroll"].includes(d.overflowX) &&
                b.scrollWidth > b.clientWidth,
              f =
                ["auto", "overlay", "scroll"].includes(d.overflowY) &&
                b.scrollHeight > b.clientHeight,
              g = e && !f ? "horizontal" : "vertical",
              h = window.lenis?.horizontal,
              i = new a({
                wrapper: b,
                content: b.firstElementChild ?? b,
                eventsTarget: b,
                orientation: g,
                gestureOrientation: g,
                smoothWheel: this.options.smoothWheel,
                syncTouch: this.options.syncTouch,
                syncTouchLerp: this.options.syncTouchLerp,
                touchInertiaExponent: this.options.touchInertiaExponent,
                duration: this.options.duration,
                easing: this.options.easing,
                lerp: this.options.lerp,
                touchMultiplier: this.options.touchMultiplier,
                wheelMultiplier: this.options.wheelMultiplier,
                autoResize: this.options.autoResize,
                prevent: this.options.prevent,
                overscroll: this.options.overscroll,
                allowNestedScroll: this.options.allowNestedScroll,
                naiveDimensions: this.options.naiveDimensions,
                respectReducedMotion: this.options.respectReducedMotion,
                infinite: !1,
                anchors: !1,
                autoToggle: !1,
                stopInertiaOnNavigate: !1,
                autoRaf: !1,
              });
            ((i._adopter = this),
              window.lenis && (window.lenis.horizontal = h),
              this.nestedInstances.add(i),
              c.event.type.includes("touch") &&
                ((i.virtualScroll.touchStart.x = this.virtualScroll.touchStart.x),
                (i.virtualScroll.touchStart.y = this.virtualScroll.touchStart.y),
                (i.virtualScroll.lastDelta.x = this.virtualScroll.lastDelta.x),
                (i.virtualScroll.lastDelta.y = this.virtualScroll.lastDelta.y)),
              i.onVirtualScroll(c));
          }
          hasNestedScroll(a, { deltaX: b, deltaY: c }) {
            let d,
              e,
              f,
              g,
              h,
              i,
              j,
              k,
              l,
              m,
              n,
              o,
              p,
              q,
              r,
              s,
              t = Date.now();
            a._lenis || (a._lenis = {});
            let u = a._lenis;
            if (t - (u.time ?? 0) > 2e3) {
              u.time = Date.now();
              let b = window.getComputedStyle(a);
              if (
                ((u.computedStyle = b),
                (d = ["auto", "overlay", "scroll"].includes(b.overflowX)),
                (e = ["auto", "overlay", "scroll"].includes(b.overflowY)),
                (h = ["auto"].includes(b.overscrollBehaviorX)),
                (i = ["auto"].includes(b.overscrollBehaviorY)),
                (u.hasOverflowX = d),
                (u.hasOverflowY = e),
                !(d || e))
              )
                return !1;
              ((j = a.scrollWidth),
                (k = a.scrollHeight),
                (l = a.clientWidth),
                (m = a.clientHeight),
                (f = j > l),
                (g = k > m),
                (u.isScrollableX = f),
                (u.isScrollableY = g),
                (u.scrollWidth = j),
                (u.scrollHeight = k),
                (u.clientWidth = l),
                (u.clientHeight = m),
                (u.hasOverscrollBehaviorX = h),
                (u.hasOverscrollBehaviorY = i));
            } else
              ((f = u.isScrollableX),
                (g = u.isScrollableY),
                (d = u.hasOverflowX),
                (e = u.hasOverflowY),
                (j = u.scrollWidth),
                (k = u.scrollHeight),
                (l = u.clientWidth),
                (m = u.clientHeight),
                (h = u.hasOverscrollBehaviorX),
                (i = u.hasOverscrollBehaviorY));
            if (!((d && f) || (e && g))) return !1;
            let v = Math.abs(b) >= Math.abs(c) ? "horizontal" : "vertical";
            if ("horizontal" === v)
              ((n = Math.round(a.scrollLeft)), (o = j - l), (p = b), (q = d), (r = f), (s = h));
            else {
              if ("vertical" !== v) return !1;
              ((n = Math.round(a.scrollTop)), (o = k - m), (p = c), (q = e), (r = g), (s = i));
            }
            return (!s && (n >= o || n <= 0)) || ((p > 0 ? n < o : n > 0) && q && r);
          }
          get rootElement() {
            return this.options.wrapper === window
              ? document.documentElement
              : this.options.wrapper;
          }
          get limit() {
            return this.options.naiveDimensions
              ? this.isHorizontal
                ? this.rootElement.scrollWidth - this.rootElement.clientWidth
                : this.rootElement.scrollHeight - this.rootElement.clientHeight
              : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
          }
          get isHorizontal() {
            return "horizontal" === this.options.orientation;
          }
          get actualScroll() {
            let a = this.options.wrapper;
            return this.isHorizontal ? (a.scrollX ?? a.scrollLeft) : (a.scrollY ?? a.scrollTop);
          }
          get scroll() {
            var a;
            return this.options.infinite
              ? ((this.animatedScroll % (a = this.limit)) + a) % a
              : this.animatedScroll;
          }
          get progress() {
            return 0 === this.limit ? 1 : this.scroll / this.limit;
          }
          get isScrolling() {
            return this._isScrolling;
          }
          set isScrolling(a) {
            this._isScrolling !== a && ((this._isScrolling = a), this.updateClassName());
          }
          get isStopped() {
            return this._isStopped;
          }
          set isStopped(a) {
            this._isStopped !== a && ((this._isStopped = a), this.updateClassName());
          }
          get isLocked() {
            return this._isLocked || this._isManuallyLocked;
          }
          set isLocked(a) {
            this._isLocked !== a && ((this._isLocked = a), this.updateClassName());
          }
          get isSmooth() {
            return "smooth" === this.isScrolling;
          }
          get prefersReducedMotion() {
            return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches;
          }
          get className() {
            let a = "lenis";
            return (
              this.options.autoToggle && (a += " lenis-autoToggle"),
              this.isStopped && (a += " lenis-stopped"),
              this.isLocked && (a += " lenis-locked"),
              this.isScrolling && (a += " lenis-scrolling"),
              "smooth" === this.isScrolling && (a += " lenis-smooth"),
              a
            );
          }
          updateClassName() {
            (this.cleanUpClassName(),
              this.className.split(" ").forEach((a) => {
                this.rootElement.classList.add(a);
              }));
          }
          cleanUpClassName() {
            for (let a of Array.from(this.rootElement.classList))
              ("lenis" === a || a.startsWith("lenis-")) && this.rootElement.classList.remove(a);
          }
        },
        gL = a.i(31027);
      function gM() {
        let [a, c] = (0, d.useState)(!0),
          [e, f] = (0, d.useState)(0);
        return ((0, d.useEffect)(() => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            let a = () => {
              (f(100), c(!1), dH.ticker.remove(a));
            };
            return (dH.ticker.add(a), () => dH.ticker.remove(a));
          }
          let a = performance.now(),
            b = 0,
            d = () => {
              let e = performance.now() - a;
              (f(Math.min(100, Math.round((e / 900) * 100))),
                e >= 900 && (dH.ticker.remove(d), (b = window.setTimeout(() => c(!1), 180))));
            };
          return (
            dH.ticker.add(d),
            () => {
              (dH.ticker.remove(d), window.clearTimeout(b));
            }
          );
        }, []),
        a)
          ? (0, b.jsx)("div", {
              className: "loader-curtain",
              role: "status",
              "aria-label": `Loading experience ${e}%`,
              children: (0, b.jsxs)("div", {
                className: "loader-inner",
                children: [
                  (0, b.jsxs)("span", {
                    className: "loader-mark",
                    children: ["P", (0, b.jsx)("span", { children: "." })],
                  }),
                  (0, b.jsxs)("div", {
                    className: "loader-caption",
                    children: [
                      (0, b.jsx)("span", { children: "SETTING THE SCENE" }),
                      (0, b.jsxs)("span", { children: [String(e).padStart(2, "0"), "%"] }),
                    ],
                  }),
                  (0, b.jsx)("div", {
                    className: "loader-track",
                    children: (0, b.jsx)("span", { style: { transform: `scaleX(${e / 100})` } }),
                  }),
                ],
              }),
            })
          : null;
      }
      function gN() {
        let [a, c] = (0, d.useState)(!1),
          [e, f] = (0, d.useState)(""),
          [g, h] = (0, d.useState)([]),
          [i, j] = (0, d.useState)(!1),
          [k, l] = (0, d.useState)(""),
          m = (0, d.useRef)(null);
        return (
          (0, d.useEffect)(
            () => m.current?.scrollIntoView({ behavior: "smooth", block: "end" }),
            [g, a],
          ),
          (0, b.jsxs)("div", {
            className: "assistant",
            children: [
              a &&
                (0, b.jsxs)("section", {
                  className: "assistant-panel",
                  "aria-label": "Ask Perfect AI",
                  children: [
                    (0, b.jsxs)("div", {
                      className: "assistant-head",
                      children: [
                        (0, b.jsxs)("div", {
                          children: [
                            (0, b.jsx)("span", { className: "assistant-pulse" }),
                            (0, b.jsx)("strong", { children: "A little help?" }),
                            (0, b.jsx)("small", { children: "Perfect studio assistant" }),
                          ],
                        }),
                        (0, b.jsx)("button", {
                          type: "button",
                          "aria-label": "Close assistant",
                          onClick: () => c(!1),
                          children: "×",
                        }),
                      ],
                    }),
                    (0, b.jsxs)("div", {
                      className: "assistant-messages",
                      "aria-live": "polite",
                      children: [
                        0 === g.length &&
                          (0, b.jsxs)("p", {
                            className: "assistant-welcome",
                            children: [
                              "Ask me about what we do, how a project works or where to start. For anything personal, ",
                              (0, b.jsx)("a", {
                                href: "mailto:hello@perfectweb.dev",
                                children: "talk to our humans",
                              }),
                              ".",
                            ],
                          }),
                        g.map((a, c) =>
                          (0, b.jsx)(
                            "p",
                            {
                              className: `chat-message chat-${a.role}`,
                              children:
                                a.content || (i && "assistant" === a.role ? "Thinking..." : ""),
                            },
                            `${c}-${a.role}`,
                          ),
                        ),
                        k &&
                          (0, b.jsx)("p", {
                            className: "assistant-error",
                            role: "alert",
                            children: k,
                          }),
                        (0, b.jsx)("div", { ref: m }),
                      ],
                    }),
                    (0, b.jsxs)("form", {
                      className: "assistant-form",
                      onSubmit: async function (a) {
                        a.preventDefault();
                        let b = e.trim();
                        if (!b || i) return;
                        let c = [...g, { role: "user", content: b }];
                        (h([...c, { role: "assistant", content: "" }]), f(""), j(!0), l(""));
                        try {
                          let a = await fetch("/api/assistant", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ messages: c }),
                          });
                          if (!a.ok || !a.body) {
                            let b = await a.json();
                            throw Error(
                              b.message ?? "The studio assistant is unavailable right now.",
                            );
                          }
                          let b = a.body.getReader(),
                            d = new TextDecoder(),
                            e = "",
                            f = "";
                          for (;;) {
                            let { value: a, done: g } = await b.read();
                            if (g) break;
                            let i = (e += d.decode(a, { stream: !0 })).split("\n\n");
                            for (let a of ((e = i.pop() ?? ""), i)) {
                              let b = a.split("\n").find((a) => a.startsWith("data: "));
                              if (!b) continue;
                              let d = JSON.parse(b.slice(6));
                              "object" == typeof d &&
                                null !== d &&
                                "type" in d &&
                                "content_block_delta" === d.type &&
                                "delta" in d &&
                                "object" == typeof d.delta &&
                                null !== d.delta &&
                                "text" in d.delta &&
                                "string" == typeof d.delta.text &&
                                ((f += d.delta.text), h([...c, { role: "assistant", content: f }]));
                            }
                          }
                          f ||
                            l(
                              "I didn't get a reply. Email us at hello@perfectweb.dev and a real person will help.",
                            );
                        } catch (a) {
                          (h(c),
                            l(
                              a instanceof Error
                                ? a.message
                                : "Please try again or email hello@perfectweb.dev.",
                            ));
                        } finally {
                          j(!1);
                        }
                      },
                      children: [
                        (0, b.jsx)("label", {
                          className: "visually-hidden",
                          htmlFor: "assistant-question",
                          children: "Your question",
                        }),
                        (0, b.jsx)("input", {
                          id: "assistant-question",
                          value: e,
                          onChange: (a) => f(a.target.value),
                          maxLength: 2e3,
                          placeholder: "Ask us anything...",
                          disabled: i,
                        }),
                        (0, b.jsx)("button", {
                          type: "submit",
                          "aria-label": "Send question",
                          disabled: i || !e.trim(),
                          children: "↗",
                        }),
                      ],
                    }),
                    (0, b.jsx)("p", {
                      className: "assistant-footnote",
                      children:
                        "Please don't share sensitive information. Messages are processed by our AI provider.",
                    }),
                  ],
                }),
              (0, b.jsxs)("button", {
                className: "assistant-launch",
                type: "button",
                "aria-expanded": a,
                onClick: () => c((a) => !a),
                children: [
                  (0, b.jsx)("span", {
                    className: "assistant-launch-icon",
                    "aria-hidden": "true",
                    children: a ? "×" : "✳",
                  }),
                  (0, b.jsx)("span", { children: a ? "Close" : "Ask Perfect AI" }),
                ],
              }),
            ],
          })
        );
      }
      function gO() {
        let a = (0, d.useRef)(null);
        return (
          (0, d.useEffect)(() => {
            if (
              !window.matchMedia("(pointer: fine)").matches ||
              window.matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              return;
            let b = a.current;
            if (!b) return;
            dH.set(b, { xPercent: -50, yPercent: -50 });
            let c = dH.quickTo(b, "x", { duration: 0.35, ease: "power3" }),
              d = dH.quickTo(b, "y", { duration: 0.35, ease: "power3" }),
              e = (a) => {
                (dH.set(b, { opacity: 1 }), c(a.clientX), d(a.clientY));
              },
              f = (a) => {
                let c = a.target,
                  d = c instanceof Element && c.closest("a, button, input, textarea");
                b.classList.toggle("cursor-active", !!d);
              },
              g = () => dH.set(b, { opacity: 0 });
            return (
              window.addEventListener("pointermove", e, { passive: !0 }),
              document.addEventListener("pointerover", f),
              window.addEventListener("blur", g),
              () => {
                (window.removeEventListener("pointermove", e),
                  document.removeEventListener("pointerover", f),
                  window.removeEventListener("blur", g));
              }
            );
          }, []),
          (0, b.jsx)("div", {
            className: "custom-cursor",
            ref: a,
            "aria-hidden": "true",
            children: (0, b.jsx)("span", {}),
          })
        );
      }
      let gP = (0, c.default)(async () => {}, {
        loadableGenerated: { modules: [17674] },
        ssr: !1,
        loading: () => (0, b.jsx)("div", { className: "canvas-loading", "aria-hidden": "true" }),
      });
      a.s(
        [
          "ExperienceRuntime",
          0,
          function () {
            let [a, c] = (0, d.useState)(() => !1),
              e = (0, gL.f)((a) => a.setScrollProgress);
            return (
              (0, d.useEffect)(() => {
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                dH.registerPlugin(gp);
                let a = dH.context(() => {
                  dH.utils.toArray(".section-label").forEach((a) => {
                    dH.fromTo(
                      a,
                      { autoAlpha: 0, y: 14 },
                      {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.7,
                        ease: "power2.out",
                        scrollTrigger: { trigger: a, start: "top 91%", once: !0 },
                      },
                    );
                  });
                });
                return () => a.revert();
              }, []),
              (0, d.useEffect)(() => {
                let a = window.matchMedia("(prefers-reduced-motion: reduce)"),
                  b = (a) => c(!a.matches);
                return (a.addEventListener("change", b), () => a.removeEventListener("change", b));
              }, []),
              (0, d.useEffect)(() => {
                if (!a) {
                  let a = () => {
                    let a = document.documentElement.scrollHeight - window.innerHeight;
                    e(a > 0 ? window.scrollY / a : 0);
                  };
                  return (
                    a(),
                    window.addEventListener("scroll", a, { passive: !0 }),
                    window.addEventListener("resize", a),
                    () => {
                      (window.removeEventListener("scroll", a),
                        window.removeEventListener("resize", a));
                    }
                  );
                }
                let b = new gK({ duration: 1.15, smoothWheel: !0, touchMultiplier: 1.35 });
                (b.on("scroll", ({ progress: a }) => e(a)),
                  b.on("scroll", gp.update),
                  e(b.progress));
                let c = (a) => b.raf(1e3 * a);
                return (
                  dH.ticker.add(c),
                  dH.ticker.lagSmoothing(0),
                  () => {
                    (dH.ticker.remove(c), b.destroy(), dH.ticker.lagSmoothing(500, 33));
                  }
                );
              }, [a, e]),
              (0, b.jsxs)(b.Fragment, {
                children: [
                  (0, b.jsx)(d.Suspense, { fallback: null, children: (0, b.jsx)(gP, {}) }),
                  (0, b.jsx)(gM, {}),
                  (0, b.jsx)(gN, {}),
                  (0, b.jsx)(gO, {}),
                ],
              })
            );
          },
        ],
        67556,
      );
    },
    91302,
    (a) => {
      var b = a.i(87924),
        c = a.i(38246),
        d = a.i(72131),
        e = a.i(68623),
        f = a.i(31027);
      a.s([
        "SiteHeader",
        0,
        function () {
          let [a, g] = (0, d.useState)(!1),
            [h, i] = (0, d.useState)(!1),
            [j, k] = (0, d.useState)(!1),
            l = (0, f.f)((a) => a.theme),
            m = (0, f.f)((a) => a.setTheme);
          return (
            (0, d.useEffect)(() => {
              let a = window.scrollY,
                b = () => {
                  let b = window.scrollY;
                  (i(b > 32), k(b > 120 && b > a + 2), (b < 60 || b < a - 2) && k(!1), (a = b));
                };
              return (
                b(),
                window.addEventListener("scroll", b, { passive: !0 }),
                () => window.removeEventListener("scroll", b)
              );
            }, []),
            (0, d.useEffect)(() => {
              let a = "light" === window.localStorage.getItem("perfect-theme") ? "light" : "dark";
              (m(a),
                (document.documentElement.dataset.theme = a),
                (document.body.dataset.theme = a));
            }, [m]),
            (0, d.useEffect)(() => {
              if (!a) return;
              let b = (a) => {
                "Escape" === a.key && g(!1);
              };
              return (
                document.addEventListener("keydown", b),
                document.body.classList.add("menu-is-open"),
                () => {
                  (document.removeEventListener("keydown", b),
                    document.body.classList.remove("menu-is-open"));
                }
              );
            }, [a]),
            (0, b.jsxs)("header", {
              className: `site-header${h ? " is-scrolled" : ""}${j && !a ? " is-hidden" : ""}`,
              children: [
                (0, b.jsxs)(c.default, {
                  className: "brand-lockup",
                  href: "/",
                  "aria-label": "Perfect web dev home",
                  children: [
                    (0, b.jsx)("span", { className: "brand-mark", children: "P." }),
                    (0, b.jsxs)("span", {
                      children: [
                        "Perfect web dev",
                        (0, b.jsx)("small", { children: "INDEPENDENT DIGITAL STUDIO" }),
                      ],
                    }),
                  ],
                }),
                (0, b.jsx)("nav", {
                  className: "desktop-nav",
                  "aria-label": "Main navigation",
                  children: e.s.navigation.map((a) =>
                    (0, b.jsx)("a", { href: a.href, children: a.label }, a.href),
                  ),
                }),
                (0, b.jsx)("button", {
                  className: "theme-toggle",
                  type: "button",
                  "aria-label": `Switch to ${"dark" === l ? "light" : "dark"} theme`,
                  "aria-pressed": "light" === l,
                  onClick: () => {
                    let a = "dark" === l ? "light" : "dark";
                    (m(a),
                      (document.documentElement.dataset.theme = a),
                      (document.body.dataset.theme = a),
                      window.localStorage.setItem("perfect-theme", a));
                  },
                  children: (0, b.jsx)("span", {
                    "aria-hidden": "true",
                    children: "dark" === l ? "☼" : "◐",
                  }),
                }),
                (0, b.jsxs)("a", {
                  className: "header-cta",
                  href: "#contact",
                  children: [
                    "Let's talk ",
                    (0, b.jsx)("span", { "aria-hidden": "true", children: "↗" }),
                  ],
                }),
                (0, b.jsxs)("button", {
                  className: `menu-toggle${a ? " is-active" : ""}`,
                  type: "button",
                  "aria-expanded": a,
                  "aria-controls": "mobile-menu",
                  "aria-label": a ? "Close navigation menu" : "Open navigation menu",
                  onClick: () => g((a) => !a),
                  children: [(0, b.jsx)("span", {}), (0, b.jsx)("span", {})],
                }),
                (0, b.jsxs)("div", {
                  className: `mobile-menu${a ? " is-open" : ""}`,
                  id: "mobile-menu",
                  "aria-hidden": !a,
                  inert: !a,
                  children: [
                    (0, b.jsxs)("nav", {
                      "aria-label": "Mobile navigation",
                      children: [
                        e.s.navigation.map((a, c) =>
                          (0, b.jsxs)(
                            "a",
                            {
                              href: a.href,
                              onClick: () => g(!1),
                              children: [
                                (0, b.jsxs)("span", { children: ["0", c + 1] }),
                                a.label,
                                (0, b.jsx)("span", { "aria-hidden": "true", children: "↗" }),
                              ],
                            },
                            a.href,
                          ),
                        ),
                        (0, b.jsxs)(c.default, {
                          href: "/work",
                          onClick: () => g(!1),
                          children: [
                            (0, b.jsx)("span", { children: "05" }),
                            "All work",
                            (0, b.jsx)("span", { "aria-hidden": "true", children: "↗" }),
                          ],
                        }),
                      ],
                    }),
                    (0, b.jsx)("p", { children: "INDEPENDENT BY NATURE. ONLINE EVERYWHERE." }),
                  ],
                }),
              ],
            })
          );
        },
      ]);
    },
    19721,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "default", {
          enumerable: !0,
          get: function () {
            return e;
          },
        }));
      let d = a.r(33354)._(a.r(69853));
      function e(a, b) {
        let c = {};
        "function" == typeof a && (c.loader = a);
        let e = { ...c, ...b };
        return (0, d.default)({ ...e, modules: e.loadableGenerated?.modules });
      }
      ("function" == typeof c.default || ("object" == typeof c.default && null !== c.default)) &&
        void 0 === c.default.__esModule &&
        (Object.defineProperty(c.default, "__esModule", { value: !0 }),
        Object.assign(c.default, c),
        (b.exports = c.default));
    },
    7773,
    (a, b, c) => {
      function d(a) {
        return a
          .split("/")
          .map((a) => encodeURIComponent(a))
          .join("/");
      }
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "encodeURIPath", {
          enumerable: !0,
          get: function () {
            return d;
          },
        }));
    },
    41997,
    (a, b, c) => {
      Object.defineProperty(c, "__esModule", { value: !0 });
      var d = {
        BailoutToCSRError: function () {
          return g;
        },
        isBailoutToCSRError: function () {
          return h;
        },
      };
      for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] });
      let f = "BAILOUT_TO_CLIENT_SIDE_RENDERING";
      class g extends Error {
        constructor(a) {
          (super(`Bail out to client-side rendering: ${a}`), (this.reason = a), (this.digest = f));
        }
      }
      function h(a) {
        return "object" == typeof a && null !== a && "digest" in a && a.digest === f;
      }
    },
    32245,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "BailoutToCSRForNextDynamic", {
          enumerable: !0,
          get: function () {
            return g;
          },
        }));
      let d = a.r(72131),
        e = a.r(35112);
      a.r(41997);
      let f = a.r(82794).createReactBrowserBailoutReason.bind(null, "next/dynamic");
      function g({ children: a }) {
        return ((0, d.use)((0, e.browser)(f)), a);
      }
    },
    69853,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "default", {
          enumerable: !0,
          get: function () {
            return j;
          },
        }));
      let d = a.r(87924),
        e = a.r(72131),
        f = a.r(32245),
        g = a.r(97458);
      function h(a) {
        return { default: a && "default" in a ? a.default : a };
      }
      let i = { loader: () => Promise.resolve(h(() => null)), loading: null, ssr: !0 },
        j = function (a) {
          let b = { ...i, ...a },
            c = (0, e.lazy)(() => b.loader().then(h)),
            j = b.loading;
          function k(a) {
            let h = j ? (0, d.jsx)(j, { isLoading: !0, pastDelay: !0, error: null }) : null,
              i = !b.ssr || !!b.loading,
              k = i ? e.Suspense : e.Fragment,
              l = b.ssr
                ? (0, d.jsxs)(d.Fragment, {
                    children: [
                      (0, d.jsx)(g.PreloadChunks, { moduleIds: b.modules }),
                      (0, d.jsx)(c, { ...a }),
                    ],
                  })
                : (0, d.jsx)(f.BailoutToCSRForNextDynamic, { children: (0, d.jsx)(c, { ...a }) });
            return (0, d.jsx)(k, { ...(i ? { fallback: h } : {}), children: l });
          }
          return ((k.displayName = "LoadableComponent"), k);
        };
    },
    97458,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "PreloadChunks", {
          enumerable: !0,
          get: function () {
            return i;
          },
        }));
      let d = a.r(87924),
        e = a.r(35112),
        f = a.r(56704),
        g = a.r(7773),
        h = a.r(68063);
      function i({ moduleIds: a }) {
        let b = f.workAsyncStorage.getStore();
        if (void 0 === b) return null;
        let c = [];
        if (b.reactLoadableManifest && a) {
          let d = b.reactLoadableManifest;
          for (let b of a) {
            if (!d[b]) continue;
            let a = d[b].files;
            c.push(...a);
          }
        }
        if (0 === c.length) return null;
        let j = (0, h.getAssetTokenQuery)();
        return (0, d.jsx)(d.Fragment, {
          children: c.map((a) => {
            let c = `${b.assetPrefix}/_next/${(0, g.encodeURIPath)(a)}${j}`;
            return a.endsWith(".css")
              ? (0, d.jsx)(
                  "link",
                  {
                    precedence: "dynamic",
                    href: c,
                    rel: "stylesheet",
                    as: "style",
                    nonce: b.nonce,
                  },
                  a,
                )
              : ((0, e.preload)(c, { as: "script", fetchPriority: "low", nonce: b.nonce }), null);
          }),
        });
      }
    },
    82794,
    (a, b, c) => {
      Object.defineProperty(c, "__esModule", { value: !0 });
      var d = {
        createReactBrowserBailoutReason: function () {
          return g;
        },
        getReactBrowserBailoutReason: function () {
          return h;
        },
        isNextBrowserBailoutError: function () {
          return i;
        },
      };
      for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] });
      let f = Symbol.for("next.browser-bailout-reason");
      function g(a) {
        return { $$typeof: f, reason: a };
      }
      function h(a) {
        let b = a?.cause;
        return b?.$$typeof === f ? b.reason : void 0;
      }
      function i(a) {
        return void 0 !== h(a);
      }
    },
    31027,
    (a) => {
      let b;
      var c = a.i(72131);
      let d = (a) => {
          let b,
            c = new Set(),
            d = (a, d) => {
              let e = "function" == typeof a ? a(b) : a;
              if (!Object.is(e, b)) {
                let a = b;
                ((b = (null != d ? d : "object" != typeof e || null === e)
                  ? e
                  : Object.assign({}, b, e)),
                  c.forEach((c) => c(b, a)));
              }
            },
            e = () => b,
            f = {
              setState: d,
              getState: e,
              getInitialState: () => g,
              subscribe: (a) => (c.add(a), () => c.delete(a)),
            },
            g = (b = a(d, e, f));
          return f;
        },
        e = (a) => a,
        f = (a) => {
          let b = a ? d(a) : d,
            f = (a) =>
              (function (a, b = e) {
                let d = c.default.useSyncExternalStore(
                  a.subscribe,
                  c.default.useCallback(() => b(a.getState()), [a, b]),
                  () => b(a.getInitialState()),
                );
                return (c.default.useDebugValue(d), d);
              })(b, a);
          return (Object.assign(f, b), f);
        },
        g = (b = (a) => ({
          scrollProgress: 0,
          theme: "dark",
          setScrollProgress: (b) => a({ scrollProgress: b }),
          setTheme: (b) => a({ theme: b }),
        }))
          ? f(b)
          : f;
      a.s(["f", 0, g], 31027);
    },
  ];
})();

//# sourceMappingURL=_18egpkbtat_si._.js.map
