(() => {
  "use strict";
  (globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
    "object" == typeof document ? document.currentScript : void 0,
    62411,
    (a) => {
      var b = a.i(43476),
        c = a.i(70703),
        d = a.i(71645),
        e = a.i(89970),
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
        s = function () {
          return f || ("u" > typeof window && (f = window.gsap) && f.registerPlugin && f);
        },
        t = 1,
        u = [],
        v = [],
        w = [],
        x = Date.now,
        y = function (a, b) {
          return b;
        },
        z = function () {
          var a = n.core,
            b = a.bridge || {},
            c = a._scrollers,
            d = a._proxies;
          (c.push.apply(c, v),
            d.push.apply(d, w),
            (v = c),
            (w = d),
            (y = function (a, c) {
              return b[a](c);
            }));
        },
        A = function (a, b) {
          return ~w.indexOf(a) && w[w.indexOf(a) + 1][b];
        },
        B = function (a) {
          return !!~o.indexOf(a);
        },
        C = function (a, b, c, d, e) {
          return a.addEventListener(b, c, { passive: !1 !== d, capture: !!e });
        },
        D = function (a, b, c, d) {
          return a.removeEventListener(b, c, !!d);
        },
        E = "scrollLeft",
        F = "scrollTop",
        G = function () {
          return (p && p.isPressed) || v.cache++;
        },
        H = function (a, b) {
          var c = function c(d) {
            if (d || 0 === d) {
              t &&
                "manual" !== h.history.scrollRestoration &&
                (h.history.scrollRestoration = "manual");
              var e = p && p.isPressed;
              (a((d = c.v = Math.round(d) || (p && p.iOS ? 1 : 0))),
                (c.cacheID = v.cache),
                e && y("ss", d));
            } else (b || v.cache !== c.cacheID || y("ref")) && ((c.cacheID = v.cache), (c.v = a()));
            return c.v + c.offset;
          };
          return ((c.offset = 0), a && c);
        },
        I = {
          s: E,
          p: "left",
          p2: "Left",
          os: "right",
          os2: "Right",
          d: "width",
          d2: "Width",
          a: "x",
          sc: H(function (a) {
            return arguments.length
              ? h.scrollTo(a, J.sc())
              : h.pageXOffset || i[E] || j[E] || k[E] || 0;
          }),
        },
        J = {
          s: F,
          p: "top",
          p2: "Top",
          os: "bottom",
          os2: "Bottom",
          d: "height",
          d2: "Height",
          a: "y",
          op: I,
          sc: H(function (a) {
            return arguments.length
              ? h.scrollTo(I.sc(), a)
              : h.pageYOffset || i[F] || j[F] || k[F] || 0;
          }),
        },
        K = function (a, b) {
          return (
            ((b && b._ctx && b._ctx.selector) || f.utils.toArray)(a)[0] ||
            ("string" == typeof a && !1 !== f.config().nullTargetWarn
              ? console.warn("Element not found:", a)
              : null)
          );
        },
        L = function (a, b) {
          for (var c = b.length; c--;) if (b[c] === a || b[c].contains(a)) return !0;
          return !1;
        },
        M = function (a, b) {
          var c = b.s,
            d = b.sc;
          B(a) && (a = i.scrollingElement || j);
          var e = v.indexOf(a),
            g = d === J.sc ? 1 : 2;
          (~e || (e = v.push(a) - 1), v[e + g] || C(a, "scroll", G));
          var h = v[e + g],
            k =
              h ||
              (v[e + g] =
                H(A(a, c), !0) ||
                (B(a)
                  ? d
                  : H(function (b) {
                      return arguments.length ? (a[c] = b) : a[c];
                    })));
          return (
            (k.target = a),
            h || (k.smooth = "smooth" === f.getProperty(a, "scrollBehavior")),
            k
          );
        },
        N = function (a, b, c) {
          var d = a,
            e = a,
            f = x(),
            g = f,
            h = b || 50,
            i = Math.max(500, 3 * h),
            j = function (a, b) {
              var i = x();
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
                k = x();
              return (
                (a || 0 === a) && a !== d && j(a),
                f === g || k - g > i ? 0 : ((d + (c ? h : -h)) / ((c ? k : f) - b)) * 1e3
              );
            },
          };
        },
        O = function (a, b) {
          return (
            b && !a._gsapAllow && !1 !== a.cancelable && a.preventDefault(),
            a.changedTouches ? a.changedTouches[0] : a
          );
        },
        P = function (a) {
          var b = Math.max.apply(Math, a),
            c = Math.min.apply(Math, a);
          return Math.abs(b) >= Math.abs(c) ? b : c;
        },
        Q = function () {
          (n = f.core.globals().ScrollTrigger) && n.core && z();
        },
        R = function (a) {
          return (
            (f = a || s()),
            !g &&
              f &&
              "u" > typeof document &&
              document.body &&
              ((h = window),
              (j = (i = document).documentElement),
              (k = i.body),
              (o = [h, i, j, k]),
              f.utils.clamp,
              (r = f.core.context || function () {}),
              (m = "onpointerenter" in k ? "pointer" : "mouse"),
              (l = S.isTouch =
                h.matchMedia && h.matchMedia("(hover: none), (pointer: coarse)").matches
                  ? 1
                  : 2 *
                    ("ontouchstart" in h ||
                      navigator.maxTouchPoints > 0 ||
                      navigator.msMaxTouchPoints > 0)),
              (q = S.eventTypes =
                (
                  "ontouchstart" in j
                    ? "touchstart,touchmove,touchcancel,touchend"
                    : !("onpointerdown" in j)
                      ? "mousedown,mousemove,mouseup,mouseup"
                      : "pointerdown,pointermove,pointercancel,pointerup"
                ).split(",")),
              setTimeout(function () {
                return (t = 0);
              }, 500),
              (g = 1)),
            n || Q(),
            g
          );
        };
      ((I.op = J), (v.cache = 0));
      var S = (function () {
        var a;
        function b(a) {
          this.init(a);
        }
        return (
          (b.prototype.init = function (a) {
            (g || R(f) || console.warn("Please gsap.registerPlugin(Observer)"), n || Q());
            var b = a.tolerance,
              c = a.dragMinimum,
              d = a.type,
              e = a.target,
              o = a.lineHeight,
              s = a.debounce,
              t = a.preventDefault,
              v = a.onStop,
              w = a.onStopDelay,
              y = a.ignore,
              z = a.wheelSpeed,
              A = a.event,
              E = a.onDragStart,
              F = a.onDragEnd,
              H = a.onDrag,
              S = a.onPress,
              T = a.onRelease,
              U = a.onRight,
              V = a.onLeft,
              W = a.onUp,
              X = a.onDown,
              Y = a.onChangeX,
              Z = a.onChangeY,
              $ = a.onChange,
              _ = a.onToggleX,
              aa = a.onToggleY,
              ab = a.onHover,
              ac = a.onHoverEnd,
              ad = a.onMove,
              ae = a.ignoreCheck,
              af = a.isNormalizer,
              ag = a.onGestureStart,
              ah = a.onGestureEnd,
              ai = a.onWheel,
              aj = a.onEnable,
              ak = a.onDisable,
              al = a.onClick,
              am = a.scrollSpeed,
              an = a.capture,
              ao = a.allowClicks,
              ap = a.lockAxis,
              aq = a.onLockAxis;
            ((this.target = e = K(e) || j),
              (this.vars = a),
              y && (y = f.utils.toArray(y)),
              (b = b || 1e-9),
              (c = c || 0),
              (z = z || 1),
              (am = am || 1),
              (d = d || "wheel,touch,pointer"),
              (s = !1 !== s),
              o || (o = parseFloat(h.getComputedStyle(k).lineHeight) || 22));
            var ar,
              as,
              at,
              au,
              av,
              aw,
              ax,
              ay = this,
              az = 0,
              aA = 0,
              aB = a.passive || (!t && !1 !== a.passive),
              aC = M(e, I),
              aD = M(e, J),
              aE = aC(),
              aF = aD(),
              aG = ~d.indexOf("touch") && !~d.indexOf("pointer") && "pointerdown" === q[0],
              aH = B(e),
              aI = e.ownerDocument || i,
              aJ = [0, 0, 0],
              aK = [0, 0, 0],
              aL = 0,
              aM = function () {
                return (aL = x());
              },
              aN = function (a, b) {
                return (
                  ((ay.event = a) && y && L(a.target, y)) ||
                  (b && aG && "touch" !== a.pointerType) ||
                  (ae && ae(a, b))
                );
              },
              aO = function () {
                var a = (ay.deltaX = P(aJ)),
                  c = (ay.deltaY = P(aK)),
                  d = Math.abs(a) >= b,
                  e = Math.abs(c) >= b;
                ($ && (d || e) && $(ay, a, c, aJ, aK),
                  d &&
                    (U && ay.deltaX > 0 && U(ay),
                    V && ay.deltaX < 0 && V(ay),
                    Y && Y(ay),
                    _ && ay.deltaX < 0 != az < 0 && _(ay),
                    (az = ay.deltaX),
                    (aJ[0] = aJ[1] = aJ[2] = 0)),
                  e &&
                    (X && ay.deltaY > 0 && X(ay),
                    W && ay.deltaY < 0 && W(ay),
                    Z && Z(ay),
                    aa && ay.deltaY < 0 != aA < 0 && aa(ay),
                    (aA = ay.deltaY),
                    (aK[0] = aK[1] = aK[2] = 0)),
                  (au || at) &&
                    (ad && ad(ay), at && (E && 1 === at && E(ay), H && H(ay), (at = 0)), (au = !1)),
                  aw && ((aw = !1), 1) && aq && aq(ay),
                  av && (ai(ay), (av = !1)),
                  (ar = 0));
              },
              aP = function (a, b, c) {
                ((aJ[c] += a),
                  (aK[c] += b),
                  ay._vx.update(a),
                  ay._vy.update(b),
                  s ? ar || (ar = requestAnimationFrame(aO)) : aO());
              },
              aQ = function (a, b) {
                (ap && !ax && ((ay.axis = ax = Math.abs(a) > Math.abs(b) ? "x" : "y"), (aw = !0)),
                  "y" !== ax && ((aJ[2] += a), ay._vx.update(a, !0)),
                  "x" !== ax && ((aK[2] += b), ay._vy.update(b, !0)),
                  s ? ar || (ar = requestAnimationFrame(aO)) : aO());
              },
              aR = function (a) {
                if (!aN(a, 1)) {
                  var b = (a = O(a, t)).clientX,
                    d = a.clientY,
                    e = b - ay.x,
                    f = d - ay.y,
                    g = ay.isDragging;
                  ((ay.x = b),
                    (ay.y = d),
                    (g ||
                      ((e || f) &&
                        (Math.abs(ay.startX - b) >= c || Math.abs(ay.startY - d) >= c))) &&
                      (at || (at = g ? 2 : 1), g || (ay.isDragging = !0), aQ(e, f)));
                }
              },
              aS = (ay.onPress = function (a) {
                aN(a, 1) ||
                  (a && a.button) ||
                  ((ay.axis = ax = null),
                  as.pause(),
                  (ay.isPressed = !0),
                  (a = O(a)),
                  (az = aA = 0),
                  (ay.startX = ay.x = a.clientX),
                  (ay.startY = ay.y = a.clientY),
                  ay._vx.reset(),
                  ay._vy.reset(),
                  C(af ? e : aI, q[1], aR, aB, !0),
                  (ay.deltaX = ay.deltaY = 0),
                  S && S(ay));
              }),
              aT = (ay.onRelease = function (a) {
                if (!aN(a, 1)) {
                  D(af ? e : aI, q[1], aR, !0);
                  var b = !isNaN(ay.y - ay.startY),
                    c = ay.isDragging,
                    d = c && (Math.abs(ay.x - ay.startX) > 3 || Math.abs(ay.y - ay.startY) > 3),
                    g = O(a);
                  (!d &&
                    b &&
                    (ay._vx.reset(),
                    ay._vy.reset(),
                    t &&
                      ao &&
                      f.delayedCall(0.08, function () {
                        if (x() - aL > 300 && !a.defaultPrevented) {
                          if (a.target.click) a.target.click();
                          else if (aI.createEvent) {
                            var b = aI.createEvent("MouseEvents");
                            (b.initMouseEvent(
                              "click",
                              !0,
                              !0,
                              h,
                              1,
                              g.screenX,
                              g.screenY,
                              g.clientX,
                              g.clientY,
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
                    (ay.isDragging = ay.isGesturing = ay.isPressed = !1),
                    v && c && !af && as.restart(!0),
                    at && aO(),
                    F && c && F(ay),
                    T && T(ay, d));
                }
              }),
              aU = function (a) {
                return (
                  a.touches && a.touches.length > 1 && (ay.isGesturing = !0) && ag(a, ay.isDragging)
                );
              },
              aV = function () {
                return ((ay.isGesturing = !1), ah(ay));
              },
              aW = function (a) {
                if (!aN(a)) {
                  var b = aC(),
                    c = aD();
                  (aP((b - aE) * am, (c - aF) * am, 1), (aE = b), (aF = c), v && as.restart(!0));
                }
              },
              aX = function (a) {
                if (!aN(a)) {
                  ((a = O(a, t)), ai && (av = !0));
                  var b = (1 === a.deltaMode ? o : 2 === a.deltaMode ? h.innerHeight : 1) * z;
                  (aP(a.deltaX * b, a.deltaY * b, 0), v && !af && as.restart(!0));
                }
              },
              aY = function (a) {
                if (!aN(a)) {
                  var b = a.clientX,
                    c = a.clientY,
                    d = b - ay.x,
                    e = c - ay.y;
                  ((ay.x = b), (ay.y = c), (au = !0), v && as.restart(!0), (d || e) && aQ(d, e));
                }
              },
              aZ = function (a) {
                ((ay.event = a), ab(ay));
              },
              a$ = function (a) {
                ((ay.event = a), ac(ay));
              },
              a_ = function (a) {
                return aN(a) || (O(a, t) && al(ay));
              };
            ((as = ay._dc =
              f
                .delayedCall(w || 0.25, function () {
                  (ay._vx.reset(), ay._vy.reset(), as.pause(), v && v(ay));
                })
                .pause()),
              (ay.deltaX = ay.deltaY = 0),
              (ay._vx = N(0, 50, !0)),
              (ay._vy = N(0, 50, !0)),
              (ay.scrollX = aC),
              (ay.scrollY = aD),
              (ay.isDragging = ay.isGesturing = ay.isPressed = !1),
              r(this),
              (ay.enable = function (a) {
                return (
                  !ay.isEnabled &&
                    (C(aH ? aI : e, "scroll", G),
                    d.indexOf("scroll") >= 0 && C(aH ? aI : e, "scroll", aW, aB, an),
                    d.indexOf("wheel") >= 0 && C(e, "wheel", aX, aB, an),
                    ((d.indexOf("touch") >= 0 && l) || d.indexOf("pointer") >= 0) &&
                      (C(e, q[0], aS, aB, an),
                      C(aI, q[2], aT),
                      C(aI, q[3], aT),
                      ao && C(e, "click", aM, !0, !0),
                      al && C(e, "click", a_),
                      ag && C(aI, "gesturestart", aU),
                      ah && C(aI, "gestureend", aV),
                      ab && C(e, m + "enter", aZ),
                      ac && C(e, m + "leave", a$),
                      ad && C(e, m + "move", aY)),
                    (ay.isEnabled = !0),
                    (ay.isDragging = ay.isGesturing = ay.isPressed = au = at = !1),
                    ay._vx.reset(),
                    ay._vy.reset(),
                    (aE = aC()),
                    (aF = aD()),
                    a && a.type && aS(a),
                    aj && aj(ay)),
                  ay
                );
              }),
              (ay.disable = function () {
                ay.isEnabled &&
                  (u.filter(function (a) {
                    return a !== ay && B(a.target);
                  }).length || D(aH ? aI : e, "scroll", G),
                  ay.isPressed && (ay._vx.reset(), ay._vy.reset(), D(af ? e : aI, q[1], aR, !0)),
                  D(aH ? aI : e, "scroll", aW, an),
                  D(e, "wheel", aX, an),
                  D(e, q[0], aS, an),
                  D(aI, q[2], aT),
                  D(aI, q[3], aT),
                  D(e, "click", aM, !0),
                  D(e, "click", a_),
                  D(aI, "gesturestart", aU),
                  D(aI, "gestureend", aV),
                  D(e, m + "enter", aZ),
                  D(e, m + "leave", a$),
                  D(e, m + "move", aY),
                  (ay.isEnabled = ay.isPressed = ay.isDragging = !1),
                  ak && ak(ay));
              }),
              (ay.kill = ay.revert =
                function () {
                  ay.disable();
                  var a = u.indexOf(ay);
                  (a >= 0 && u.splice(a, 1), p === ay && (p = 0));
                }),
              u.push(ay),
              af && B(e) && (p = ay),
              ay.enable(A));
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
      ((S.version = "3.15.1"),
        (S.create = function (a) {
          return new S(a);
        }),
        (S.register = R),
        (S.getAll = function () {
          return u.slice();
        }),
        (S.getById = function (a) {
          return u.filter(function (b) {
            return b.vars.id === a;
          })[0];
        }),
        s() && f.registerPlugin(S));
      var T,
        U,
        V,
        W,
        X,
        Y,
        Z,
        $,
        _,
        aa,
        ab,
        ac,
        ad,
        ae,
        af,
        ag,
        ah,
        ai,
        aj,
        ak,
        al,
        am,
        an,
        ao,
        ap,
        aq,
        ar,
        as,
        at,
        au,
        av,
        aw,
        ax,
        ay,
        az,
        aA,
        aB,
        aC,
        aD = 1,
        aE = Date.now,
        aF = aE(),
        aG = 0,
        aH = 0,
        aI = function (a, b, c) {
          var d = aW(a) && ("clamp(" === a.substr(0, 6) || a.indexOf("max") > -1);
          return ((c["_" + b + "Clamp"] = d), d ? a.substr(6, a.length - 7) : a);
        },
        aJ = function (a, b) {
          return b && (!aW(a) || "clamp(" !== a.substr(0, 6)) ? "clamp(" + a + ")" : a;
        },
        aK = function () {
          return (ae = 1);
        },
        aL = function () {
          return (ae = 0);
        },
        aM = function (a) {
          return a;
        },
        aN = function (a) {
          return Math.round(1e5 * a) / 1e5 || 0;
        },
        aO = function () {
          return "u" > typeof window;
        },
        aP = function () {
          return T || (aO() && (T = window.gsap) && T.registerPlugin && T);
        },
        aQ = function (a) {
          return !!~Z.indexOf(a);
        },
        aR = function (a) {
          return ("Height" === a ? av : V["inner" + a]) || X["client" + a] || Y["client" + a];
        },
        aS = function (a) {
          return (
            A(a, "getBoundingClientRect") ||
            (aQ(a)
              ? function () {
                  return ((bZ.width = V.innerWidth), (bZ.height = av), bZ);
                }
              : function () {
                  return bg(a);
                })
          );
        },
        aT = function (a, b, c) {
          var d = c.d,
            e = c.d2,
            f = c.a;
          return (f = A(a, "getBoundingClientRect"))
            ? function () {
                return f()[d];
              }
            : function () {
                return (b ? aR(e) : a["client" + e]) || 0;
              };
        },
        aU = function (a, b) {
          var c = b.s,
            d = b.d2,
            e = b.d,
            f = b.a;
          return Math.max(
            0,
            (f = A(a, (c = "scroll" + d)))
              ? f() - aS(a)()[e]
              : aQ(a)
                ? (X[c] || Y[c]) - aR(d)
                : a[c] - a["offset" + d],
          );
        },
        aV = function (a, b) {
          for (var c = 0; c < aj.length; c += 3)
            (!b || ~b.indexOf(aj[c + 1])) && a(aj[c], aj[c + 1], aj[c + 2]);
        },
        aW = function (a) {
          return "string" == typeof a;
        },
        aX = function (a) {
          return "function" == typeof a;
        },
        aY = function (a) {
          return "number" == typeof a;
        },
        aZ = function (a) {
          return "object" == typeof a;
        },
        a$ = function (a, b, c) {
          return a && a.progress(+!b) && c && a.pause();
        },
        a_ = function (a, b, c) {
          if (a.enabled) {
            var d = a._ctx
              ? a._ctx.add(function () {
                  return b(a, c);
                })
              : b(a, c);
            d && d.totalTime && (a.callbackAnimation = d);
          }
        },
        a0 = Math.abs,
        a1 = "left",
        a2 = "right",
        a3 = "bottom",
        a4 = "width",
        a5 = "height",
        a6 = "Right",
        a7 = "Left",
        a8 = "Bottom",
        a9 = "padding",
        ba = "margin",
        bb = "Width",
        bc = "Height",
        bd = function (a) {
          return V.getComputedStyle(a.nodeType === Node.DOCUMENT_NODE ? a.scrollingElement : a);
        },
        be = function (a) {
          var b = bd(a).position;
          a.style.position = "absolute" === b || "fixed" === b ? b : "relative";
        },
        bf = function (a, b) {
          for (var c in b) c in a || (a[c] = b[c]);
          return a;
        },
        bg = function (a, b) {
          var c =
              b &&
              "matrix(1, 0, 0, 1, 0, 0)" !== bd(a)[af] &&
              T.to(a, {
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
              }).progress(1),
            d = a.getBoundingClientRect
              ? a.getBoundingClientRect()
              : a.scrollingElement.getBoundingClientRect();
          return (c && c.progress(0).kill(), d);
        },
        bh = function (a, b) {
          var c = b.d2;
          return a["offset" + c] || a["client" + c] || 0;
        },
        bi = function (a) {
          var b,
            c = [],
            d = a.labels,
            e = a.duration();
          for (b in d) c.push(d[b] / e);
          return c;
        },
        bj = function (a) {
          var b = T.utils.snap(a),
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
        bk = function (a, b, c, d) {
          return c.split(",").forEach(function (c) {
            return a(b, c, d);
          });
        },
        bl = function (a, b, c, d, e) {
          return a.addEventListener(b, c, { passive: !d, capture: !!e });
        },
        bm = function (a, b, c, d) {
          return a.removeEventListener(b, c, !!d);
        },
        bn = function (a, b, c) {
          (c = c && c.wheelHandler) && (a(b, "wheel", c), a(b, "touchmove", c));
        },
        bo = {
          startColor: "green",
          endColor: "red",
          indent: 0,
          fontSize: "16px",
          fontWeight: "normal",
        },
        bp = { toggleActions: "play", anticipatePin: 0 },
        bq = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
        br = function (a, b) {
          if (aW(a)) {
            var c = a.indexOf("="),
              d = ~c ? (a.charAt(c - 1) + 1) * parseFloat(a.substr(c + 1)) : 0;
            (~c && (a.indexOf("%") > c && (d *= b / 100), (a = a.substr(0, c - 1))),
              (a =
                d +
                (a in bq
                  ? bq[a] * b
                  : ~a.indexOf("%")
                    ? (parseFloat(a) * b) / 100
                    : parseFloat(a) || 0)));
          }
          return a;
        },
        bs = function (a, b, c, d, e, f, g, h) {
          var i = e.startColor,
            j = e.endColor,
            k = e.fontSize,
            l = e.indent,
            m = e.fontWeight,
            n = W.createElement("div"),
            o = aQ(c) || "fixed" === A(c, "pinType"),
            p = -1 !== a.indexOf("scroller"),
            q = o ? Y : "IFRAME" === c.tagName ? c.contentDocument.body : c,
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
            (p || h || !o) && (t += (d === J ? a2 : a3) + ":" + (f + parseFloat(l)) + "px;"),
            g && (t += "box-sizing:border-box;text-align:left;width:" + g.offsetWidth + "px;"),
            (n._isStart = r),
            n.setAttribute("class", "gsap-marker-" + a + (b ? " marker-" + b : "")),
            (n.style.cssText = t),
            (n.innerText = b || 0 === b ? a + "-" + b : a),
            q.children[0] ? q.insertBefore(n, q.children[0]) : q.appendChild(n),
            (n._offset = n["offset" + d.op.d2]),
            bt(n, 0, d, r),
            n
          );
        },
        bt = function (a, b, c, d) {
          var e = { display: "block" },
            f = c[d ? "os2" : "p2"],
            g = c[d ? "p2" : "os2"];
          ((a._isFlipped = d),
            (e[c.a + "Percent"] = d ? -100 : 0),
            (e[c.a] = d ? "1px" : 0),
            (e["border" + f + bb] = 1),
            (e["border" + g + bb] = 0),
            (e[c.p] = b + "px"),
            T.set(a, e));
        },
        bu = [],
        bv = {},
        bw = function () {
          return aE() - aG > 34 && (az || (az = requestAnimationFrame(bQ)));
        },
        bx = function () {
          (an && an.isPressed && !(an.startX > Y.clientWidth)) ||
            (v.cache++,
            an ? az || (az = requestAnimationFrame(bQ)) : bQ(),
            aG || bD("scrollStart"),
            (aG = aE()));
        },
        by = function () {
          ((aq = V.innerWidth), (ap = V.innerHeight));
        },
        bz = function (a) {
          (v.cache++,
            (!0 === a ||
              (!ad &&
                !am &&
                !W.fullscreenElement &&
                !W.webkitFullscreenElement &&
                (!ao ||
                  aq !== V.innerWidth ||
                  Math.abs(V.innerHeight - ap) > 0.25 * V.innerHeight))) &&
              $.restart(!0));
        },
        bA = {},
        bB = [],
        bC = function a() {
          return bm(b4, "scrollEnd", a) || bN(!0);
        },
        bD = function (a) {
          return (
            (bA[a] &&
              bA[a].map(function (a) {
                return a();
              })) ||
            bB
          );
        },
        bE = [],
        bF = function (a) {
          for (var b = 0; b < bE.length; b += 5)
            (!a || (bE[b + 4] && bE[b + 4].query === a)) &&
              ((bE[b].style.cssText = bE[b + 1]),
              bE[b].getBBox && bE[b].setAttribute("transform", bE[b + 2] || ""),
              (bE[b + 3].uncache = 1));
        },
        bG = function () {
          (v.cache++,
            v.forEach(function (a) {
              return aX(a) && (a.rec = a());
            }));
        },
        bH = function (a, b) {
          var c;
          for (ag = 0; ag < bu.length; ag++)
            (c = bu[ag]) && (!b || c._ctx === b) && (a ? c.kill(1) : c.revert(!0, !0));
          ((aw = !0), b && bF(b), b || bD("revert"));
        },
        bI = function (a, b) {
          (v.cache++,
            (b || !aA) &&
              v.forEach(function (a) {
                return aX(a) && a.cacheID++ && (a.rec = 0);
              }),
            aW(a) &&
              ((at = a), V.history.scrollRestoration !== a && (V.history.scrollRestoration = a)));
        },
        bJ = 0,
        bK = function () {
          if (aB !== bJ) {
            var a = (aB = bJ);
            requestAnimationFrame(function () {
              return a === bJ && bN(!0);
            });
          }
        },
        bL = function () {
          (Y.appendChild(au), (av = (!an && au.offsetHeight) || V.innerHeight), Y.removeChild(au));
        },
        bM = function (a) {
          return _(
            ".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end",
          ).forEach(function (b) {
            return (b.style.display = a ? "none" : "block");
          });
        },
        bN = function (a, b) {
          if (((X = W.documentElement), (Y = W.body), (Z = [V, W, X, Y]), aG && !a && !aw))
            return void bl(b4, "scrollEnd", bC);
          (bL(), (aA = b4.isRefreshing = !0), aw || bG());
          var c = bD("refreshInit");
          (ak && b4.sort(),
            b || bH(),
            v.forEach(function (a) {
              aX(a) && (a.smooth && (a.target.style.scrollBehavior = "auto"), a(0));
            }),
            bu.slice(0).forEach(function (a) {
              return a.refresh();
            }),
            (aw = !1),
            bu.forEach(function (a) {
              if (a._subPinOffset && a.pin) {
                var b = a.vars.horizontal ? "offsetWidth" : "offsetHeight",
                  c = a.pin[b];
                (a.revert(!0, 1), a.adjustPinSpacing(a.pin[b] - c), a.refresh());
              }
            }),
            (ax = 1),
            bM(!0),
            bu.forEach(function (a) {
              var b = aU(a.scroller, a._dir),
                c = "max" === a.vars.end || (a._endClamp && a.end > b),
                d = a._startClamp && a.start >= b;
              (c || d) &&
                a.setPositions(
                  d ? b - 1 : a.start,
                  c ? Math.max(d ? b : a.start + 1, b) : a.end,
                  !0,
                );
            }),
            bM(!1),
            (ax = 0),
            c.forEach(function (a) {
              return a && a.render && a.render(-1);
            }),
            v.forEach(function (a) {
              aX(a) &&
                (a.smooth &&
                  requestAnimationFrame(function () {
                    return (a.target.style.scrollBehavior = "smooth");
                  }),
                a.rec && a(a.rec));
            }),
            bI(at, 1),
            $.pause(),
            bJ++,
            (aA = 2),
            bQ(2),
            bu.forEach(function (a) {
              return aX(a.vars.onRefresh) && a.vars.onRefresh(a);
            }),
            (aA = b4.isRefreshing = !1),
            bD("refresh"));
        },
        bO = 0,
        bP = 1,
        bQ = function (a) {
          if (2 === a || (!aA && !aw)) {
            ((b4.isUpdating = !0), aC && aC.update(0));
            var b = bu.length,
              c = aE(),
              d = c - aF >= 50,
              e = b && bu[0].scroll();
            if (
              ((bP = bO > e ? -1 : 1),
              aA || (bO = e),
              d && (aG && !ae && c - aG > 200 && ((aG = 0), bD("scrollEnd")), (ab = aF), (aF = c)),
              bP < 0)
            ) {
              for (ag = b; ag-- > 0;) bu[ag] && bu[ag].update(0, d);
              bP = 1;
            } else for (ag = 0; ag < b; ag++) bu[ag] && bu[ag].update(0, d);
            b4.isUpdating = !1;
          }
          az = 0;
        },
        bR = [
          a1,
          "top",
          a3,
          a2,
          ba + a8,
          ba + a6,
          ba + "Top",
          ba + a7,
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
        bS = bR.concat([
          a4,
          a5,
          "boxSizing",
          "max" + bb,
          "max" + bc,
          "position",
          ba,
          a9,
          a9 + "Top",
          a9 + a6,
          a9 + a8,
          a9 + a7,
        ]),
        bT = function (a, b, c) {
          bW(c);
          var d = a._gsap;
          if (d.spacerIsNative) bW(d.spacerState);
          else if (a._gsap.swappedIn) {
            var e = b.parentNode;
            e && (e.insertBefore(a, b), e.removeChild(b));
          }
          a._gsap.swappedIn = !1;
        },
        bU = function (a, b, c, d) {
          if (!a._gsap.swappedIn) {
            for (var e, f = bR.length, g = b.style, h = a.style; f--;) g[(e = bR[f])] = c[e];
            ((g.position = "absolute" === c.position ? "absolute" : "relative"),
              "inline" === c.display && (g.display = "inline-block"),
              (h[a3] = h[a2] = "auto"),
              (g.flexBasis = c.flexBasis || "auto"),
              (g.overflow = "visible"),
              (g.boxSizing = "border-box"),
              (g[a4] = bh(a, I) + "px"),
              (g[a5] = bh(a, J) + "px"),
              (g[a9] = h[ba] = h.top = h[a1] = "0"),
              bW(d),
              (h[a4] = h["max" + bb] = c[a4]),
              (h[a5] = h["max" + bc] = c[a5]),
              (h[a9] = c[a9]),
              a.parentNode !== b && (a.parentNode.insertBefore(b, a), b.appendChild(a)),
              (a._gsap.swappedIn = !0));
          }
        },
        bV = /([A-Z])/g,
        bW = function (a) {
          if (a) {
            var b,
              c,
              d = a.t.style,
              e = a.length,
              f = 0;
            for ((a.t._gsap || T.core.getCache(a.t)).uncache = 1; f < e; f += 2)
              ((c = a[f + 1]),
                (b = a[f]),
                c ? (d[b] = c) : d[b] && d.removeProperty(b.replace(bV, "-$1").toLowerCase()));
          }
        },
        bX = function (a) {
          for (var b = bS.length, c = a.style, d = [], e = 0; e < b; e++) d.push(bS[e], c[bS[e]]);
          return ((d.t = a), d);
        },
        bY = function (a, b, c) {
          for (var d, e = [], f = a.length, g = 8 * !!c; g < f; g += 2)
            ((d = a[g]), e.push(d, d in b ? b[d] : a[g + 1]));
          return ((e.t = a.t), e);
        },
        bZ = { left: 0, top: 0 },
        b$ = function (a, b, c, d, e, f, g, h, i, j, k, l, m, n) {
          (aX(a) && (a = a(h)),
            aW(a) &&
              "max" === a.substr(0, 3) &&
              (a = l + ("=" === a.charAt(4) ? br("0" + a.substr(3), c) : 0)));
          var o,
            p,
            q,
            r = m ? m.time() : 0;
          if ((m && m.seek(0), isNaN(a) || (a *= 1), aY(a)))
            (m && (a = T.utils.mapRange(m.scrollTrigger.start, m.scrollTrigger.end, 0, l, a)),
              g && bt(g, c, d, !0));
          else {
            aX(b) && (b = b(h));
            var s,
              t,
              u,
              v,
              w = (a || "0").split(" ");
            ((s = bg((q = K(b, h) || Y)) || {}).left ||
              s.top ||
              "none" !== bd(q).display ||
              ((v = q.style.display),
              (q.style.display = "block"),
              (s = bg(q)),
              v ? (q.style.display = v) : q.style.removeProperty("display")),
              (t = br(w[0], s[d.d])),
              (u = br(w[1] || "0", c)),
              (a = s[d.p] - i[d.p] - j + t + e - u),
              g && bt(g, u, d, c - u < 20 || (g._isStart && u > 20)),
              (c -= c - u));
          }
          if ((n && ((h[n] = a || -0.001), a < 0 && (a = 0)), f)) {
            var x = a + c,
              y = f._isStart;
            ((o = "scroll" + d.d2),
              bt(
                f,
                x,
                d,
                (y && x > 20) || (!y && (k ? Math.max(Y[o], X[o]) : f.parentNode[o]) <= x + 1),
              ),
              k && ((i = bg(g)), k && (f.style[d.op.p] = i[d.op.p] - d.op.m - f._offset + "px")));
          }
          return (
            m &&
              q &&
              ((o = bg(q)),
              m.seek(l),
              (p = bg(q)),
              (m._caScrollDist = o[d.p] - p[d.p]),
              (a = (a / m._caScrollDist) * l)),
            m && m.seek(r),
            m ? a : Math.round(a)
          );
        },
        b_ = /(webkit|moz|length|cssText|inset)/i,
        b0 = function (a, b, c, d) {
          if (a.parentNode !== b) {
            var e,
              f,
              g = a.style;
            if (b === Y) {
              for (e in ((a._stOrig = g.cssText), (f = bd(a))))
                +e || b_.test(e) || !f[e] || "string" != typeof g[e] || "0" === e || (g[e] = f[e]);
              ((g.top = c), (g.left = d));
            } else g.cssText = a._stOrig;
            ((T.core.getCache(a).uncache = 1), b.appendChild(a));
          }
        },
        b1 = function (a, b, c) {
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
        b2 = function (a, b, c) {
          var d = {};
          ((d[b.p] = "+=" + c), T.set(a, d));
        },
        b3 = function (a, b) {
          var c = M(a, b),
            d = "_scroll" + b.p2,
            e = function b(e, f, g, h, i) {
              var j = b.tween,
                k = f.onComplete,
                l = {};
              g = g || c();
              var m = b1(c, g, function () {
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
                  (v.cache++, b.tween && bQ());
                }),
                (f.onComplete = function () {
                  ((b.tween = 0), k && k.call(j));
                }),
                (j = b.tween = T.to(a, f))
              );
            };
          return (
            (a[d] = c),
            (c.wheelHandler = function () {
              return e.tween && e.tween.kill() && (e.tween = 0);
            }),
            bl(a, "wheel", c.wheelHandler),
            b4.isTouch && bl(a, "touchmove", c.wheelHandler),
            e
          );
        },
        b4 = (function () {
          function a(b, c) {
            (U || a.register(T) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
              as(this),
              this.init(b, c));
          }
          return (
            (a.prototype.init = function (b, c) {
              if (((this.progress = this.start = 0), this.vars && this.kill(!0, !0), !aH)) {
                this.update = this.refresh = this.kill = aM;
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
                x,
                y,
                z,
                B,
                C,
                D,
                E,
                F,
                G,
                H,
                L,
                N,
                O,
                P,
                Q,
                R,
                S,
                U,
                Z,
                $,
                ac,
                af,
                ah,
                ai = (b = bf(aW(b) || aY(b) || b.nodeType ? { trigger: b } : b, bp)),
                aj = ai.onUpdate,
                am = ai.toggleClass,
                an = ai.id,
                ao = ai.onToggle,
                ap = ai.onRefresh,
                aq = ai.scrub,
                ar = ai.trigger,
                as = ai.pin,
                at = ai.pinSpacing,
                au = ai.invalidateOnRefresh,
                av = ai.anticipatePin,
                az = ai.onScrubComplete,
                aB = ai.onSnapComplete,
                aF = ai.once,
                aK = ai.snap,
                aL = ai.pinReparent,
                aO = ai.pinSpacer,
                aP = ai.containerAnimation,
                aR = ai.fastScrollEnd,
                aV = ai.preventOverlaps,
                a1 = b.horizontal || (b.containerAnimation && !1 !== b.horizontal) ? I : J,
                a2 = !aq && 0 !== aq,
                a3 = K(b.scroller || V),
                bk = T.core.getCache(a3),
                bn = aQ(a3),
                bq = ("pinType" in b ? b.pinType : A(a3, "pinType") || (bn && "fixed")) === "fixed",
                bt = [b.onEnter, b.onLeave, b.onEnterBack, b.onLeaveBack],
                bw = a2 && b.toggleActions.split(" "),
                by = "markers" in b ? b.markers : bp.markers,
                bA = bn ? 0 : parseFloat(bd(a3)["border" + a1.p2 + bb]) || 0,
                bB = this,
                bD =
                  b.onRefreshInit &&
                  function () {
                    return b.onRefreshInit(bB);
                  },
                bE = aT(a3, bn, a1),
                bF =
                  !bn || ~w.indexOf(a3)
                    ? aS(a3)
                    : function () {
                        return bZ;
                      },
                bG = 0,
                bH = 0,
                bI = 0,
                bJ = M(a3, a1);
              if (
                ((bB._startClamp = bB._endClamp = !1),
                (bB._dir = a1),
                (av *= 45),
                (bB.scroller = a3),
                (bB.scroll = aP ? aP.time.bind(aP) : bJ),
                (i = bJ()),
                aw && null == bJ.rec && (bJ.rec = i),
                (bB.vars = b),
                (c = c || b.animation),
                "refreshPriority" in b && ((ak = 1), -9999 === b.refreshPriority && (aC = bB)),
                (bk.tweenScroll = bk.tweenScroll || { top: b3(a3, J), left: b3(a3, I) }),
                (bB.tweenTo = f = bk.tweenScroll[a1.p]),
                (bB.scrubDuration = function (a) {
                  (S = aY(a) && a)
                    ? R
                      ? R.duration(a)
                      : (R = T.to(c, {
                          ease: "expo",
                          totalProgress: "+=0",
                          inherit: !1,
                          duration: S,
                          paused: !0,
                          onComplete: function () {
                            return az && az(bB);
                          },
                        }))
                    : (R && R.progress(1).kill(), (R = 0));
                }),
                c &&
                  ((c.vars.lazy = !1),
                  (c._initted && !bB.isReverted) ||
                    (!1 !== c.vars.immediateRender &&
                      !1 !== b.immediateRender &&
                      c.duration() &&
                      c.render(0, !0, !0)),
                  (bB.animation = c.pause()),
                  (c.scrollTrigger = bB),
                  bB.scrubDuration(aq),
                  (P = 0),
                  an || (an = c.vars.id)),
                aK &&
                  ((!aZ(aK) || aK.push) && (aK = { snapTo: aK }),
                  "scrollBehavior" in Y.style &&
                    T.set(bn ? [Y, X] : a3, { scrollBehavior: "auto" }),
                  v.forEach(function (a) {
                    return (
                      aX(a) && a.target === (bn ? W.scrollingElement || X : a3) && (a.smooth = !1)
                    );
                  }),
                  (h = aX(aK.snapTo)
                    ? aK.snapTo
                    : "labels" === aK.snapTo
                      ? ((d = c),
                        function (a) {
                          return T.utils.snap(bi(d), a);
                        })
                      : "labelsDirectional" === aK.snapTo
                        ? ((e = c),
                          function (a, b) {
                            return bj(bi(e))(a, b.direction);
                          })
                        : !1 !== aK.directional
                          ? function (a, b) {
                              return bj(aK.snapTo)(a, aE() - bH < 500 ? 0 : b.direction);
                            }
                          : T.utils.snap(aK.snapTo)),
                  (U = aZ((U = aK.duration || { min: 0.1, max: 2 })) ? aa(U.min, U.max) : aa(U, U)),
                  (Z = T.delayedCall(aK.delay || S / 2 || 0.1, function () {
                    var a = bJ(),
                      b = aE() - bH < 500,
                      d = f.tween;
                    if ((b || 10 > Math.abs(bB.getVelocity())) && !d && !ae && bG !== a) {
                      var e,
                        g,
                        i = (a - k) / s,
                        j = c && !a2 ? c.totalProgress() : i,
                        m = b ? 0 : ((j - Q) / (aE() - ab)) * 1e3 || 0,
                        n = T.utils.clamp(-i, 1 - i, (a0(m / 2) * m) / 0.185),
                        o = i + (!1 === aK.inertia ? 0 : n),
                        p = aK,
                        q = p.onStart,
                        r = p.onInterrupt,
                        t = p.onComplete;
                      if (
                        (aY((e = h(o, bB))) || (e = o),
                        (g = Math.max(0, Math.round(k + e * s))),
                        a <= l && a >= k && g !== a)
                      ) {
                        if (d && !d._initted && d.data <= a0(g - a)) return;
                        (!1 === aK.inertia && (n = e - i),
                          f(
                            g,
                            {
                              duration: U(
                                a0((0.185 * Math.max(a0(o - j), a0(e - j))) / m / 0.05 || 0),
                              ),
                              ease: aK.ease || "power3",
                              data: a0(g - a),
                              onInterrupt: function () {
                                return Z.restart(!0) && r && a_(bB, r);
                              },
                              onComplete: function () {
                                (bB.update(),
                                  (bG = bJ()),
                                  c &&
                                    !a2 &&
                                    (R
                                      ? R.resetTo("totalProgress", e, c._tTime / c._tDur)
                                      : c.progress(e)),
                                  (P = Q = c && !a2 ? c.totalProgress() : bB.progress),
                                  aB && aB(bB),
                                  t && a_(bB, t));
                              },
                            },
                            a,
                            n * s,
                            g - a - n * s,
                          ),
                          q && a_(bB, q, f.tween));
                      }
                    } else bB.isActive && bG !== a && Z.restart(!0);
                  }).pause())),
                an && (bv[an] = bB),
                (ah =
                  (ar = bB.trigger = K(ar || (!0 !== as && as))) &&
                  ar._gsap &&
                  ar._gsap.stRevert) && (ah = ah(bB)),
                (as = !0 === as ? ar : K(as)),
                aW(am) && (am = { targets: ar, className: am }),
                as &&
                  (!1 === at ||
                    at === ba ||
                    (at =
                      (!!at ||
                        !as.parentNode ||
                        !as.parentNode.style ||
                        "flex" !== bd(as.parentNode).display) &&
                      a9),
                  (bB.pin = as),
                  (g = T.core.getCache(as)).spacer
                    ? (t = g.pinState)
                    : (aO &&
                        ((aO = K(aO)) && !aO.nodeType && (aO = aO.current || aO.nativeElement),
                        (g.spacerIsNative = !!aO),
                        aO && (g.spacerState = bX(aO))),
                      (g.spacer = y = aO || W.createElement("div")),
                      y.classList.add("pin-spacer"),
                      an && y.classList.add("pin-spacer-" + an),
                      (g.pinState = t = bX(as))),
                  !1 !== b.force3D && T.set(as, { force3D: !0 }),
                  (bB.spacer = y = g.spacer),
                  (F = (O = bd(as))[at + a1.os2]),
                  (B = T.getProperty(as)),
                  (C = T.quickSetter(as, a1.a, "px")),
                  bU(as, y, O),
                  (x = bX(as))),
                by)
              ) {
                ((q = aZ(by) ? bf(by, bo) : bo),
                  (o = bs("scroller-start", an, a3, a1, q, 0)),
                  (p = bs("scroller-end", an, a3, a1, q, 0, o)),
                  (z = o["offset" + a1.op.d2]));
                var bL = K(A(a3, "content") || a3);
                ((m = this.markerStart = bs("start", an, bL, a1, q, z, 0, aP)),
                  (n = this.markerEnd = bs("end", an, bL, a1, q, z, 0, aP)),
                  aP && (af = T.quickSetter([m, n], a1.a, "px")),
                  bq ||
                    (w.length && !0 === A(a3, "fixedMarkers")) ||
                    (be(bn ? Y : a3),
                    T.set([o, p], { force3D: !0 }),
                    (H = T.quickSetter(o, a1.a, "px")),
                    (N = T.quickSetter(p, a1.a, "px"))));
              }
              if (aP) {
                var bM = aP.vars.onUpdate,
                  bN = aP.vars.onUpdateParams;
                aP.eventCallback("onUpdate", function () {
                  (bB.update(0, 0, 1), bM && bM.apply(aP, bN || []));
                });
              }
              if (
                ((bB.previous = function () {
                  return bu[bu.indexOf(bB) - 1];
                }),
                (bB.next = function () {
                  return bu[bu.indexOf(bB) + 1];
                }),
                (bB.revert = function (a, b) {
                  if (!b) return bB.kill(!0);
                  var d = !1 !== a || !bB.enabled,
                    e = ad;
                  d !== bB.isReverted &&
                    (d &&
                      (($ = Math.max(bJ(), bB.scroll.rec || 0)),
                      (bI = bB.progress),
                      (ac = c && c.progress())),
                    m &&
                      [m, n, o, p].forEach(function (a) {
                        return (a.style.display = d ? "none" : "block");
                      }),
                    d && ((ad = bB), bB.update(d)),
                    !as || (aL && bB.isActive) || (d ? bT(as, y, t) : bU(as, y, bd(as), G)),
                    d || bB.update(d),
                    (ad = e),
                    (bB.isReverted = d));
                }),
                (bB.refresh = function (d, e, g, h) {
                  if ((!ad && bB.enabled) || e) {
                    if (as && d && aG) return void bl(a, "scrollEnd", bC);
                    (!aA && bD && bD(bB),
                      (ad = bB),
                      f.tween && !g && (f.tween.kill(), (f.tween = 0)),
                      R && R.pause(),
                      au &&
                        c &&
                        (c.revert({ kill: !1 }).invalidate(),
                        c.getChildren
                          ? c.getChildren(!0, !0, !1).forEach(function (a) {
                              return a.vars.immediateRender && a.render(0, !0, !0);
                            })
                          : c.vars.immediateRender && c.render(0, !0, !0)),
                      bB.isReverted || bB.revert(!0, !0),
                      (bB._subPinOffset = !1));
                    var q,
                      v,
                      w,
                      z,
                      A,
                      C,
                      F,
                      H,
                      N,
                      O,
                      P,
                      Q,
                      S,
                      U = bE(),
                      V = bF(),
                      _ = aP ? aP.duration() : aU(a3, a1),
                      aa = s <= 0.01 || !s,
                      ab = 0,
                      ae = h || 0,
                      af = aZ(g) ? g.end : b.end,
                      ag = b.endTrigger || ar,
                      ah = aZ(g)
                        ? g.start
                        : b.start || (0 !== b.start && ar ? (as ? "0 0" : "0 100%") : 0),
                      ai = (bB.pinnedContainer = b.pinnedContainer && K(b.pinnedContainer, bB)),
                      aj = (ar && Math.max(0, bu.indexOf(bB))) || 0,
                      ak = aj;
                    for (
                      by && aZ(g) && ((Q = T.getProperty(o, a1.p)), (S = T.getProperty(p, a1.p)));
                      ak-- > 0;
                    )
                      ((C = bu[ak]).end || C.refresh(0, 1) || (ad = bB),
                        (F = C.pin) &&
                          (F === ar || F === as || F === ai) &&
                          !C.isReverted &&
                          (O || (O = []), O.unshift(C), C.revert(!0, !0)),
                        C !== bu[ak] && (aj--, ak--));
                    for (
                      aX(ah) && (ah = ah(bB)),
                        k =
                          b$(
                            (ah = aI(ah, "start", bB)),
                            ar,
                            U,
                            a1,
                            bJ(),
                            m,
                            o,
                            bB,
                            V,
                            bA,
                            bq,
                            _,
                            aP,
                            bB._startClamp && "_startClamp",
                          ) || (as ? -0.001 : 0),
                        aX(af) && (af = af(bB)),
                        aW(af) &&
                          !af.indexOf("+=") &&
                          (~af.indexOf(" ")
                            ? (af = (aW(ah) ? ah.split(" ")[0] : "") + af)
                            : ((ab = br(af.substr(2), U)),
                              (af = aW(ah)
                                ? ah
                                : (aP
                                    ? T.utils.mapRange(
                                        0,
                                        aP.duration(),
                                        aP.scrollTrigger.start,
                                        aP.scrollTrigger.end,
                                        k,
                                      )
                                    : k) + ab),
                              (ag = ar))),
                        af = aI(af, "end", bB),
                        l =
                          Math.max(
                            k,
                            b$(
                              af || (ag ? "100% 0" : _),
                              ag,
                              U,
                              a1,
                              bJ() + ab,
                              n,
                              p,
                              bB,
                              V,
                              bA,
                              bq,
                              _,
                              aP,
                              bB._endClamp && "_endClamp",
                            ),
                          ) || -0.001,
                        ab = 0,
                        ak = aj;
                      ak--;
                    )
                      (F = (C = bu[ak] || {}).pin) &&
                        C.start - C._pinPush <= k &&
                        !aP &&
                        C.end > 0 &&
                        ((q = C.end - (bB._startClamp ? Math.max(0, C.start) : C.start)),
                        ((F === ar && C.start - C._pinPush < k) || F === ai) &&
                          isNaN(ah) &&
                          (ab += q * (1 - C.progress)),
                        F === as && (ae += q));
                    if (
                      ((k += ab),
                      (l += ab),
                      bB._startClamp && (bB._startClamp += ab),
                      bB._endClamp &&
                        !aA &&
                        ((bB._endClamp = l || -0.001), (l = Math.min(l, aU(a3, a1)))),
                      (s = l - k || ((k -= 0.01) && 0.001)),
                      aa && (bI = T.utils.clamp(0, 1, T.utils.normalize(k, l, $))),
                      (bB._pinPush = ae),
                      m &&
                        ab &&
                        (((q = {})[a1.a] = "+=" + ab),
                        ai && (q[a1.p] = "-=" + bJ()),
                        T.set([m, n], q)),
                      as && !(ax && bB.end >= aU(a3, a1)))
                    )
                      ((q = bd(as)),
                        (z = a1 === J),
                        (w = bJ()),
                        (D = parseFloat(B(a1.a)) + ae),
                        !_ &&
                          l > 1 &&
                          ((P = {
                            style: (P = (bn ? W.scrollingElement || X : a3).style),
                            value: P["overflow" + a1.a.toUpperCase()],
                          }),
                          bn &&
                            "scroll" !== bd(Y)["overflow" + a1.a.toUpperCase()] &&
                            (P.style["overflow" + a1.a.toUpperCase()] = "scroll")),
                        bU(as, y, q),
                        (x = bX(as)),
                        (v = bg(as, !0)),
                        (H = bq && M(a3, z ? I : J)()),
                        at
                          ? (((G = [at + a1.os2, s + ae + "px"]).t = y),
                            (ak = at === a9 ? bh(as, a1) + s + ae : 0) &&
                              (G.push(a1.d, ak + "px"),
                              "auto" !== y.style.flexBasis && (y.style.flexBasis = ak + "px")),
                            bW(G),
                            ai &&
                              bu.forEach(function (a) {
                                a.pin === ai && !1 !== a.vars.pinSpacing && (a._subPinOffset = !0);
                              }),
                            bq && bJ($))
                          : (ak = bh(as, a1)) &&
                            "auto" !== y.style.flexBasis &&
                            (y.style.flexBasis = ak + "px"),
                        bq &&
                          (((A = {
                            top: v.top + (z ? w - k : H) + "px",
                            left: v.left + (z ? H : w - k) + "px",
                            boxSizing: "border-box",
                            position: "fixed",
                          })[a4] = A["max" + bb] =
                            Math.ceil(v.width) + "px"),
                          (A[a5] = A["max" + bc] = Math.ceil(v.height) + "px"),
                          (A[ba] = A[ba + "Top"] = A[ba + a6] = A[ba + a8] = A[ba + a7] = "0"),
                          (A[a9] = q[a9]),
                          (A[a9 + "Top"] = q[a9 + "Top"]),
                          (A[a9 + a6] = q[a9 + a6]),
                          (A[a9 + a8] = q[a9 + a8]),
                          (A[a9 + a7] = q[a9 + a7]),
                          (u = bY(t, A, aL)),
                          aA && bJ(0)),
                        c
                          ? ((N = c._initted),
                            al(1),
                            c.render(c.duration(), !0, !0),
                            (E = B(a1.a) - D + s + ae),
                            (L = Math.abs(s - E) > 1),
                            bq && L && u.splice(u.length - 2, 2),
                            c.render(0, !0, !0),
                            N || c.invalidate(!0),
                            c.parent || c.totalTime(c.totalTime()),
                            al(0))
                          : (E = s),
                        P &&
                          (P.value
                            ? (P.style["overflow" + a1.a.toUpperCase()] = P.value)
                            : P.style.removeProperty("overflow-" + a1.a)));
                    else if (ar && bJ() && !aP)
                      for (v = ar.parentNode; v && v !== Y;)
                        (v._pinOffset && ((k -= v._pinOffset), (l -= v._pinOffset)),
                          (v = v.parentNode));
                    (O &&
                      O.forEach(function (a) {
                        return a.revert(!1, !0);
                      }),
                      (bB.start = k),
                      (bB.end = l),
                      (i = j = aA ? $ : bJ()),
                      aP || aA || aw || (i < $ && bJ($), (bB.scroll.rec = 0)),
                      bB.revert(!1, !0),
                      (bH = aE()),
                      Z && ((bG = -1), Z.restart(!0)),
                      (ad = 0),
                      c &&
                        a2 &&
                        (c._initted || ac) &&
                        c.progress() !== ac &&
                        c.progress(ac || 0, !0).render(c.time(), !0, !0),
                      (aa || bI !== bB.progress || aP || au || (c && !c._initted)) &&
                        (c &&
                          !a2 &&
                          (c._initted || bI || !1 !== c.vars.immediateRender) &&
                          c.totalProgress(
                            aP && k < -0.001 && !bI ? T.utils.normalize(k, l, 0) : bI,
                            !0,
                          ),
                        (bB.progress = aa || (i - k) / s === bI ? 0 : bI)),
                      as && at && (y._pinOffset = Math.round(bB.progress * E)),
                      R && R.invalidate(),
                      isNaN(Q) ||
                        ((Q -= T.getProperty(o, a1.p)),
                        (S -= T.getProperty(p, a1.p)),
                        b2(o, a1, Q),
                        b2(m, a1, Q - (h || 0)),
                        b2(p, a1, S),
                        b2(n, a1, S - (h || 0))),
                      aa && !aA && bB.update(),
                      !ap || aA || r || ((r = !0), ap(bB), (r = !1)));
                  }
                }),
                (bB.getVelocity = function () {
                  return ((bJ() - j) / (aE() - ab)) * 1e3 || 0;
                }),
                (bB.endAnimation = function () {
                  (a$(bB.callbackAnimation),
                    c &&
                      (R
                        ? R.progress(1)
                        : c.paused()
                          ? a2 || a$(c, bB.direction < 0, 1)
                          : a$(c, c.reversed())));
                }),
                (bB.labelToScroll = function (a) {
                  return (
                    (c &&
                      c.labels &&
                      (k || bB.refresh() || k) + (c.labels[a] / c.duration()) * s) ||
                    0
                  );
                }),
                (bB.getTrailing = function (a) {
                  var b = bu.indexOf(bB),
                    c = bB.direction > 0 ? bu.slice(0, b).reverse() : bu.slice(b + 1);
                  return (
                    aW(a)
                      ? c.filter(function (b) {
                          return b.vars.preventOverlaps === a;
                        })
                      : c
                  ).filter(function (a) {
                    return bB.direction > 0 ? a.end <= k : a.start >= l;
                  });
                }),
                (bB.update = function (a, b, d) {
                  if (!aP || d || a) {
                    var e,
                      g,
                      h,
                      m,
                      n,
                      p,
                      q,
                      r = !0 === aA ? $ : bB.scroll(),
                      t = a ? 0 : (r - k) / s,
                      v = t < 0 ? 0 : t > 1 ? 1 : t || 0,
                      w = bB.progress;
                    if (
                      (b &&
                        ((j = i),
                        (i = aP ? bJ() : r),
                        aK && ((Q = P), (P = c && !a2 ? c.totalProgress() : v))),
                      av &&
                        as &&
                        !ad &&
                        !aD &&
                        aG &&
                        (!v && k < r + ((r - j) / (aE() - ab)) * av
                          ? (v = 1e-4)
                          : 1 === v && l > r + ((r - j) / (aE() - ab)) * av && (v = 0.9999)),
                      v !== w && bB.enabled)
                    ) {
                      if (
                        ((m =
                          (n = (e = bB.isActive = !!v && v < 1) != (!!w && w < 1)) || !!v != !!w),
                        (bB.direction = v > w ? 1 : -1),
                        (bB.progress = v),
                        m &&
                          !ad &&
                          ((g = v && !w ? 0 : 1 === v ? 1 : 1 === w ? 2 : 3),
                          a2 &&
                            ((h = (!n && "none" !== bw[g + 1] && bw[g + 1]) || bw[g]),
                            (q = c && ("complete" === h || "reset" === h || h in c)))),
                        aV &&
                          (n || q) &&
                          (q || aq || !c) &&
                          (aX(aV)
                            ? aV(bB)
                            : bB.getTrailing(aV).forEach(function (a) {
                                return a.endAnimation();
                              })),
                        !a2 &&
                          (!R || ad || aD
                            ? c && c.totalProgress(v, !!(ad && (bH || a)))
                            : (R._dp._time - R._start !== R._time &&
                                R.render(R._dp._time - R._start),
                              R.resetTo
                                ? R.resetTo("totalProgress", v, c._tTime / c._tDur)
                                : ((R.vars.totalProgress = v), R.invalidate().restart()))),
                        as)
                      )
                        if ((a && at && (y.style[at + a1.os2] = F), bq)) {
                          if (m) {
                            if (((p = !a && v > w && l + 1 > r && r + 1 >= aU(a3, a1)), aL))
                              if (!a && (e || p)) {
                                var z = bg(as, !0),
                                  A = r - k;
                                b0(
                                  as,
                                  Y,
                                  z.top + (a1 === J ? A : 0) + "px",
                                  z.left + (a1 === J ? 0 : A) + "px",
                                );
                              } else b0(as, y);
                            (bW(e || p ? u : x),
                              (L && v < 1 && e) || C(D + (1 !== v || p ? 0 : E)));
                          }
                        } else C(aN(D + E * v));
                      (!aK || f.tween || ad || aD || Z.restart(!0),
                        am &&
                          (n || (aF && v && (v < 1 || !ay))) &&
                          _(am.targets).forEach(function (a) {
                            return a.classList[e || aF ? "add" : "remove"](am.className);
                          }),
                        !aj || a2 || a || aj(bB),
                        m && !ad
                          ? (a2 &&
                              (q &&
                                ("complete" === h
                                  ? c.pause().totalProgress(1)
                                  : "reset" === h
                                    ? c.restart(!0).pause()
                                    : "restart" === h
                                      ? c.restart(!0)
                                      : c[h]()),
                              aj && aj(bB)),
                            (n || !ay) &&
                              (ao && n && a_(bB, ao),
                              bt[g] && a_(bB, bt[g]),
                              aF && (1 === v ? bB.kill(!1, 1) : (bt[g] = 0)),
                              !n && bt[(g = 1 === v ? 1 : 3)] && a_(bB, bt[g])),
                            aR &&
                              !e &&
                              Math.abs(bB.getVelocity()) > (aY(aR) ? aR : 2500) &&
                              (a$(bB.callbackAnimation),
                              R ? R.progress(1) : a$(c, "reverse" === h ? 1 : !v, 1)))
                          : a2 && aj && !ad && aj(bB));
                    }
                    if (N) {
                      var B = aP ? (r / aP.duration()) * (aP._caScrollDist || 0) : r;
                      (H(B + +!!o._isFlipped), N(B));
                    }
                    af && af((-r / aP.duration()) * (aP._caScrollDist || 0));
                  }
                }),
                (bB.enable = function (b, c) {
                  bB.enabled ||
                    ((bB.enabled = !0),
                    bl(a3, "resize", bz),
                    bn || bl(a3, "scroll", bx),
                    bD && bl(a, "refreshInit", bD),
                    !1 !== b && ((bB.progress = bI = 0), (i = j = bG = bJ())),
                    !1 !== c && bB.refresh());
                }),
                (bB.getTween = function (a) {
                  return a && f ? f.tween : R;
                }),
                (bB.setPositions = function (a, b, c, d) {
                  if (aP) {
                    var e = aP.scrollTrigger,
                      f = aP.duration(),
                      g = e.end - e.start;
                    ((a = e.start + (g * a) / f), (b = e.start + (g * b) / f));
                  }
                  (bB.refresh(
                    !1,
                    !1,
                    { start: aJ(a, c && !!bB._startClamp), end: aJ(b, c && !!bB._endClamp) },
                    d,
                  ),
                    bB.update());
                }),
                (bB.adjustPinSpacing = function (a) {
                  if (G && a) {
                    var b = G.indexOf(a1.d) + 1;
                    ((G[b] = parseFloat(G[b]) + a + "px"),
                      (G[1] = parseFloat(G[1]) + a + "px"),
                      bW(G));
                  }
                }),
                (bB.disable = function (b, c) {
                  if (
                    (!1 !== b && bB.revert(!0, !0),
                    bB.enabled &&
                      ((bB.enabled = bB.isActive = !1),
                      c || (R && R.pause()),
                      ($ = 0),
                      g && (g.uncache = 1),
                      bD && bm(a, "refreshInit", bD),
                      Z && (Z.pause(), f.tween && f.tween.kill() && (f.tween = 0)),
                      !bn))
                  ) {
                    for (var d = bu.length; d--;) if (bu[d].scroller === a3 && bu[d] !== bB) return;
                    (bm(a3, "resize", bz), bn || bm(a3, "scroll", bx));
                  }
                }),
                (bB.kill = function (a, d) {
                  (bB.disable(a, d), R && !d && R.kill(), an && delete bv[an]);
                  var e = bu.indexOf(bB);
                  (e >= 0 && bu.splice(e, 1),
                    e === ag && bP > 0 && ag--,
                    (e = 0),
                    bu.forEach(function (a) {
                      return a.scroller === bB.scroller && (e = 1);
                    }),
                    e || aA || aw || (bB.scroll.rec = 0),
                    c && ((c.scrollTrigger = null), a && c.revert({ kill: !1 }), d || c.kill()),
                    m &&
                      [m, n, o, p].forEach(function (a) {
                        return a.parentNode && a.parentNode.removeChild(a);
                      }),
                    aC === bB && (aC = 0),
                    as &&
                      (g && (g.uncache = 1),
                      (e = 0),
                      bu.forEach(function (a) {
                        return a.pin === as && e++;
                      }),
                      e || (g.spacer = 0)),
                    b.onKill && b.onKill(bB));
                }),
                bu.push(bB),
                bB.enable(!1, !1),
                ah && ah(bB),
                c && c.add && !s)
              ) {
                var bO = bB.update;
                ((bB.update = function () {
                  ((bB.update = bO), v.cache++, k || l || bB.refresh());
                }),
                  T.delayedCall(0.01, bB.update),
                  (s = 0.01),
                  (k = l = 0));
              } else bB.refresh();
              as && bK();
            }),
            (a.register = function (b) {
              return (U || ((T = b || aP()), aO() && window.document && a.enable(), (U = aH)), U);
            }),
            (a.defaults = function (a) {
              if (a) for (var b in a) bp[b] = a[b];
              return bp;
            }),
            (a.disable = function (a, b) {
              ((aH = 0),
                bu.forEach(function (c) {
                  return c[b ? "kill" : "disable"](a);
                }),
                bm(V, "wheel", bx),
                bm(W, "scroll", bx),
                clearInterval(ac),
                bm(W, "touchcancel", aM),
                bm(Y, "touchstart", aM),
                bk(bm, W, "pointerdown,touchstart,mousedown", aK),
                bk(bm, W, "pointerup,touchend,mouseup", aL),
                $.kill(),
                aV(bm));
              for (var c = 0; c < v.length; c += 3)
                (bn(bm, v[c], v[c + 1]), bn(bm, v[c], v[c + 2]));
            }),
            (a.enable = function () {
              if (((V = window), (X = (W = document).documentElement), (Y = W.body), T))
                if (
                  ((_ = T.utils.toArray),
                  (aa = T.utils.clamp),
                  (as = T.core.context || aM),
                  (al = T.core.suppressOverwrites || aM),
                  (at = V.history.scrollRestoration || "auto"),
                  (bO = V.pageYOffset || 0),
                  T.core.globals("ScrollTrigger", a),
                  Y)
                ) {
                  ((aH = 1),
                    ((au = document.createElement("div")).style.height = "100vh"),
                    (au.style.position = "absolute"),
                    bL(),
                    (function a() {
                      return aH && requestAnimationFrame(a);
                    })(),
                    S.register(T),
                    (a.isTouch = S.isTouch),
                    (ar = S.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
                    (ao = 1 === S.isTouch),
                    bl(V, "wheel", bx),
                    (Z = [V, W, X, Y]),
                    T.matchMedia
                      ? ((a.matchMedia = function (a) {
                          var b,
                            c = T.matchMedia();
                          for (b in a) c.add(b, a[b]);
                          return c;
                        }),
                        T.addEventListener("matchMediaInit", function () {
                          (bG(), bH());
                        }),
                        T.addEventListener("matchMediaRevert", function () {
                          return bF();
                        }),
                        T.addEventListener("matchMedia", function () {
                          (bN(0, 1), bD("matchMedia"));
                        }),
                        T.matchMedia().add("(orientation: portrait)", function () {
                          return (by(), by);
                        }))
                      : console.warn("Requires GSAP 3.11.0 or later"),
                    by(),
                    bl(W, "scroll", bx));
                  var b,
                    c,
                    d = Y.hasAttribute("style"),
                    e = Y.style,
                    f = e.borderTopStyle,
                    g = T.core.Animation.prototype;
                  for (
                    g.revert ||
                      Object.defineProperty(g, "revert", {
                        value: function () {
                          return this.time(-0.01, !0);
                        },
                      }),
                      e.borderTopStyle = "solid",
                      J.m = Math.round((b = bg(Y)).top + J.sc()) || 0,
                      I.m = Math.round(b.left + I.sc()) || 0,
                      f ? (e.borderTopStyle = f) : e.removeProperty("border-top-style"),
                      d || (Y.setAttribute("style", ""), Y.removeAttribute("style")),
                      ac = setInterval(bw, 250),
                      T.delayedCall(0.5, function () {
                        return (aD = 0);
                      }),
                      bl(W, "touchcancel", aM),
                      bl(Y, "touchstart", aM),
                      bk(bl, W, "pointerdown,touchstart,mousedown", aK),
                      bk(bl, W, "pointerup,touchend,mouseup", aL),
                      af = T.utils.checkPrefix("transform"),
                      bS.push(af),
                      U = aE(),
                      $ = T.delayedCall(0.2, bN).pause(),
                      aj = [
                        W,
                        "visibilitychange",
                        function () {
                          var a = V.innerWidth,
                            b = V.innerHeight;
                          W.hidden ? ((ah = a), (ai = b)) : (ah !== a || ai !== b) && bz();
                        },
                        W,
                        "DOMContentLoaded",
                        bN,
                        V,
                        "load",
                        bN,
                        V,
                        "resize",
                        bz,
                      ],
                      aV(bl),
                      bu.forEach(function (a) {
                        return a.enable(0, 1);
                      }),
                      c = 0;
                    c < v.length;
                    c += 3
                  )
                    (bn(bm, v[c], v[c + 1]), bn(bm, v[c], v[c + 2]));
                } else
                  W &&
                    W.addEventListener("DOMContentLoaded", function b() {
                      (a.enable(), W.removeEventListener("DOMContentLoaded", b));
                    });
            }),
            (a.config = function (b) {
              "limitCallbacks" in b && (ay = !!b.limitCallbacks);
              var c = b.syncInterval;
              ((c && clearInterval(ac)) || ((ac = c) && setInterval(bw, c)),
                "ignoreMobileResize" in b && (ao = 1 === a.isTouch && b.ignoreMobileResize),
                "autoRefreshEvents" in b &&
                  (aV(bm) || aV(bl, b.autoRefreshEvents || "none"),
                  (am = -1 === (b.autoRefreshEvents + "").indexOf("resize"))));
            }),
            (a.scrollerProxy = function (a, b) {
              var c = K(a),
                d = v.indexOf(c),
                e = aQ(c);
              (~d && v.splice(d, e ? 6 : 2),
                b && (e ? w.unshift(V, b, Y, b, X, b) : w.unshift(c, b)));
            }),
            (a.clearMatchMedia = function (a) {
              bu.forEach(function (b) {
                return b._ctx && b._ctx.query === a && b._ctx.kill(!0, !0);
              });
            }),
            (a.isInViewport = function (a, b, c) {
              var d = (aW(a) ? K(a) : a).getBoundingClientRect(),
                e = d[c ? a4 : a5] * b || 0;
              return c
                ? d.right - e > 0 && d.left + e < V.innerWidth
                : d.bottom - e > 0 && d.top + e < V.innerHeight;
            }),
            (a.positionInViewport = function (a, b, c) {
              aW(a) && (a = K(a));
              var d = a.getBoundingClientRect(),
                e = d[c ? a4 : a5],
                f =
                  null == b
                    ? e / 2
                    : b in bq
                      ? bq[b] * e
                      : ~b.indexOf("%")
                        ? (parseFloat(b) * e) / 100
                        : parseFloat(b) || 0;
              return c ? (d.left + f) / V.innerWidth : (d.top + f) / V.innerHeight;
            }),
            (a.killAll = function (a) {
              if (
                (bu.slice(0).forEach(function (a) {
                  return "ScrollSmoother" !== a.vars.id && a.kill();
                }),
                !0 !== a)
              ) {
                var b = bA.killAll || [];
                ((bA = {}),
                  b.forEach(function (a) {
                    return a();
                  }));
              }
            }),
            a
          );
        })();
      ((b4.version = "3.15.1"),
        (b4.saveStyles = function (a) {
          return a
            ? _(a).forEach(function (a) {
                if (a && a.style) {
                  var b = bE.indexOf(a);
                  (b >= 0 && bE.splice(b, 5),
                    bE.push(
                      a,
                      a.style.cssText,
                      a.getBBox && a.getAttribute("transform"),
                      T.core.getCache(a),
                      as(),
                    ));
                }
              })
            : bE;
        }),
        (b4.revert = function (a, b) {
          return bH(!a, b);
        }),
        (b4.create = function (a, b) {
          return new b4(a, b);
        }),
        (b4.refresh = function (a) {
          return a ? bz(!0) : (U || b4.register()) && bN(!0);
        }),
        (b4.update = function (a) {
          return ++v.cache && bQ(2 * (!0 === a));
        }),
        (b4.clearScrollMemory = bI),
        (b4.maxScroll = function (a, b) {
          return aU(a, b ? I : J);
        }),
        (b4.getScrollFunc = function (a, b) {
          return M(K(a), b ? I : J);
        }),
        (b4.getById = function (a) {
          return bv[a];
        }),
        (b4.getAll = function () {
          return bu.filter(function (a) {
            return "ScrollSmoother" !== a.vars.id;
          });
        }),
        (b4.isScrolling = function () {
          return !!aG;
        }),
        (b4.snapDirectional = bj),
        (b4.addEventListener = function (a, b) {
          var c = bA[a] || (bA[a] = []);
          ~c.indexOf(b) || c.push(b);
        }),
        (b4.removeEventListener = function (a, b) {
          var c = bA[a],
            d = c && c.indexOf(b);
          d >= 0 && c.splice(d, 1);
        }),
        (b4.batch = function (a, b) {
          var c,
            d = [],
            e = {},
            f = b.interval || 0.016,
            g = b.batchMax || 1e9,
            h = function (a, b) {
              var c = [],
                d = [],
                e = T.delayedCall(f, function () {
                  (b(c, d), (c = []), (d = []));
                }).pause();
              return function (a) {
                (c.length || e.restart(!0),
                  c.push(a.trigger),
                  d.push(a),
                  g <= c.length && e.progress(1));
              };
            };
          for (c in b)
            e[c] = "on" === c.substr(0, 2) && aX(b[c]) && "onRefreshInit" !== c ? h(c, b[c]) : b[c];
          return (
            aX(g) &&
              ((g = g()),
              bl(b4, "refresh", function () {
                return (g = b.batchMax());
              })),
            _(a).forEach(function (a) {
              var b = {};
              for (c in e) b[c] = e[c];
              ((b.trigger = a), d.push(b4.create(b)));
            }),
            d
          );
        }));
      var b5,
        b6 = function (a, b, c, d) {
          return (
            b > d ? a(d) : b < 0 && a(0),
            c > d ? (d - b) / (c - b) : c < 0 ? b / (b - c) : 1
          );
        },
        b7 = function a(b, c) {
          (!0 === c
            ? b.style.removeProperty("touch-action")
            : (b.style.touchAction =
                !0 === c ? "auto" : c ? "pan-" + c + (S.isTouch ? " pinch-zoom" : "") : "none"),
            b === X && a(Y, c));
        },
        b8 = { auto: 1, scroll: 1 },
        b9 = function (a) {
          var b,
            c = a.event,
            d = a.target,
            e = a.axis,
            f = (c.changedTouches ? c.changedTouches[0] : c).target,
            g = f._gsap || T.core.getCache(f),
            h = aE();
          if (!g._isScrollT || h - g._isScrollT > 2e3) {
            for (
              ;
              f &&
              f !== Y &&
              ((f.scrollHeight <= f.clientHeight && f.scrollWidth <= f.clientWidth) ||
                !(b8[(b = bd(f)).overflowY] || b8[b.overflowX]));
            )
              f = f.parentNode;
            ((g._isScroll =
              f && f !== d && !aQ(f) && (b8[(b = bd(f)).overflowY] || b8[b.overflowX])),
              (g._isScrollT = h));
          }
          (g._isScroll || "x" === e) && (c.stopPropagation(), (c._gsapAllow = !0));
        },
        ca = function (a, b, c, d) {
          return S.create({
            target: a,
            capture: !0,
            debounce: !1,
            lockAxis: !0,
            type: b,
            onWheel: (d = d && b9),
            onPress: d,
            onDrag: d,
            onScroll: d,
            onEnable: function () {
              return c && bl(W, S.eventTypes[0], cc, !1, !0);
            },
            onDisable: function () {
              return bm(W, S.eventTypes[0], cc, !0);
            },
          });
        },
        cb = /(input|label|select|textarea)/i,
        cc = function (a) {
          var b = cb.test(a.target.tagName);
          (b || b5) && ((a._gsapAllow = !0), (b5 = b));
        },
        cd = function (a) {
          (aZ(a) || (a = {}),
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
            o = K(a.target) || X,
            p = T.core.globals().ScrollSmoother,
            q = p && p.get(),
            r =
              ar &&
              ((a.content && K(a.content)) ||
                (q && !1 !== a.content && !q.smooth() && q.content())),
            s = M(o, J),
            t = M(o, I),
            u = 1,
            w =
              (S.isTouch && V.visualViewport
                ? V.visualViewport.scale * V.visualViewport.width
                : V.outerWidth) / V.innerWidth,
            x = 0,
            y = aX(l)
              ? function () {
                  return l(b);
                }
              : function () {
                  return l || 2.8;
                },
            z = ca(o, a.type, !0, m),
            A = function () {
              return (e = !1);
            },
            B = aM,
            C = aM,
            D = function () {
              ((c = aU(o, J)), (C = aa(+!!ar, c)), k && (B = aa(0, aU(o, I))), (d = bJ));
            },
            E = function () {
              ((r._gsap.y = aN(parseFloat(r._gsap.y) + s.offset) + "px"),
                (r.style.transform =
                  "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
                  parseFloat(r._gsap.y) +
                  ", 0, 1)"),
                (s.offset = s.cacheID = 0));
            },
            F = function () {
              if (e) {
                requestAnimationFrame(A);
                var a = aN(b.deltaY / 2),
                  c = C(s.v - a);
                if (r && c !== s.v + s.offset) {
                  s.offset = c - s.v;
                  var d = aN((parseFloat(r && r._gsap.y) || 0) - s.offset);
                  ((r.style.transform =
                    "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + d + ", 0, 1)"),
                    (r._gsap.y = d + "px"),
                    (s.cacheID = v.cache),
                    bQ());
                }
                return !0;
              }
              (s.offset && E(), (e = !0));
            },
            G = function () {
              (D(),
                f.isActive() &&
                  f.vars.scrollY > c &&
                  (s() > c ? f.progress(1) && s(c) : f.resetTo("scrollY", c)));
            };
          return (
            r && T.set(r, { y: "+=0" }),
            (a.ignoreCheck = function (a) {
              return (
                (ar && "touchmove" === a.type && F()) ||
                (u > 1.05 && "touchstart" !== a.type) ||
                b.isGesturing ||
                (a.touches && a.touches.length > 1)
              );
            }),
            (a.onPress = function () {
              e = !1;
              var a = u;
              ((u = aN(((V.visualViewport && V.visualViewport.scale) || 1) / w)),
                f.pause(),
                a !== u && b7(o, u > 1.01 || (!k && "x")),
                (g = t()),
                (h = s()),
                D(),
                (d = bJ));
            }),
            (a.onRelease = a.onGestureStart =
              function (a, b) {
                if ((s.offset && E(), b)) {
                  v.cache++;
                  var d,
                    e,
                    g = y();
                  (k &&
                    ((e = (d = t()) + -(0.05 * g * a.velocityX) / 0.227),
                    (g *= b6(t, d, e, aU(o, I))),
                    (f.vars.scrollX = B(e))),
                    (e = (d = s()) + -(0.05 * g * a.velocityY) / 0.227),
                    (g *= b6(s, d, e, aU(o, J))),
                    (f.vars.scrollY = C(e)),
                    f.invalidate().duration(g).play(0.01),
                    ((ar && f.vars.scrollY >= c) || d >= c - 1) &&
                      T.to({}, { onUpdate: G, duration: g }));
                } else i.restart(!0);
                n && n(a);
              }),
            (a.onWheel = function () {
              (f._ts && f.pause(), aE() - x > 1e3 && ((d = 0), (x = aE())));
            }),
            (a.onChange = function (a, b, c, e, f) {
              if (
                (bJ !== d && D(),
                b && k && t(B(e[2] === b ? g + (a.startX - a.x) : t() + b - e[1])),
                c)
              ) {
                s.offset && E();
                var i = f[2] === c,
                  j = i ? h + a.startY - a.y : s() + c - f[1],
                  l = C(j);
                (i && j !== l && (h += l - j), s(l));
              }
              (c || b) && bQ();
            }),
            (a.onEnable = function () {
              (b7(o, !k && "x"),
                b4.addEventListener("refresh", G),
                bl(V, "resize", G),
                s.smooth && ((s.target.style.scrollBehavior = "auto"), (s.smooth = t.smooth = !1)),
                z.enable());
            }),
            (a.onDisable = function () {
              (b7(o, !0), bm(V, "resize", G), b4.removeEventListener("refresh", G), z.kill());
            }),
            (a.lockAxis = !1 !== a.lockAxis),
            ((b = new S(a)).iOS = ar),
            ar && !s() && s(1),
            ar && T.ticker.add(aM),
            (i = b._dc),
            (f = T.to(b, {
              ease: "power4",
              paused: !0,
              inherit: !1,
              scrollX: k ? "+=0.1" : "+=0",
              scrollY: "+=0.1",
              modifiers: {
                scrollY: b1(s, s(), function () {
                  return f.pause();
                }),
              },
              onUpdate: bQ,
              onComplete: i.vars.onComplete,
            })),
            b
          );
        };
      ((b4.sort = function (a) {
        if (aX(a)) return bu.sort(a);
        var b = V.pageYOffset || 0;
        return (
          b4.getAll().forEach(function (a) {
            return (a._sortY = a.trigger
              ? b + a.trigger.getBoundingClientRect().top
              : a.start + V.innerHeight);
          }),
          bu.sort(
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
        (b4.observe = function (a) {
          return new S(a);
        }),
        (b4.normalizeScroll = function (a) {
          if (void 0 === a) return an;
          if (!0 === a && an) return an.enable();
          if (!1 === a) {
            (an && an.kill(), (an = a));
            return;
          }
          var b = a instanceof S ? a : cd(a);
          return (an && an.target === b.target && an.kill(), aQ(b.target) && (an = b), b);
        }),
        (b4.core = {
          _getVelocityProp: N,
          _inputObserver: ca,
          _scrollers: v,
          _proxies: w,
          bridge: {
            ss: function () {
              (aG || bD("scrollStart"), (aG = aE()));
            },
            ref: function () {
              return ad;
            },
          },
        }),
        aP() && T.registerPlugin(b4));
      var ce = "1.3.30";
      function cf(a, b, c) {
        return Math.max(a, Math.min(b, c));
      }
      var cg = class {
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
              let c = cf(0, this.currentTime / this.duration, 1),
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
        ch = class {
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
        ci = class {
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
      let cj = 100 / 6,
        ck = { passive: !1 };
      function cl(a, b) {
        return 1 === a ? cj : 2 === a ? b : 1;
      }
      var cm = class {
        element;
        options;
        touchStart = { x: 0, y: 0 };
        lastDelta = { x: 0, y: 0 };
        window = { width: 0, height: 0 };
        emitter = new ci();
        constructor(a, b = { wheelMultiplier: 1, touchMultiplier: 1 }) {
          ((this.element = a),
            (this.options = b),
            window.addEventListener("resize", this.onWindowResize),
            this.onWindowResize(),
            this.element.addEventListener("wheel", this.onWheel, ck),
            this.element.addEventListener("touchstart", this.onTouchStart, ck),
            this.element.addEventListener("touchmove", this.onTouchMove, ck),
            this.element.addEventListener("touchend", this.onTouchEnd, ck));
        }
        on(a, b) {
          return this.emitter.on(a, b);
        }
        destroy() {
          (this.emitter.destroy(),
            window.removeEventListener("resize", this.onWindowResize),
            this.element.removeEventListener("wheel", this.onWheel, ck),
            this.element.removeEventListener("touchstart", this.onTouchStart, ck),
            this.element.removeEventListener("touchmove", this.onTouchMove, ck),
            this.element.removeEventListener("touchend", this.onTouchEnd, ck));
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
            e = cl(d, this.window.width),
            f = cl(d, this.window.height);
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
      let cn = (a) => Math.min(1, 1.001 - 2 ** (-10 * a)),
        co = new WeakMap();
      var cp = class a {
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
          animate = new cg();
          emitter = new ci();
          dimensions;
          virtualScroll;
          static get(a) {
            return co.get(a);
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
            ((window.lenisVersion = ce),
              window.lenis || (window.lenis = {}),
              (window.lenis.version = ce),
              "horizontal" === l && (window.lenis.horizontal = !0),
              !0 === e && (window.lenis.touch = !0),
              (this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent)),
              (a && a !== document.documentElement) || (a = window),
              "number" == typeof h && "function" != typeof i
                ? (i = cn)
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
              (this.dimensions = new ch(a, b, { autoResize: p })),
              this.updateClassName(),
              (this.targetScroll = this.animatedScroll = this.actualScroll),
              this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
              this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, { capture: !0 }),
              (this.options.anchors || this.options.stopInertiaOnNavigate) &&
                this.options.wrapper.addEventListener("click", this.onClick),
              this.options.wrapper.addEventListener("pointerdown", this.onPointerDown),
              (this.virtualScroll = new cm(c, { touchMultiplier: n, wheelMultiplier: o })),
              this.virtualScroll.on("scroll", this.onVirtualScroll),
              this.options.autoToggle &&
                (this.checkOverflow(),
                this.rootElement.addEventListener("transitionend", this.onTransitionEnd)),
              co.set(this.rootElement, this));
          }
          destroy() {
            for (let a of this.nestedInstances) a.destroy();
            (this.nestedInstances.clear(),
              co.get(this.rootElement) === this && co.delete(this.rootElement),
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
              } else m = cf(0, m, this.limit);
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
                  ? (h = cn)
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
              co.has(a) ||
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
        cq = a.i(96923);
      function cr() {
        let [a, c] = (0, d.useState)(!0),
          [f, g] = (0, d.useState)(0);
        return ((0, d.useEffect)(() => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            let a = () => {
              (g(100), c(!1), e.f.ticker.remove(a));
            };
            return (e.f.ticker.add(a), () => e.f.ticker.remove(a));
          }
          let a = performance.now(),
            b = 0,
            d = () => {
              let f = performance.now() - a;
              (g(Math.min(100, Math.round((f / 900) * 100))),
                f >= 900 && (e.f.ticker.remove(d), (b = window.setTimeout(() => c(!1), 180))));
            };
          return (
            e.f.ticker.add(d),
            () => {
              (e.f.ticker.remove(d), window.clearTimeout(b));
            }
          );
        }, []),
        a)
          ? (0, b.jsx)("div", {
              className: "loader-curtain",
              role: "status",
              "aria-label": `Loading experience ${f}%`,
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
                      (0, b.jsxs)("span", { children: [String(f).padStart(2, "0"), "%"] }),
                    ],
                  }),
                  (0, b.jsx)("div", {
                    className: "loader-track",
                    children: (0, b.jsx)("span", { style: { transform: `scaleX(${f / 100})` } }),
                  }),
                ],
              }),
            })
          : null;
      }
      function cs() {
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
      function ct() {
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
            e.f.set(b, { xPercent: -50, yPercent: -50 });
            let c = e.f.quickTo(b, "x", { duration: 0.35, ease: "power3" }),
              d = e.f.quickTo(b, "y", { duration: 0.35, ease: "power3" }),
              f = (a) => {
                (e.f.set(b, { opacity: 1 }), c(a.clientX), d(a.clientY));
              },
              g = (a) => {
                let c = a.target,
                  d = c instanceof Element && c.closest("a, button, input, textarea");
                b.classList.toggle("cursor-active", !!d);
              },
              h = () => e.f.set(b, { opacity: 0 });
            return (
              window.addEventListener("pointermove", f, { passive: !0 }),
              document.addEventListener("pointerover", g),
              window.addEventListener("blur", h),
              () => {
                (window.removeEventListener("pointermove", f),
                  document.removeEventListener("pointerover", g),
                  window.removeEventListener("blur", h));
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
      let cu = (0, c.default)(() => a.A(683).then((a) => a.ExperienceCanvas), {
        loadableGenerated: { modules: [17674] },
        ssr: !1,
        loading: () => (0, b.jsx)("div", { className: "canvas-loading", "aria-hidden": "true" }),
      });
      a.s(
        [
          "ExperienceRuntime",
          0,
          function () {
            let [a, c] = (0, d.useState)(
                () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
              ),
              f = (0, cq.f)((a) => a.setScrollProgress);
            return (
              (0, d.useEffect)(() => {
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                e.f.registerPlugin(b4);
                let a = e.f.context(() => {
                  e.f.utils.toArray(".section-label").forEach((a) => {
                    e.f.fromTo(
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
                    f(a > 0 ? window.scrollY / a : 0);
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
                let b = new cp({ duration: 1.15, smoothWheel: !0, touchMultiplier: 1.35 });
                (b.on("scroll", ({ progress: a }) => f(a)),
                  b.on("scroll", b4.update),
                  f(b.progress));
                let c = (a) => b.raf(1e3 * a);
                return (
                  e.f.ticker.add(c),
                  e.f.ticker.lagSmoothing(0),
                  () => {
                    (e.f.ticker.remove(c), b.destroy(), e.f.ticker.lagSmoothing(500, 33));
                  }
                );
              }, [a, f]),
              (0, b.jsxs)(b.Fragment, {
                children: [
                  (0, b.jsx)(d.Suspense, { fallback: null, children: (0, b.jsx)(cu, {}) }),
                  (0, b.jsx)(cr, {}),
                  (0, b.jsx)(cs, {}),
                  (0, b.jsx)(ct, {}),
                ],
              })
            );
          },
        ],
        62411,
      );
    },
    48303,
    (a) => {
      var b = a.i(43476),
        c = a.i(22016),
        d = a.i(71645),
        e = a.i(15634),
        f = a.i(96923);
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
    90317,
    (a, b, c) => {
      Object.defineProperty(c, "__esModule", { value: !0 });
      var d = {
        bindSnapshot: function () {
          return k;
        },
        createAsyncLocalStorage: function () {
          return i;
        },
        createSnapshot: function () {
          return l;
        },
        getOrCreateGlobalAsyncLocalStorage: function () {
          return j;
        },
      };
      for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] });
      let f = Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");
      class g {
        disable() {
          throw f;
        }
        getStore() {}
        run() {
          throw f;
        }
        exit() {
          throw f;
        }
        enterWith() {
          throw f;
        }
        static bind(a) {
          return a;
        }
      }
      let h = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
      function i() {
        return h ? new h() : new g();
      }
      function j(a) {
        let b = Symbol.for(`@next/${a}@16.5.0`),
          c = globalThis;
        return (c[b] ??= i());
      }
      function k(a) {
        return h ? h.bind(a) : g.bind(a);
      }
      function l() {
        return h
          ? h.snapshot()
          : function (a, ...b) {
              return a(...b);
            };
      }
    },
    42344,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "workAsyncStorageInstance", {
          enumerable: !0,
          get: function () {
            return d;
          },
        }));
      let d = (0, a.r(90317).getOrCreateGlobalAsyncLocalStorage)("work-async-storage");
    },
    63599,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "workAsyncStorage", {
          enumerable: !0,
          get: function () {
            return d.workAsyncStorageInstance;
          },
        }));
      let d = a.r(42344);
    },
    70703,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "default", {
          enumerable: !0,
          get: function () {
            return e;
          },
        }));
      let d = a.r(55682)._(a.r(69093));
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
    9885,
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
    67585,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "BailoutToCSRForNextDynamic", {
          enumerable: !0,
          get: function () {
            return g;
          },
        }));
      let d = a.r(71645),
        e = a.r(74080);
      a.r(32061);
      let f = a.r(49354).createReactBrowserBailoutReason.bind(null, "next/dynamic");
      function g({ children: a }) {
        return ((0, d.use)((0, e.browser)(f)), a);
      }
    },
    69093,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "default", {
          enumerable: !0,
          get: function () {
            return j;
          },
        }));
      let d = a.r(43476),
        e = a.r(71645),
        f = a.r(67585),
        g = a.r(52157);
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
                      "u" < typeof window
                        ? (0, d.jsx)(g.PreloadChunks, { moduleIds: b.modules })
                        : null,
                      (0, d.jsx)(c, { ...a }),
                    ],
                  })
                : (0, d.jsx)(f.BailoutToCSRForNextDynamic, { children: (0, d.jsx)(c, { ...a }) });
            return (0, d.jsx)(k, { ...(i ? { fallback: h } : {}), children: l });
          }
          return ((k.displayName = "LoadableComponent"), k);
        };
    },
    52157,
    (a, b, c) => {
      (Object.defineProperty(c, "__esModule", { value: !0 }),
        Object.defineProperty(c, "PreloadChunks", {
          enumerable: !0,
          get: function () {
            return i;
          },
        }));
      let d = a.r(43476),
        e = a.r(74080),
        f = a.r(63599),
        g = a.r(9885),
        h = a.r(43369);
      function i({ moduleIds: a }) {
        if ("u" > typeof window) return null;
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
    49354,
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
  ]);
})();
