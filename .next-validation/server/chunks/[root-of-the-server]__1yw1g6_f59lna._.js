module.exports = [
  (() => {
    "use strict";
    return [
      12892,
      38339,
      23101,
      (a) => {
        var b = a.i(5954),
          c = a.i(62810),
          c = c,
          d = a.i(71724);
        let e = b.z.string().url().optional().or(c.literal("")),
          f = d.z.object({
            RESEND_API_KEY: b.z.string().optional(),
            CONTACT_TO_EMAIL: b.z.string().email().optional().or(c.literal("")),
            CONTACT_FROM_EMAIL: b.z.string().email().optional().or(c.literal("")),
            UPSTASH_REDIS_REST_URL: e,
            UPSTASH_REDIS_REST_TOKEN: b.z.string().optional(),
            ANTHROPIC_API_KEY: b.z.string().optional(),
          });
        function g() {
          return f.parse(process.env);
        }
        a.s(["f", 0, g], 12892);
        var h = a.i(15411),
          i = a.i(66680);
        let j = i.default.webcrypto?.subtle || {};
        var k = Object.defineProperty,
          l = {},
          m = { UpstashError: () => o, UpstashJSONParseError: () => q, UrlError: () => p };
        for (var n in m) k(l, n, { get: m[n], enumerable: !0 });
        var o = class extends Error {
            constructor(a, b) {
              (super(a, b), (this.name = "UpstashError"));
            }
          },
          p = class extends Error {
            constructor(a) {
              (super(
                `Upstash Redis client was passed an invalid URL. You should pass a URL starting with https. Received: "${a}". `,
              ),
                (this.name = "UrlError"));
            }
          },
          q = class extends o {
            constructor(a, b) {
              let c = a.length > 200 ? a.slice(0, 200) + "..." : a;
              (super(`Unable to parse response body: ${c}`, b),
                (this.name = "UpstashJSONParseError"));
            }
          };
        function r(a) {
          return JSON.parse(s(a));
        }
        function s(a) {
          return "string" == typeof a && a.startsWith("\uFEFF") ? a.slice(1) : a;
        }
        function t(a) {
          try {
            return (function a(b) {
              let c = Array.isArray(b)
                ? b.map((b) => {
                    try {
                      return a(b);
                    } catch {
                      return b;
                    }
                  })
                : r(b);
              return "number" == typeof c && c.toString() !== s(b) ? b : c;
            })(a);
          } catch {
            return a;
          }
        }
        function u(a) {
          return [a[0], ...t(a.slice(1))];
        }
        function v(a) {
          let [b, c] = a,
            d = [];
          for (let a = 0; a < c.length; a += 2) d.push({ key: c[a], type: c[a + 1] });
          return [b, d];
        }
        function w(a, b, c) {
          "__proto__" === b
            ? Object.defineProperty(a, b, {
                value: c,
                enumerable: !0,
                writable: !0,
                configurable: !0,
              })
            : (a[b] = c);
        }
        function x(a) {
          if ("object" == typeof a && null !== a && !Array.isArray(a)) return a;
          if (!Array.isArray(a)) return {};
          let b = {};
          for (let c = 0; c < a.length; c += 2) "string" == typeof a[c] && w(b, a[c], a[c + 1]);
          return b;
        }
        var y = class {
          baseUrl;
          headers;
          options;
          readYourWrites;
          upstashSyncToken = "";
          hasCredentials;
          retry;
          constructor(a) {
            if (
              ((this.options = {
                backend: a.options?.backend,
                agent: a.agent,
                responseEncoding: a.responseEncoding ?? !1,
                cache: a.cache,
                signal: a.signal,
                keepAlive: a.keepAlive ?? !0,
              }),
              (this.upstashSyncToken = ""),
              (this.readYourWrites = a.readYourWrites ?? !0),
              (this.baseUrl = (a.baseUrl || "").replace(/\/$/, "")),
              this.baseUrl && !/^https?:\/\/[^\s#$./?].\S*$/.test(this.baseUrl))
            )
              throw new p(this.baseUrl);
            ((this.headers = { "Content-Type": "application/json", ...a.headers }),
              (this.hasCredentials = !!(this.baseUrl && this.headers.authorization.split(" ")[1])),
              "base64" === this.options.responseEncoding &&
                (this.headers["Upstash-Encoding"] = "base64"),
              (this.retry =
                "boolean" != typeof a.retry || a.retry
                  ? {
                      attempts: a.retry?.retries ?? 5,
                      backoff: a.retry?.backoff ?? ((a) => 50 * Math.exp(a)),
                    }
                  : { attempts: 0, backoff: () => 0 }));
          }
          mergeTelemetry(a) {
            ((this.headers = B(this.headers, "Upstash-Telemetry-Runtime", a.runtime)),
              (this.headers = B(this.headers, "Upstash-Telemetry-Platform", a.platform)),
              (this.headers = B(this.headers, "Upstash-Telemetry-Sdk", a.sdk)));
          }
          async request(a) {
            let b;
            this.readYourWrites && (this.headers["upstash-sync-token"] = this.upstashSyncToken);
            let c = (function (...a) {
                let b = {};
                for (let c of a)
                  if (c) for (let [a, d] of Object.entries(c)) null != d && (b[a] = d);
                return b;
              })(this.headers, a.headers ?? {}),
              d = [
                this.baseUrl,
                ...(a.path ?? []).map((a) =>
                  (function (a) {
                    if ("." === a || ".." === a)
                      throw new o(`"${a}" can not be used in the request path.`);
                    return encodeURIComponent(a);
                  })(a),
                ),
              ].join("/"),
              e = "text/event-stream" === c.Accept,
              f = a.signal ?? this.options.signal,
              g = "function" == typeof f,
              h = {
                cache: this.options.cache,
                method: "POST",
                headers: c,
                body: JSON.stringify(a.body),
                keepalive: this.options.keepAlive,
                agent: this.options.agent,
                signal: g ? f() : f,
                backend: this.options.backend,
              };
            this.hasCredentials ||
              console.warn(
                "[Upstash Redis] Redis client was initialized without url or token. Failed to execute command.",
              );
            let i = null,
              j = null;
            for (let a = 0; a <= this.retry.attempts; a++) {
              a > 0 && c["Upstash-Telemetry-Sdk"] && (c["Upstash-Telemetry-Retry"] = String(a));
              try {
                i = await fetch(d, h);
                break;
              } catch (b) {
                if (h.signal?.aborted && g) throw b;
                if (h.signal?.aborted) {
                  let a = h.signal.reason;
                  i = new Response(
                    new Blob([JSON.stringify({ result: a instanceof Error ? null : (a ?? null) })]),
                    { status: 200, statusText: "Aborted" },
                  );
                  break;
                }
                ((j = b),
                  a < this.retry.attempts &&
                    (await new Promise((b) => setTimeout(b, this.retry.backoff(a)))));
              }
            }
            if (!i) throw j ?? Error("Exhausted all retries");
            if (!i.ok) {
              let b,
                c = await i.text();
              try {
                b = JSON.parse(c);
              } catch (a) {
                throw new q(c, { cause: a });
              }
              throw new o(`${b.error}, command was: ${JSON.stringify(a.body)}`);
            }
            if (this.readYourWrites) {
              let a = i.headers;
              this.upstashSyncToken = a.get("upstash-sync-token") ?? "";
            }
            if (e && a && a.onMessage && i.body) {
              let b = i.body.getReader(),
                c = new TextDecoder();
              return (
                (async () => {
                  try {
                    let d = "";
                    for (;;) {
                      let { value: e, done: f } = await b.read();
                      if (f) break;
                      let g = (d += c.decode(e, { stream: !0 })).split("\n");
                      if ((d = g.pop() || "").length > 1048576)
                        throw Error("Buffer size exceeded (1MB)");
                      for (let b of g)
                        if (b.startsWith("data: ")) {
                          let c = b.slice(6);
                          a.onMessage?.(c);
                        }
                    }
                  } catch (a) {
                    (a instanceof Error && "AbortError" === a.name) ||
                      console.error("Stream reading error:", a);
                  } finally {
                    try {
                      await b.cancel();
                    } catch {}
                  }
                })(),
                { result: 1 }
              );
            }
            let k = await i.text();
            try {
              b = JSON.parse(k);
            } catch (a) {
              throw new q(k, { cause: a });
            }
            if (this.readYourWrites) {
              let a = i.headers;
              this.upstashSyncToken = a.get("upstash-sync-token") ?? "";
            }
            return "base64" === this.options.responseEncoding
              ? Array.isArray(b)
                ? b.map(({ result: a, error: b }) => ({ result: A(a), error: b }))
                : { result: A(b.result), error: b.error }
              : b;
          }
        };
        function z(a) {
          let b = "";
          try {
            let c = atob(a),
              d = c.length,
              e = new Uint8Array(d);
            for (let a = 0; a < d; a++) e[a] = c.charCodeAt(a);
            b = new TextDecoder().decode(e);
          } catch {
            b = a;
          }
          return b;
        }
        function A(a) {
          let b;
          switch (typeof a) {
            case "undefined":
              return a;
            case "number":
              b = a;
              break;
            case "object":
              b = Array.isArray(a)
                ? a.map((a) =>
                    "string" == typeof a ? z(a) : Array.isArray(a) ? a.map((a) => A(a)) : a,
                  )
                : null;
              break;
            case "string":
              b = "OK" === a ? "OK" : z(a);
          }
          return b;
        }
        function B(a, b, c) {
          return (
            c &&
              (a[b]
                ? a[b]
                    .split(",")
                    .map((a) => a.trim())
                    .includes(c.trim()) || (a[b] = [a[b], c].join(","))
                : (a[b] = c)),
            a
          );
        }
        var C = (a) => {
            switch (typeof a) {
              case "string":
              case "number":
              case "boolean":
                return a;
              default:
                return JSON.stringify(a);
            }
          },
          D = class {
            command;
            serialize;
            deserialize;
            headers;
            path;
            onMessage;
            isStreaming;
            signal;
            constructor(a, b) {
              if (
                ((this.serialize = C),
                (this.deserialize =
                  b?.automaticDeserialization === void 0 || b.automaticDeserialization
                    ? (b?.deserialize ?? t)
                    : (a) => a),
                (this.command = a.map((a) => this.serialize(a))),
                (this.headers = b?.headers),
                (this.path = b?.path),
                (this.onMessage = b?.streamOptions?.onMessage),
                (this.isStreaming = b?.streamOptions?.isStreaming ?? !1),
                (this.signal = b?.streamOptions?.signal),
                b?.latencyLogging)
              ) {
                let a = this.exec.bind(this);
                this.exec = async (b) => {
                  let c = performance.now(),
                    d = await a(b),
                    e = (performance.now() - c).toFixed(2);
                  return (
                    console.log(
                      `Latency for \x1b[38;2;19;185;39m${this.command[0].toString().toUpperCase()}\x1b[0m: \x1b[38;2;0;255;255m${e} ms\x1b[0m`,
                    ),
                    d
                  );
                };
              }
            }
            async exec(a) {
              let { result: b, error: c } = await a.request({
                body: this.command,
                path: this.path,
                upstashSyncToken: a.upstashSyncToken,
                headers: this.headers,
                onMessage: this.onMessage,
                isStreaming: this.isStreaming,
                signal: this.signal,
              });
              if (c) throw new o(c);
              if (void 0 === b) throw TypeError("Request did not return a result");
              return this.deserialize(b);
            }
          },
          E = class extends D {
            constructor(a, b) {
              super(
                a.map((a) => ("string" == typeof a ? a : String(a))),
                b,
              );
            }
          },
          F = ["TEXT", "U64", "I64", "F64", "BOOL", "DATE", "KEYWORD", "FACET", "HYBRID"];
        function G(a) {
          return "string" == typeof a && F.includes(a);
        }
        function H(a) {
          return "object" == typeof a && null !== a && "type" in a && G(a.type);
        }
        function I(a) {
          let b = {};
          for (let c = 0; c < a.length; c += 2) {
            let d = a[c],
              e = a[c + 1];
            if (Array.isArray(e) && e.length > 0)
              "string" == typeof e[0]
                ? w(b, d, I(e))
                : Array.isArray(e[0]) && "string" == typeof e[0][0]
                  ? w(
                      b,
                      d,
                      e.map((a) => I(a)),
                    )
                  : w(b, d, e);
            else
              w(b, d, "string" != typeof e || "" === e || Number.isNaN(Number(e)) ? e : Number(e));
          }
          return b;
        }
        function J(a, b, c) {
          let d = [a, b, JSON.stringify(c?.filter ?? {})];
          if (
            (c?.limit !== void 0 && d.push("LIMIT", c.limit.toString()),
            c?.offset !== void 0 && d.push("OFFSET", c.offset.toString()),
            c?.select && 0 === Object.keys(c.select).length && d.push("NOCONTENT"),
            c)
          )
            if ("orderBy" in c && c.orderBy)
              for (let [a, b] of (d.push("ORDERBY"), Object.entries(c.orderBy))) d.push(a, b);
            else
              "scoreFunc" in c &&
                c.scoreFunc &&
                d.push(
                  "SCOREFUNC",
                  ...(function (a) {
                    let b = [];
                    if ("string" == typeof a) b.push("FIELDVALUE", a);
                    else if ("fields" in a)
                      for (let c of (a.combineMode &&
                        b.push("COMBINEMODE", a.combineMode.toUpperCase()),
                      a.scoreMode && b.push("SCOREMODE", a.scoreMode.toUpperCase()),
                      a.fields))
                        b.push(...K(c));
                    else b.push(...K(a));
                    return b;
                  })(c.scoreFunc),
                );
          return (
            c?.highlight &&
              (d.push(
                "HIGHLIGHT",
                "FIELDS",
                c.highlight.fields.length.toString(),
                ...c.highlight.fields,
              ),
              c.highlight.preTag &&
                c.highlight.postTag &&
                d.push("TAGS", c.highlight.preTag, c.highlight.postTag)),
            c?.select &&
              Object.keys(c.select).length > 0 &&
              d.push("SELECT", Object.keys(c.select).length.toString(), ...Object.keys(c.select)),
            d
          );
        }
        function K(a) {
          let b = [];
          return (
            "string" == typeof a
              ? b.push("FIELDVALUE", a)
              : (a.scoreMode && b.push("SCOREMODE", a.scoreMode.toUpperCase()),
                b.push("FIELDVALUE", a.field),
                a.modifier && b.push("MODIFIER", a.modifier.toUpperCase()),
                void 0 !== a.factor && b.push("FACTOR", a.factor.toString()),
                void 0 !== a.missing && b.push("MISSING", a.missing.toString())),
            b
          );
        }
        var L = class {
          name;
          schema;
          client;
          constructor({ name: a, schema: b, client: c }) {
            ((this.name = a), (this.schema = b), (this.client = c));
          }
          async waitIndexing() {
            let a = ["SEARCH.WAITINDEXING", this.name];
            return await new E(a).exec(this.client);
          }
          async describe() {
            let a = ["SEARCH.DESCRIBE", this.name],
              b = await new E(a).exec(this.client);
            return b
              ? (function (a) {
                  let b = {};
                  for (let c = 0; c < a.length; c += 2)
                    switch (a[c]) {
                      case "name":
                        b.name = a[c + 1];
                        break;
                      case "type":
                        b.dataType = a[c + 1].toLowerCase();
                        break;
                      case "prefixes":
                        b.prefixes = a[c + 1];
                        break;
                      case "language":
                        b.language = a[c + 1];
                        break;
                      case "schema": {
                        let d = {};
                        for (let b of a[c + 1]) {
                          let a = b[0],
                            c = { type: b[1] };
                          if (b.length > 2)
                            for (let a = 2; a < b.length; a++)
                              switch (b[a]) {
                                case "NOSTEM":
                                  c.noStem = !0;
                                  break;
                                case "NOTOKENIZE":
                                  c.noTokenize = !0;
                                  break;
                                case "FAST":
                                  c.fast = !0;
                                  break;
                                case "FROM":
                                  c.from = b[++a];
                              }
                          w(d, a, c);
                        }
                        b.schema = d;
                      }
                    }
                  return b;
                })(b)
              : null;
          }
          async query(a) {
            let b = J("SEARCH.QUERY", this.name, a),
              c = await new E(b).exec(this.client);
            return c
              ? c.map((a) => {
                  var b;
                  let c = a[0],
                    d = Number(a[1]),
                    e = a[2];
                  if (void 0 === e) return { key: c, score: d };
                  if (!Array.isArray(e) || 0 === e.length) return { key: c, score: d, data: {} };
                  if (
                    1 === e.length &&
                    "$" === e[0][0] &&
                    "object" == typeof (b = e[0][1]) &&
                    null !== b &&
                    !Array.isArray(b)
                  )
                    return { key: c, score: d, data: e[0][1] };
                  let f = {},
                    g = new Set(e.map((a) => a[0]));
                  for (let a of e) {
                    let b = a[0],
                      c = a[1],
                      d = b.split(".");
                    if (
                      (function (a, b) {
                        for (let c = 1; c < a.length; c++)
                          if (b.has(a.slice(0, c).join("."))) return !0;
                        return !1;
                      })(d, g)
                    ) {
                      w(f, b, c);
                      continue;
                    }
                    let e = f;
                    for (let a of d.slice(0, -1)) {
                      let b = Object.prototype.hasOwnProperty.call(e, a) ? e[a] : void 0;
                      if ("object" == typeof b && null !== b) e = b;
                      else {
                        let b = {};
                        (w(e, a, b), (e = b));
                      }
                    }
                    w(e, d.at(-1), c);
                  }
                  return { key: c, score: d, data: f };
                })
              : c;
          }
          async aggregate(a) {
            var b;
            let c =
              ((b = this.name),
              [
                "SEARCH.AGGREGATE",
                b,
                JSON.stringify(a?.filter ?? {}),
                JSON.stringify(a.aggregations),
              ]);
            return (function a(b) {
              let c = {};
              for (let d = 0; d < b.length; d += 2) {
                let e = b[d],
                  f = b[d + 1];
                Array.isArray(f)
                  ? f.length > 0 && "string" == typeof f[0]
                    ? w(
                        c,
                        e,
                        "buckets" === f[0]
                          ? (function (a) {
                              if ("buckets" === a[0] && Array.isArray(a[1])) {
                                let b = {
                                  buckets: a[1].map((a) => {
                                    let b = {};
                                    for (let c = 0; c < a.length; c += 2) {
                                      let d = a[c],
                                        e = a[c + 1];
                                      w(
                                        b,
                                        d,
                                        Array.isArray(e) && e.length > 0 && "string" == typeof e[0]
                                          ? I(e)
                                          : e,
                                      );
                                    }
                                    return b;
                                  }),
                                };
                                for (let c = 2; c < a.length; c += 2) w(b, a[c], a[c + 1]);
                                return b;
                              }
                              return a;
                            })(f)
                          : I(f),
                      )
                    : w(c, e, a(f))
                  : w(c, e, f);
              }
              return c;
            })(await new E(c).exec(this.client));
          }
          async count({ filter: a }) {
            var b;
            let c = J("SEARCH.COUNT", this.name, { filter: a });
            return {
              count:
                "number" == typeof (b = await new E(c).exec(this.client))
                  ? b
                  : Number.parseInt(b, 10),
            };
          }
          async drop() {
            let a = ["SEARCH.DROP", this.name];
            return await new E(a).exec(this.client);
          }
          async addAlias({ alias: a }) {
            let b = ["SEARCH.ALIASADD", a, this.name];
            return await new E(b).exec(this.client);
          }
        };
        function M(a, b) {
          let { name: c, schema: d } = b;
          return new L({ name: c, schema: d, client: a });
        }
        function N(a) {
          return Array.isArray(a)
            ? ["VALUES", a.length, ...a]
            : a instanceof Float32Array
              ? [
                  "BASE64-FP32",
                  (function (a) {
                    let b = new Uint8Array(4 * a.length),
                      c = new DataView(b.buffer);
                    for (let [b, d] of a.entries()) c.setFloat32(4 * b, d, !0);
                    let d = "";
                    for (let a = 0; a < b.length; a += 32768)
                      d += String.fromCodePoint(...b.subarray(a, a + 32768));
                    return btoa(d);
                  })(a),
                ]
              : ["BASE64-FP32", a.base64];
        }
        function O(a) {
          return null === a ? null : a.map(Number);
        }
        function P(a) {
          return a.map(([a, b]) => ({ id: String(a), score: Number(b) }));
        }
        function Q(a) {
          if (null === a) return null;
          let b = Array.isArray(a)
            ? Object.fromEntries(
                Array.from({ length: Math.floor(a.length / 2) }, (b, c) => [
                  String(a[2 * c]),
                  a[2 * c + 1],
                ]),
              )
            : a;
          return { dimension: Number(b.dimension), metric: String(b.metric).toUpperCase() };
        }
        var R = class extends D {
            constructor([a, b, c], d) {
              super(["VECTOR.ADD", a, b, ...N(c)], d);
            }
          },
          S = class extends D {
            constructor([a], b) {
              super(["VECTOR.COUNT", a], b);
            }
          },
          T = class extends D {
            constructor([a, b], c) {
              let d = ["VECTOR.CREATE", a, "DIM", b.dimension, "METRIC", b.metric];
              (b.existsOk && d.push("EXISTSOK"), super(d, c));
            }
          },
          U = class extends D {
            constructor([a, b], c) {
              super(["VECTOR.DEL", a, b], c);
            }
          },
          V = class extends D {
            constructor([a], b) {
              super(["VECTOR.DROP", a], b);
            }
          },
          W = class extends D {
            constructor([a, b], c) {
              super(["VECTOR.GET", a, b], { deserialize: O, ...c });
            }
          },
          X = class extends D {
            constructor([a], b) {
              super(["VECTOR.INFO", a], { deserialize: Q, ...b });
            }
          },
          Y = class extends D {
            constructor([a, b], c) {
              let d = ["VECTOR.QUERY", a, "TOPK", b.topK];
              (b.profile && d.push("PROFILE", b.profile),
                d.push(...N(b.vector)),
                super(d, { deserialize: P, ...c }));
            }
          },
          Z = class {
            name;
            client;
            commandOptions;
            constructor({ name: a, client: b, commandOptions: c }) {
              ((this.name = a), (this.client = b), (this.commandOptions = c));
            }
            add(a, b) {
              return new R([this.name, a, b], this.commandOptions).exec(this.client);
            }
            get(a) {
              return new W([this.name, a], this.commandOptions).exec(this.client);
            }
            query(a) {
              return new Y([this.name, a], this.commandOptions).exec(this.client);
            }
            delete(a) {
              return new U([this.name, a], this.commandOptions).exec(this.client);
            }
            count() {
              return new S([this.name], this.commandOptions).exec(this.client);
            }
            info() {
              return new X([this.name], this.commandOptions).exec(this.client);
            }
            drop() {
              return new V([this.name], this.commandOptions).exec(this.client);
            }
          },
          $ = class extends D {
            constructor(a, b) {
              let c = ["hrandfield", a[0]];
              ("number" == typeof a[1] && c.push(a[1]),
                a[2] && c.push("WITHVALUES"),
                super(c, {
                  deserialize: a[2]
                    ? (a) =>
                        (function (a) {
                          if (0 === a.length) return null;
                          let b = {};
                          for (let c = 0; c < a.length; c += 2) {
                            let d = a[c],
                              e = a[c + 1];
                            try {
                              w(b, d, r(e));
                            } catch {
                              w(b, d, e);
                            }
                          }
                          return b;
                        })(a)
                    : b?.deserialize,
                  ...b,
                }));
            }
          },
          _ = class extends D {
            constructor(a, b) {
              super(["append", ...a], b);
            }
          },
          aa = class extends D {
            constructor(a, b) {
              super(["ARCOUNT", ...a], b);
            }
          },
          ab = class extends D {
            constructor(a, b) {
              super(["ARDEL", ...a], b);
            }
          },
          ac = class extends D {
            constructor([a, ...b], c) {
              super(["ARDELRANGE", a, ...b.flat()], c);
            }
          },
          ad = class extends D {
            constructor(a, b) {
              super(["ARGET", ...a], b);
            }
          },
          ae = class extends D {
            constructor(a, b) {
              super(["ARGETRANGE", ...a], b);
            }
          },
          af = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["ARGREP", a, b, c];
              for (let a of d.predicates)
                "exact" in a
                  ? f.push("EXACT", a.exact)
                  : "match" in a
                    ? f.push("MATCH", a.match)
                    : "glob" in a
                      ? f.push("GLOB", a.glob)
                      : f.push("RE", a.re);
              (d.combine && f.push(d.combine.toUpperCase()),
                d.noCase && f.push("NOCASE"),
                d.withValues && f.push("WITHVALUES"),
                void 0 !== d.limit && f.push("LIMIT", d.limit),
                super(f, {
                  deserialize: (a) =>
                    t(a).map((a) => (Array.isArray(a) ? [String(a[0]), a[1]] : String(a))),
                  ...e,
                }));
            }
          };
        function ag(a) {
          let b = Array.isArray(a)
              ? Array.from({ length: Math.floor(a.length / 2) }, (b, c) => [a[2 * c], a[2 * c + 1]])
              : Object.entries(a),
            c = new Set(["len", "nextInsertIndex"]),
            d = {};
          for (let [a, e] of b) {
            let b = String(a).replaceAll(/-([a-z])/g, (a, b) => b.toUpperCase());
            if (c.has(b)) {
              w(d, b, String(e));
              continue;
            }
            let f = "number" == typeof e ? e : Number(e);
            w(d, b, Number.isNaN(f) ? e : f);
          }
          return d;
        }
        var ah = class extends D {
            constructor([a, b], c) {
              let d = ["ARINFO", a];
              (b?.full && d.push("FULL"), super(d, { deserialize: ag, ...c }));
            }
          },
          ai = class extends D {
            constructor(a, b) {
              super(["ARINSERT", ...a], { deserialize: String, ...b });
            }
          },
          aj = class extends D {
            constructor([a, b, c], d) {
              let e = ["ARLASTITEMS", a, b];
              (c?.rev && e.push("REV"), super(e, d));
            }
          },
          ak = class extends D {
            constructor(a, b) {
              super(["ARLEN", ...a], { deserialize: String, ...b });
            }
          },
          al = class extends D {
            constructor(a, b) {
              super(["ARMGET", ...a], b);
            }
          },
          am = class extends D {
            constructor([a, b], c) {
              super(
                [
                  "ARMSET",
                  a,
                  ...(Array.isArray(b) ? b : Object.entries(b)).flatMap(([a, b]) => [a, b]),
                ],
                c,
              );
            }
          },
          an = class extends D {
            constructor(a, b) {
              super(["ARNEXT", ...a], {
                deserialize: (a) => (null === a ? null : String(a)),
                ...b,
              });
            }
          },
          ao = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["AROP", a, b, c];
              ("string" == typeof d ? f.push(d.toUpperCase()) : f.push("MATCH", d.match),
                super(f, { deserialize: (a) => (null === a ? null : Number(a)), ...e }));
            }
          },
          ap = class extends D {
            constructor(a, b) {
              super(["ARRING", ...a], { deserialize: String, ...b });
            }
          },
          aq = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["ARSCAN", a, b, c];
              (d?.limit !== void 0 && f.push("LIMIT", d.limit),
                super(f, { deserialize: (a) => t(a).map(([a, b]) => [String(a), b]), ...e }));
            }
          },
          ar = class extends D {
            constructor(a, b) {
              super(["ARSEEK", ...a], b);
            }
          },
          as = class extends D {
            constructor(a, b) {
              super(["ARSET", ...a], b);
            }
          },
          at = class extends D {
            constructor([a, b, c], d) {
              let e = ["bitcount", a];
              ("number" == typeof b && e.push(b), "number" == typeof c && e.push(c), super(e, d));
            }
          },
          au = class {
            constructor(a, b, c, d = (a) => a.exec(this.client)) {
              ((this.client = b),
                (this.opts = c),
                (this.execOperation = d),
                (this.command = ["bitfield", ...a]));
            }
            command;
            chain(...a) {
              return (this.command.push(...a), this);
            }
            get(...a) {
              return this.chain("get", ...a);
            }
            set(...a) {
              return this.chain("set", ...a);
            }
            incrby(...a) {
              return this.chain("incrby", ...a);
            }
            overflow(a) {
              return this.chain("overflow", a);
            }
            exec() {
              let a = new D(this.command, this.opts);
              return this.execOperation(a);
            }
          },
          av = class extends D {
            constructor(a, b) {
              super(["bitop", ...a], b);
            }
          },
          aw = class extends D {
            constructor(a, b) {
              super(["bitpos", ...a], b);
            }
          },
          ax = class extends D {
            constructor([a, b], c) {
              super(["CLIENT", "SETINFO", a.toUpperCase(), b], c);
            }
          },
          ay = class extends D {
            constructor([a, b, c], d) {
              super(["COPY", a, b, ...(c?.replace ? ["REPLACE"] : [])], {
                ...d,
                deserialize: (a) => (a > 0 ? "COPIED" : "NOT_COPIED"),
              });
            }
          },
          az = class extends D {
            constructor(a) {
              super(["dbsize"], a);
            }
          },
          aA = class extends D {
            constructor(a, b) {
              super(["decr", ...a], b);
            }
          },
          aB = class extends D {
            constructor(a, b) {
              super(["decrby", ...a], b);
            }
          },
          aC = class extends D {
            constructor(a, b) {
              super(["del", ...a], b);
            }
          },
          aD = class extends D {
            constructor(a, b) {
              super(["echo", ...a], b);
            }
          },
          aE = class extends D {
            constructor([a, b, c], d) {
              super(["eval_ro", a, b.length, ...b, ...(c ?? [])], d);
            }
          },
          aF = class extends D {
            constructor([a, b, c], d) {
              super(["eval", a, b.length, ...b, ...(c ?? [])], d);
            }
          },
          aG = class extends D {
            constructor([a, b, c], d) {
              super(["evalsha_ro", a, b.length, ...b, ...(c ?? [])], d);
            }
          },
          aH = class extends D {
            constructor([a, b, c], d) {
              super(["evalsha", a, b.length, ...b, ...(c ?? [])], d);
            }
          },
          aI = class extends D {
            constructor(a, b) {
              super(["exists", ...a], b);
            }
          },
          aJ = class extends D {
            constructor(a, b) {
              super(["expire", ...a.filter((a) => void 0 !== a)], b);
            }
          },
          aK = class extends D {
            constructor(a, b) {
              super(["expireat", ...a], b);
            }
          },
          aL = class extends D {
            constructor([a, b, c], d) {
              super(["fcall", a, ...(b ? [b.length, ...b] : [0]), ...(c ?? [])], d);
            }
          },
          aM = class extends D {
            constructor([a, b, c], d) {
              super(["fcall_ro", a, ...(b ? [b.length, ...b] : [0]), ...(c ?? [])], d);
            }
          },
          aN = class extends D {
            constructor(a, b) {
              let c = ["flushall"];
              (a && a.length > 0 && a[0].async && c.push("async"), super(c, b));
            }
          },
          aO = class extends D {
            constructor([a], b) {
              let c = ["flushdb"];
              (a?.async && c.push("async"), super(c, b));
            }
          },
          aP = class extends D {
            constructor([a], b) {
              super(["function", "delete", a], b);
            }
          },
          aQ = class extends D {
            constructor(a) {
              super(["function", "flush"], a);
            }
          },
          aR = class extends D {
            constructor([a], b) {
              let c = ["function", "list"];
              (a?.libraryName && c.push("libraryname", a.libraryName),
                a?.withCode && c.push("withcode"),
                super(c, { deserialize: aS, ...b }));
            }
          };
        function aS(a) {
          return Array.isArray(a)
            ? a.map((a) => {
                let b = x(a),
                  c = b.functions.map((a) => x(a));
                return {
                  libraryName: b.library_name,
                  engine: b.engine,
                  functions: c.map((a) => ({
                    name: a.name,
                    description: a.description ?? void 0,
                    flags: a.flags,
                  })),
                  libraryCode: b.library_code,
                };
              })
            : [];
        }
        var aT = class extends D {
            constructor([a], b) {
              super(["function", "load", ...(a.replace ? ["replace"] : []), a.code], b);
            }
          },
          aU = class extends D {
            constructor(a) {
              super(["function", "stats"], { deserialize: aV, ...a });
            }
          };
        function aV(a) {
          return {
            engines: Object.fromEntries(
              Object.entries(
                Object.fromEntries(Object.entries(x(x(a).engines)).map(([a, b]) => [a, x(b)])),
              ).map(([a, b]) => [
                a,
                { librariesCount: b.libraries_count, functionsCount: b.functions_count },
              ]),
            ),
          };
        }
        var aW = class extends D {
            constructor([a, b, ...c], d) {
              let e = ["geoadd", a];
              ("nx" in b && b.nx ? e.push("nx") : "xx" in b && b.xx && e.push("xx"),
                "ch" in b && b.ch && e.push("ch"),
                "latitude" in b && e.push(b.longitude, b.latitude, b.member),
                e.push(...c.flatMap(({ latitude: a, longitude: b, member: c }) => [b, a, c])),
                super(e, d));
            }
          },
          aX = class extends D {
            constructor([a, b, c, d = "M"], e) {
              super(["GEODIST", a, b, c, d], e);
            }
          },
          aY = class extends D {
            constructor(a, b) {
              let [c] = a;
              super(["GEOHASH", c, ...(Array.isArray(a[1]) ? a[1] : a.slice(1))], b);
            }
          },
          aZ = class extends D {
            constructor(a, b) {
              let [c] = a;
              super(["GEOPOS", c, ...(Array.isArray(a[1]) ? a[1] : a.slice(1))], {
                deserialize: (a) =>
                  (function (a) {
                    let b = [];
                    for (let c of a)
                      c?.[0] &&
                        c?.[1] &&
                        b.push({ lng: Number.parseFloat(c[0]), lat: Number.parseFloat(c[1]) });
                    return b;
                  })(a),
                ...b,
              });
            }
          },
          a$ = class extends D {
            constructor([a, b, c, d, e], f) {
              let g = ["GEOSEARCH", a];
              (("FROMMEMBER" === b.type || "frommember" === b.type) && g.push(b.type, b.member),
                ("FROMLONLAT" === b.type || "fromlonlat" === b.type) &&
                  g.push(b.type, b.coordinate.lon, b.coordinate.lat),
                ("BYRADIUS" === c.type || "byradius" === c.type) &&
                  g.push(c.type, c.radius, c.radiusType),
                ("BYBOX" === c.type || "bybox" === c.type) &&
                  g.push(c.type, c.rect.width, c.rect.height, c.rectType),
                g.push(d),
                e?.count && g.push("COUNT", e.count.limit, ...(e.count.any ? ["ANY"] : [])),
                super(
                  [
                    ...g,
                    ...(e?.withCoord ? ["WITHCOORD"] : []),
                    ...(e?.withDist ? ["WITHDIST"] : []),
                    ...(e?.withHash ? ["WITHHASH"] : []),
                  ],
                  {
                    deserialize: (a) =>
                      e?.withCoord || e?.withDist || e?.withHash
                        ? a.map((a) => {
                            let b = 1,
                              c = {};
                            try {
                              c.member = r(a[0]);
                            } catch {
                              c.member = a[0];
                            }
                            return (
                              e.withDist && (c.dist = Number.parseFloat(a[b++])),
                              e.withHash && (c.hash = a[b++].toString()),
                              e.withCoord &&
                                (c.coord = {
                                  long: Number.parseFloat(a[b][0]),
                                  lat: Number.parseFloat(a[b][1]),
                                }),
                              c
                            );
                          })
                        : a.map((a) => {
                            try {
                              return { member: r(a) };
                            } catch {
                              return { member: a };
                            }
                          }),
                    ...f,
                  },
                ));
            }
          },
          a_ = class extends D {
            constructor([a, b, c, d, e, f], g) {
              let h = ["GEOSEARCHSTORE", a, b];
              (("FROMMEMBER" === c.type || "frommember" === c.type) && h.push(c.type, c.member),
                ("FROMLONLAT" === c.type || "fromlonlat" === c.type) &&
                  h.push(c.type, c.coordinate.lon, c.coordinate.lat),
                ("BYRADIUS" === d.type || "byradius" === d.type) &&
                  h.push(d.type, d.radius, d.radiusType),
                ("BYBOX" === d.type || "bybox" === d.type) &&
                  h.push(d.type, d.rect.width, d.rect.height, d.rectType),
                h.push(e),
                f?.count && h.push("COUNT", f.count.limit, ...(f.count.any ? ["ANY"] : [])),
                super([...h, ...(f?.storeDist ? ["STOREDIST"] : [])], g));
            }
          },
          a0 = class extends D {
            constructor(a, b) {
              super(["get", ...a], b);
            }
          },
          a1 = class extends D {
            constructor(a, b) {
              super(["getbit", ...a], b);
            }
          },
          a2 = class extends D {
            constructor(a, b) {
              super(["getdel", ...a], b);
            }
          },
          a3 = class extends D {
            constructor([a, b], c) {
              let d = ["getex", a];
              (b &&
                ("ex" in b && "number" == typeof b.ex
                  ? d.push("ex", b.ex)
                  : "px" in b && "number" == typeof b.px
                    ? d.push("px", b.px)
                    : "exat" in b && "number" == typeof b.exat
                      ? d.push("exat", b.exat)
                      : "pxat" in b && "number" == typeof b.pxat
                        ? d.push("pxat", b.pxat)
                        : "persist" in b && b.persist && d.push("persist")),
                super(d, c));
            }
          },
          a4 = class extends D {
            constructor(a, b) {
              super(["getrange", ...a], b);
            }
          },
          a5 = class extends D {
            constructor(a, b) {
              super(["getset", ...a], b);
            }
          },
          a6 = class extends D {
            constructor(a, b) {
              super(["hdel", ...a], b);
            }
          },
          a7 = class extends D {
            constructor(a, b) {
              super(["hexists", ...a], b);
            }
          },
          a8 = class extends D {
            constructor(a, b) {
              let [c, d, e, f] = a,
                g = Array.isArray(d) ? d : [d];
              super(["hexpire", c, e, ...(f ? [f] : []), "FIELDS", g.length, ...g], b);
            }
          },
          a9 = class extends D {
            constructor(a, b) {
              let [c, d, e, f] = a,
                g = Array.isArray(d) ? d : [d];
              super(["hexpireat", c, e, ...(f ? [f] : []), "FIELDS", g.length, ...g], b);
            }
          },
          ba = class extends D {
            constructor(a, b) {
              let [c, d] = a,
                e = Array.isArray(d) ? d : [d];
              super(["hexpiretime", c, "FIELDS", e.length, ...e], b);
            }
          },
          bb = class extends D {
            constructor(a, b) {
              let [c, d] = a,
                e = Array.isArray(d) ? d : [d];
              super(["hpersist", c, "FIELDS", e.length, ...e], b);
            }
          },
          bc = class extends D {
            constructor(a, b) {
              let [c, d, e, f] = a,
                g = Array.isArray(d) ? d : [d];
              super(["hpexpire", c, e, ...(f ? [f] : []), "FIELDS", g.length, ...g], b);
            }
          },
          bd = class extends D {
            constructor(a, b) {
              let [c, d, e, f] = a,
                g = Array.isArray(d) ? d : [d];
              super(["hpexpireat", c, e, ...(f ? [f] : []), "FIELDS", g.length, ...g], b);
            }
          },
          be = class extends D {
            constructor(a, b) {
              let [c, d] = a,
                e = Array.isArray(d) ? d : [d];
              super(["hpexpiretime", c, "FIELDS", e.length, ...e], b);
            }
          },
          bf = class extends D {
            constructor(a, b) {
              let [c, d] = a,
                e = Array.isArray(d) ? d : [d];
              super(["hpttl", c, "FIELDS", e.length, ...e], b);
            }
          },
          bg = class extends D {
            constructor(a, b) {
              super(["hget", ...a], b);
            }
          },
          bh = class extends D {
            constructor(a, b) {
              super(["hgetall", ...a], {
                deserialize: (a) =>
                  (function (a) {
                    if (0 === a.length) return null;
                    let b = {};
                    for (let c = 0; c < a.length; c += 2) {
                      let d = a[c],
                        e = a[c + 1];
                      try {
                        let a = !Number.isNaN(Number(e)) && !Number.isSafeInteger(Number(e));
                        w(b, d, a ? e : r(e));
                      } catch {
                        w(b, d, e);
                      }
                    }
                    return b;
                  })(a),
                ...b,
              });
            }
          };
        function bi(a, b) {
          if (b.every((a) => null === a)) return null;
          let c = {};
          for (let [d, e] of a.entries())
            try {
              w(c, e, r(b[d]));
            } catch {
              w(c, e, b[d]);
            }
          return c;
        }
        var bj = class extends D {
            constructor([a, ...b], c) {
              super(["hmget", a, ...b], { deserialize: (a) => bi(b, a), ...c });
            }
          },
          bk = class extends D {
            constructor([a, ...b], c) {
              super(["hgetdel", a, "FIELDS", b.length, ...b], {
                deserialize: (a) => bi(b.map(String), a),
                ...c,
              });
            }
          },
          bl = class extends D {
            constructor([a, b, ...c], d) {
              let e = ["hgetex", a];
              ("ex" in b && "number" == typeof b.ex
                ? e.push("EX", b.ex)
                : "px" in b && "number" == typeof b.px
                  ? e.push("PX", b.px)
                  : "exat" in b && "number" == typeof b.exat
                    ? e.push("EXAT", b.exat)
                    : "pxat" in b && "number" == typeof b.pxat
                      ? e.push("PXAT", b.pxat)
                      : "persist" in b && b.persist && e.push("PERSIST"),
                e.push("FIELDS", c.length, ...c),
                super(e, { deserialize: (a) => bi(c.map(String), a), ...d }));
            }
          },
          bm = class extends D {
            constructor(a, b) {
              super(["hincrby", ...a], b);
            }
          },
          bn = class extends D {
            constructor(a, b) {
              super(["hincrbyfloat", ...a], b);
            }
          },
          bo = class extends D {
            constructor([a], b) {
              super(["hkeys", a], b);
            }
          },
          bp = class extends D {
            constructor(a, b) {
              super(["hlen", ...a], b);
            }
          },
          bq = class extends D {
            constructor([a, b], c) {
              super(["hmset", a, ...Object.entries(b).flatMap(([a, b]) => [a, b])], c);
            }
          },
          br = class extends D {
            constructor([a, b, c], d) {
              let e = ["hscan", a, b];
              ("string" == typeof c?.match && e.push("match", c.match),
                "number" == typeof c?.count && e.push("count", c.count),
                super(e, { deserialize: u, ...d }));
            }
          },
          bs = class extends D {
            constructor([a, b], c) {
              super(["hset", a, ...Object.entries(b).flatMap(([a, b]) => [a, b])], c);
            }
          },
          bt = class extends D {
            constructor([a, b, c], d) {
              let e = ["hsetex", a];
              (b.conditional && e.push(b.conditional.toUpperCase()),
                b.expiration &&
                  ("ex" in b.expiration && "number" == typeof b.expiration.ex
                    ? e.push("EX", b.expiration.ex)
                    : "px" in b.expiration && "number" == typeof b.expiration.px
                      ? e.push("PX", b.expiration.px)
                      : "exat" in b.expiration && "number" == typeof b.expiration.exat
                        ? e.push("EXAT", b.expiration.exat)
                        : "pxat" in b.expiration && "number" == typeof b.expiration.pxat
                          ? e.push("PXAT", b.expiration.pxat)
                          : "keepttl" in b.expiration &&
                            b.expiration.keepttl &&
                            e.push("KEEPTTL")));
              let f = Object.entries(c);
              for (let [a, b] of (e.push("FIELDS", f.length), f)) e.push(a, b);
              super(e, d);
            }
          },
          bu = class extends D {
            constructor(a, b) {
              super(["hsetnx", ...a], b);
            }
          },
          bv = class extends D {
            constructor(a, b) {
              super(["hstrlen", ...a], b);
            }
          },
          bw = class extends D {
            constructor(a, b) {
              let [c, d] = a,
                e = Array.isArray(d) ? d : [d];
              super(["httl", c, "FIELDS", e.length, ...e], b);
            }
          },
          bx = class extends D {
            constructor(a, b) {
              super(["hvals", ...a], b);
            }
          },
          by = class extends D {
            constructor(a, b) {
              super(["incr", ...a], b);
            }
          },
          bz = class extends D {
            constructor(a, b) {
              super(["incrby", ...a], b);
            }
          },
          bA = class extends D {
            constructor(a, b) {
              super(["incrbyfloat", ...a], b);
            }
          },
          bB = class extends D {
            constructor(a, b) {
              super(["JSON.ARRAPPEND", ...a], b);
            }
          },
          bC = class extends D {
            constructor(a, b) {
              super(["JSON.ARRINDEX", ...a], b);
            }
          },
          bD = class extends D {
            constructor(a, b) {
              super(["JSON.ARRINSERT", ...a], b);
            }
          },
          bE = class extends D {
            constructor(a, b) {
              super(["JSON.ARRLEN", a[0], a[1] ?? "$"], b);
            }
          },
          bF = class extends D {
            constructor(a, b) {
              super(["JSON.ARRPOP", ...a], b);
            }
          },
          bG = class extends D {
            constructor(a, b) {
              let c = a[1] ?? "$",
                d = a[2] ?? 0,
                e = a[3] ?? 0;
              super(["JSON.ARRTRIM", a[0], c, d, e], b);
            }
          },
          bH = class extends D {
            constructor(a, b) {
              super(["JSON.CLEAR", ...a], b);
            }
          },
          bI = class extends D {
            constructor(a, b) {
              super(["JSON.DEL", ...a], b);
            }
          },
          bJ = class extends D {
            constructor(a, b) {
              super(["JSON.FORGET", ...a], b);
            }
          },
          bK = class extends D {
            constructor(a, b) {
              let c = ["JSON.GET"];
              ("string" == typeof a[1]
                ? c.push(...a)
                : (c.push(a[0]),
                  a[1] &&
                    (a[1].indent && c.push("INDENT", a[1].indent),
                    a[1].newline && c.push("NEWLINE", a[1].newline),
                    a[1].space && c.push("SPACE", a[1].space)),
                  c.push(...a.slice(2))),
                super(c, b));
            }
          },
          bL = class extends D {
            constructor(a, b) {
              super(["JSON.MERGE", ...a], b);
            }
          },
          bM = class extends D {
            constructor(a, b) {
              super(["JSON.MGET", ...a[0], a[1]], b);
            }
          },
          bN = class extends D {
            constructor(a, b) {
              let c = ["JSON.MSET"];
              for (let b of a) c.push(b.key, b.path, b.value);
              super(c, b);
            }
          },
          bO = class extends D {
            constructor(a, b) {
              super(["JSON.NUMINCRBY", ...a], b);
            }
          },
          bP = class extends D {
            constructor(a, b) {
              super(["JSON.NUMMULTBY", ...a], b);
            }
          },
          bQ = class extends D {
            constructor(a, b) {
              super(["JSON.OBJKEYS", ...a], b);
            }
          },
          bR = class extends D {
            constructor(a, b) {
              super(["JSON.OBJLEN", ...a], b);
            }
          },
          bS = class extends D {
            constructor(a, b) {
              super(["JSON.RESP", ...a], b);
            }
          },
          bT = class extends D {
            constructor(a, b) {
              let c = ["JSON.SET", a[0], a[1], a[2]];
              (a[3] && (a[3].nx ? c.push("NX") : a[3].xx && c.push("XX")), super(c, b));
            }
          },
          bU = class extends D {
            constructor(a, b) {
              super(["JSON.STRAPPEND", ...a], b);
            }
          },
          bV = class extends D {
            constructor(a, b) {
              super(["JSON.STRLEN", ...a], b);
            }
          },
          bW = class extends D {
            constructor(a, b) {
              super(["JSON.TOGGLE", ...a], b);
            }
          },
          bX = class extends D {
            constructor(a, b) {
              super(["JSON.TYPE", ...a], b);
            }
          },
          bY = class extends D {
            constructor(a, b) {
              super(["keys", ...a], b);
            }
          },
          bZ = class extends D {
            constructor(a, b) {
              super(["lindex", ...a], b);
            }
          },
          b$ = class extends D {
            constructor(a, b) {
              super(["linsert", ...a], b);
            }
          },
          b_ = class extends D {
            constructor(a, b) {
              super(["llen", ...a], b);
            }
          },
          b0 = class extends D {
            constructor(a, b) {
              super(["lmove", ...a], b);
            }
          },
          b1 = class extends D {
            constructor(a, b) {
              let [c, d, e, f] = a;
              super(["LMPOP", c, ...d, e, ...("number" == typeof f ? ["COUNT", f] : [])], b);
            }
          },
          b2 = class extends D {
            constructor(a, b) {
              super(["lpop", ...a], b);
            }
          },
          b3 = class extends D {
            constructor(a, b) {
              let c = ["lpos", a[0], a[1]];
              ("number" == typeof a[2]?.rank && c.push("rank", a[2].rank),
                "number" == typeof a[2]?.count && c.push("count", a[2].count),
                "number" == typeof a[2]?.maxLen && c.push("maxLen", a[2].maxLen),
                super(c, b));
            }
          },
          b4 = class extends D {
            constructor(a, b) {
              super(["lpush", ...a], b);
            }
          },
          b5 = class extends D {
            constructor(a, b) {
              super(["lpushx", ...a], b);
            }
          },
          b6 = class extends D {
            constructor(a, b) {
              super(["lrange", ...a], b);
            }
          },
          b7 = class extends D {
            constructor(a, b) {
              super(["lrem", ...a], b);
            }
          },
          b8 = class extends D {
            constructor(a, b) {
              super(["lset", ...a], b);
            }
          },
          b9 = class extends D {
            constructor(a, b) {
              super(["ltrim", ...a], b);
            }
          },
          ca = class extends D {
            constructor(a, b) {
              super(["mget", ...(Array.isArray(a[0]) ? a[0] : a)], b);
            }
          },
          cb = class extends D {
            constructor([a], b) {
              super(["mset", ...Object.entries(a).flatMap(([a, b]) => [a, b])], b);
            }
          },
          cc = class extends D {
            constructor([a], b) {
              super(["msetnx", ...Object.entries(a).flat()], b);
            }
          },
          cd = class extends D {
            constructor(a, b) {
              super(["persist", ...a], b);
            }
          },
          ce = class extends D {
            constructor(a, b) {
              super(["pexpire", ...a], b);
            }
          },
          cf = class extends D {
            constructor(a, b) {
              super(["pexpireat", ...a], b);
            }
          },
          cg = class extends D {
            constructor(a, b) {
              super(["pfadd", ...a], b);
            }
          },
          ch = class extends D {
            constructor(a, b) {
              super(["pfcount", ...a], b);
            }
          },
          ci = class extends D {
            constructor(a, b) {
              super(["pfmerge", ...a], b);
            }
          },
          cj = class extends D {
            constructor(a, b) {
              let c = ["ping"];
              (a?.[0] !== void 0 && c.push(a[0]), super(c, b));
            }
          },
          ck = class extends D {
            constructor(a, b) {
              super(["psetex", ...a], b);
            }
          },
          cl = class extends D {
            constructor(a, b) {
              super(["pttl", ...a], b);
            }
          },
          cm = class extends D {
            constructor(a, b) {
              super(["publish", ...a], b);
            }
          },
          cn = class extends D {
            constructor(a) {
              super(["randomkey"], a);
            }
          },
          co = class extends D {
            constructor(a, b) {
              super(["rename", ...a], b);
            }
          },
          cp = class extends D {
            constructor(a, b) {
              super(["renamenx", ...a], b);
            }
          },
          cq = class extends D {
            constructor(a, b) {
              super(["rpop", ...a], b);
            }
          },
          cr = class extends D {
            constructor(a, b) {
              super(["rpush", ...a], b);
            }
          },
          cs = class extends D {
            constructor(a, b) {
              super(["rpushx", ...a], b);
            }
          },
          ct = class extends D {
            constructor(a, b) {
              super(["sadd", ...a], b);
            }
          },
          cu = class extends D {
            constructor([a, b], c) {
              let d = ["scan", a];
              ("string" == typeof b?.match && d.push("match", b.match),
                "number" == typeof b?.count && d.push("count", b.count),
                b && "withType" in b && !0 === b.withType
                  ? d.push("withtype")
                  : b && "type" in b && b.type && b.type.length > 0 && d.push("type", b.type),
                super(d, { deserialize: b?.withType ? v : u, ...c }));
            }
          },
          cv = class extends D {
            constructor(a, b) {
              super(["scard", ...a], b);
            }
          },
          cw = class extends D {
            constructor(a, b) {
              super(["script", "exists", ...a], { deserialize: (a) => a, ...b });
            }
          },
          cx = class extends D {
            constructor([a], b) {
              let c = ["script", "flush"];
              (a?.sync ? c.push("sync") : a?.async && c.push("async"), super(c, b));
            }
          },
          cy = class extends D {
            constructor(a, b) {
              super(["script", "load", ...a], b);
            }
          },
          cz = class extends D {
            constructor(a, b) {
              super(["sdiff", ...a], b);
            }
          },
          cA = class extends D {
            constructor(a, b) {
              super(["sdiffstore", ...a], b);
            }
          },
          cB = class extends D {
            constructor([a, b, c], d) {
              let e = ["set", a, b];
              (c &&
                ("nx" in c && c.nx ? e.push("nx") : "xx" in c && c.xx && e.push("xx"),
                "get" in c && c.get && e.push("get"),
                "ex" in c && "number" == typeof c.ex
                  ? e.push("ex", c.ex)
                  : "px" in c && "number" == typeof c.px
                    ? e.push("px", c.px)
                    : "exat" in c && "number" == typeof c.exat
                      ? e.push("exat", c.exat)
                      : "pxat" in c && "number" == typeof c.pxat
                        ? e.push("pxat", c.pxat)
                        : "keepTtl" in c && c.keepTtl && e.push("keepTtl")),
                super(e, d));
            }
          },
          cC = class extends D {
            constructor(a, b) {
              super(["setbit", ...a], b);
            }
          },
          cD = class extends D {
            constructor(a, b) {
              super(["setex", ...a], b);
            }
          },
          cE = class extends D {
            constructor(a, b) {
              super(["setnx", ...a], b);
            }
          },
          cF = class extends D {
            constructor(a, b) {
              super(["setrange", ...a], b);
            }
          },
          cG = class extends D {
            constructor(a, b) {
              super(["sinter", ...a], b);
            }
          },
          cH = class extends D {
            constructor(a, b) {
              let [c, d] = a,
                e = ["sintercard", c.length, ...c];
              (d?.limit !== void 0 && e.push("LIMIT", d.limit), super(e, b));
            }
          },
          cI = class extends D {
            constructor(a, b) {
              super(["sinterstore", ...a], b);
            }
          },
          cJ = class extends D {
            constructor(a, b) {
              super(["sismember", ...a], b);
            }
          },
          cK = class extends D {
            constructor(a, b) {
              super(["smembers", ...a], b);
            }
          },
          cL = class extends D {
            constructor(a, b) {
              super(["smismember", a[0], ...a[1]], b);
            }
          },
          cM = class extends D {
            constructor(a, b) {
              super(["smove", ...a], b);
            }
          },
          cN = class extends D {
            constructor([a, b], c) {
              let d = ["spop", a];
              ("number" == typeof b && d.push(b), super(d, c));
            }
          },
          cO = class extends D {
            constructor([a, b], c) {
              let d = ["srandmember", a];
              ("number" == typeof b && d.push(b), super(d, c));
            }
          },
          cP = class extends D {
            constructor(a, b) {
              super(["srem", ...a], b);
            }
          },
          cQ = class extends D {
            constructor([a, b, c], d) {
              let e = ["sscan", a, b];
              ("string" == typeof c?.match && e.push("match", c.match),
                "number" == typeof c?.count && e.push("count", c.count),
                super(e, { deserialize: u, ...d }));
            }
          },
          cR = class extends D {
            constructor(a, b) {
              super(["strlen", ...a], b);
            }
          },
          cS = class extends D {
            constructor(a, b) {
              super(["sunion", ...a], b);
            }
          },
          cT = class extends D {
            constructor(a, b) {
              super(["sunionstore", ...a], b);
            }
          },
          cU = class extends D {
            constructor(a) {
              super(["time"], a);
            }
          },
          cV = class extends D {
            constructor(a, b) {
              super(["touch", ...a], b);
            }
          },
          cW = class extends D {
            constructor(a, b) {
              super(["ttl", ...a], b);
            }
          },
          cX = class extends D {
            constructor(a, b) {
              super(["type", ...a], b);
            }
          },
          cY = class extends D {
            constructor(a, b) {
              super(["unlink", ...a], b);
            }
          },
          cZ = class extends D {
            constructor([a, b, c], d) {
              super(["XACK", a, b, ...(Array.isArray(c) ? [...c] : [c])], d);
            }
          },
          c$ = class extends D {
            constructor([a, b, c, ...d], e) {
              let f = ["XACKDEL", a, b];
              (f.push(c.toUpperCase(), "IDS", d.length, ...d), super(f, e));
            }
          },
          c_ = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["XADD", a];
              for (let [a, e] of (d &&
                (d.nomkStream && f.push("NOMKSTREAM"),
                d.trim &&
                  (f.push(d.trim.type, d.trim.comparison, d.trim.threshold),
                  void 0 !== d.trim.limit && f.push("LIMIT", d.trim.limit))),
              f.push(b),
              Object.entries(c)))
                f.push(a, e);
              super(f, e);
            }
          },
          c0 = class extends D {
            constructor([a, b, c, d, e, f], g) {
              let h = [];
              ("number" == typeof f?.count && h.push("COUNT", f.count),
                f?.justId && h.push("JUSTID"),
                super(["XAUTOCLAIM", a, b, c, d, e, ...h], g));
            }
          },
          c1 = class extends D {
            constructor([a, b, c, d, e, f], g) {
              let h = Array.isArray(e) ? [...e] : [e],
                i = [];
              (f?.idleMS !== void 0 && i.push("IDLE", f.idleMS),
                f?.timeMS !== void 0 && i.push("TIME", f.timeMS),
                f?.retryCount !== void 0 && i.push("RETRYCOUNT", f.retryCount),
                f?.force && i.push("FORCE"),
                f?.justId && i.push("JUSTID"),
                f?.lastId && i.push("LASTID", f.lastId),
                super(["XCLAIM", a, b, c, d, ...h, ...i], g));
            }
          },
          c2 = class extends D {
            constructor([a, b], c) {
              super(["XDEL", a, ...(Array.isArray(b) ? [...b] : [b])], c);
            }
          },
          c3 = class extends D {
            constructor([a, b, ...c], d) {
              let e = ["XDELEX", a];
              (b && e.push(b.toUpperCase()), e.push("IDS", c.length, ...c), super(e, d));
            }
          },
          c4 = class extends D {
            constructor([a, b], c) {
              let d = ["XGROUP"];
              switch (b.type) {
                case "CREATE":
                  (d.push("CREATE", a, b.group, b.id),
                    b.options &&
                      (b.options.MKSTREAM && d.push("MKSTREAM"),
                      void 0 !== b.options.ENTRIESREAD &&
                        d.push("ENTRIESREAD", b.options.ENTRIESREAD.toString())));
                  break;
                case "CREATECONSUMER":
                  d.push("CREATECONSUMER", a, b.group, b.consumer);
                  break;
                case "DELCONSUMER":
                  d.push("DELCONSUMER", a, b.group, b.consumer);
                  break;
                case "DESTROY":
                  d.push("DESTROY", a, b.group);
                  break;
                case "SETID":
                  (d.push("SETID", a, b.group, b.id),
                    b.options?.ENTRIESREAD !== void 0 &&
                      d.push("ENTRIESREAD", b.options.ENTRIESREAD.toString()));
                  break;
                default:
                  throw Error("Invalid XGROUP");
              }
              super(d, c);
            }
          },
          c5 = class extends D {
            constructor([a, b], c) {
              let d = [];
              ("CONSUMERS" === b.type ? d.push("CONSUMERS", a, b.group) : d.push("GROUPS", a),
                super(["XINFO", ...d], c));
            }
          },
          c6 = class extends D {
            constructor(a, b) {
              super(["XLEN", ...a], b);
            }
          },
          c7 = class extends D {
            constructor([a, b, c, d, e, f], g) {
              let h =
                f?.consumer === void 0
                  ? []
                  : Array.isArray(f.consumer)
                    ? [...f.consumer]
                    : [f.consumer];
              super(
                ["XPENDING", a, b, ...(f?.idleTime ? ["IDLE", f.idleTime] : []), c, d, e, ...h],
                g,
              );
            }
          },
          c8 = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["XRANGE", a, b, c];
              ("number" == typeof d && f.push("COUNT", d),
                super(f, {
                  deserialize: (a) =>
                    (function (a) {
                      let b = {};
                      for (let c of a)
                        for (let a = 0; a < c.length; a += 2) {
                          let d = c[a],
                            e = c[a + 1];
                          Object.prototype.hasOwnProperty.call(b, d) || w(b, d, {});
                          for (let a = 0; a < e.length; a += 2) {
                            let c = e[a],
                              f = e[a + 1];
                            try {
                              w(b[d], c, r(f));
                            } catch {
                              w(b[d], c, f);
                            }
                          }
                        }
                      return b;
                    })(a),
                  ...e,
                }));
            }
          },
          c9 = class extends D {
            constructor([a, b, c], d) {
              if (Array.isArray(a) && Array.isArray(b) && a.length !== b.length)
                throw Error(
                  "ERR Unbalanced XREAD list of streams: for each stream key an ID or '$' must be specified",
                );
              let e = [];
              ("number" == typeof c?.count && e.push("COUNT", c.count),
                "number" == typeof c?.blockMS && e.push("BLOCK", c.blockMS),
                e.push(
                  "STREAMS",
                  ...(Array.isArray(a) ? [...a] : [a]),
                  ...(Array.isArray(b) ? [...b] : [b]),
                ),
                super(["XREAD", ...e], d));
            }
          },
          da = class extends D {
            constructor([a, b, c, d, e], f) {
              if (Array.isArray(c) && Array.isArray(d) && c.length !== d.length)
                throw Error(
                  "ERR Unbalanced XREADGROUP list of streams: for each stream key an ID or '$' must be specified",
                );
              let g = [];
              ("number" == typeof e?.count && g.push("COUNT", e.count),
                "number" == typeof e?.blockMS && g.push("BLOCK", e.blockMS),
                "boolean" == typeof e?.NOACK && e.NOACK && g.push("NOACK"),
                g.push(
                  "STREAMS",
                  ...(Array.isArray(c) ? [...c] : [c]),
                  ...(Array.isArray(d) ? [...d] : [d]),
                ),
                super(["XREADGROUP", "GROUP", a, b, ...g], f));
            }
          },
          db = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["XREVRANGE", a, b, c];
              ("number" == typeof d && f.push("COUNT", d),
                super(f, {
                  deserialize: (a) =>
                    (function (a) {
                      let b = {};
                      for (let c of a)
                        for (let a = 0; a < c.length; a += 2) {
                          let d = c[a],
                            e = c[a + 1];
                          Object.prototype.hasOwnProperty.call(b, d) || w(b, d, {});
                          for (let a = 0; a < e.length; a += 2) {
                            let c = e[a],
                              f = e[a + 1];
                            try {
                              w(b[d], c, r(f));
                            } catch {
                              w(b[d], c, f);
                            }
                          }
                        }
                      return b;
                    })(a),
                  ...e,
                }));
            }
          },
          dc = class extends D {
            constructor([a, b], c) {
              let { limit: d, strategy: e, threshold: f, exactness: g = "~" } = b;
              super(["XTRIM", a, e, g, f, ...(void 0 === d ? [] : ["LIMIT", d])], c);
            }
          },
          dd = class extends D {
            constructor([a, b, ...c], d) {
              let e = ["zadd", a];
              ("nx" in b && b.nx ? e.push("nx") : "xx" in b && b.xx && e.push("xx"),
                "ch" in b && b.ch && e.push("ch"),
                "incr" in b && b.incr && e.push("incr"),
                "lt" in b && b.lt ? e.push("lt") : "gt" in b && b.gt && e.push("gt"),
                "score" in b && "member" in b && e.push(b.score, b.member),
                e.push(...c.flatMap(({ score: a, member: b }) => [a, b])),
                super(e, d));
            }
          },
          de = class extends D {
            constructor(a, b) {
              super(["zcard", ...a], b);
            }
          },
          df = class extends D {
            constructor(a, b) {
              super(["zcount", ...a], b);
            }
          },
          dg = class extends D {
            constructor(a, b) {
              super(["zincrby", ...a], b);
            }
          },
          dh = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["zinterstore", a, b];
              (Array.isArray(c) ? f.push(...c) : f.push(c),
                d &&
                  ("weights" in d && d.weights
                    ? f.push("weights", ...d.weights)
                    : "weight" in d && "number" == typeof d.weight && f.push("weights", d.weight),
                  "aggregate" in d && f.push("aggregate", d.aggregate)),
                super(f, e));
            }
          },
          di = class extends D {
            constructor(a, b) {
              super(["zlexcount", ...a], b);
            }
          },
          dj = class extends D {
            constructor([a, b], c) {
              let d = ["zpopmax", a];
              ("number" == typeof b && d.push(b), super(d, c));
            }
          },
          dk = class extends D {
            constructor([a, b], c) {
              let d = ["zpopmin", a];
              ("number" == typeof b && d.push(b), super(d, c));
            }
          },
          dl = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["zrange", a, b, c];
              (d?.byScore && f.push("byscore"),
                d?.byLex && f.push("bylex"),
                d?.rev && f.push("rev"),
                d?.count !== void 0 && void 0 !== d.offset && f.push("limit", d.offset, d.count),
                d?.withScores && f.push("withscores"),
                super(f, e));
            }
          },
          dm = class extends D {
            constructor(a, b) {
              super(["zrank", ...a], b);
            }
          },
          dn = class extends D {
            constructor(a, b) {
              super(["zrem", ...a], b);
            }
          },
          dp = class extends D {
            constructor(a, b) {
              super(["zremrangebylex", ...a], b);
            }
          },
          dq = class extends D {
            constructor(a, b) {
              super(["zremrangebyrank", ...a], b);
            }
          },
          dr = class extends D {
            constructor(a, b) {
              super(["zremrangebyscore", ...a], b);
            }
          },
          ds = class extends D {
            constructor(a, b) {
              super(["zrevrank", ...a], b);
            }
          },
          dt = class extends D {
            constructor([a, b, c], d) {
              let e = ["zscan", a, b];
              ("string" == typeof c?.match && e.push("match", c.match),
                "number" == typeof c?.count && e.push("count", c.count),
                super(e, { deserialize: u, ...d }));
            }
          },
          du = class extends D {
            constructor(a, b) {
              super(["zscore", ...a], b);
            }
          },
          dv = class extends D {
            constructor([a, b, c], d) {
              let e = ["zunion", a];
              (Array.isArray(b) ? e.push(...b) : e.push(b),
                c &&
                  ("weights" in c && c.weights
                    ? e.push("weights", ...c.weights)
                    : "weight" in c && "number" == typeof c.weight && e.push("weights", c.weight),
                  "aggregate" in c && e.push("aggregate", c.aggregate),
                  c.withScores && e.push("withscores")),
                super(e, d));
            }
          },
          dw = class extends D {
            constructor([a, b, c, d], e) {
              let f = ["zunionstore", a, b];
              (Array.isArray(c) ? f.push(...c) : f.push(c),
                d &&
                  ("weights" in d && d.weights
                    ? f.push("weights", ...d.weights)
                    : "weight" in d && "number" == typeof d.weight && f.push("weights", d.weight),
                  "aggregate" in d && f.push("aggregate", d.aggregate)),
                super(f, e));
            }
          },
          dx = class extends D {
            constructor(a, b) {
              super(["zdiffstore", ...a], b);
            }
          },
          dy = class extends D {
            constructor(a, b) {
              let [c, d] = a;
              super(["zmscore", c, ...d], b);
            }
          },
          dz = class {
            client;
            commands;
            commandOptions;
            multiExec;
            constructor(a) {
              if (
                ((this.client = a.client),
                (this.commands = []),
                (this.commandOptions = a.commandOptions),
                (this.multiExec = a.multiExec ?? !1),
                this.commandOptions?.latencyLogging)
              ) {
                let a = this.exec.bind(this);
                this.exec = async (b) => {
                  let c = performance.now(),
                    d = await (b ? a(b) : a()),
                    e = (performance.now() - c).toFixed(2);
                  return (
                    console.log(
                      `Latency for \x1b[38;2;19;185;39m${this.multiExec ? ["MULTI-EXEC"] : ["PIPELINE"].toString().toUpperCase()}\x1b[0m: \x1b[38;2;0;255;255m${e} ms\x1b[0m`,
                    ),
                    d
                  );
                };
              }
            }
            exec = async (a) => {
              if (0 === this.commands.length) throw Error("Pipeline is empty");
              let b = this.multiExec ? ["multi-exec"] : ["pipeline"],
                c = await this.client.request({
                  path: b,
                  body: Object.values(this.commands).map((a) => a.command),
                });
              return a?.keepErrors
                ? c.map(({ error: a, result: b }, c) => ({
                    error: a,
                    result: this.commands[c].deserialize(b),
                  }))
                : c.map(({ error: a, result: b }, c) => {
                    if (a)
                      throw new o(
                        `Command ${c + 1} [ ${this.commands[c].command[0]} ] failed: ${a}`,
                      );
                    return this.commands[c].deserialize(b);
                  });
            };
            length() {
              return this.commands.length;
            }
            chain(a) {
              return (this.commands.push(a), this);
            }
            append = (...a) => this.chain(new _(a, this.commandOptions));
            arcount = (...a) => this.chain(new aa(a, this.commandOptions));
            ardel = (...a) => this.chain(new ab(a, this.commandOptions));
            ardelrange = (...a) => this.chain(new ac(a, this.commandOptions));
            arget = (...a) => this.chain(new ad(a, this.commandOptions));
            argetrange = (...a) => this.chain(new ae(a, this.commandOptions));
            argrep = (a, b, c, d) => this.chain(new af([a, b, c, d], this.commandOptions));
            arinfo = (...a) => this.chain(new ah(a, this.commandOptions));
            arinsert = (a, ...b) => this.chain(new ai([a, ...b], this.commandOptions));
            arlastitems = (...a) => this.chain(new aj(a, this.commandOptions));
            arlen = (...a) => this.chain(new ak(a, this.commandOptions));
            armget = (...a) => this.chain(new al(a, this.commandOptions));
            armset = (a, b) => this.chain(new am([a, b], this.commandOptions));
            arnext = (...a) => this.chain(new an(a, this.commandOptions));
            arop = (a, b, c, d) => this.chain(new ao([a, b, c, d], this.commandOptions));
            arring = (a, b, ...c) => this.chain(new ap([a, b, ...c], this.commandOptions));
            arscan = (...a) => this.chain(new aq(a, this.commandOptions));
            arseek = (...a) => this.chain(new ar(a, this.commandOptions));
            arset = (a, b, ...c) => this.chain(new as([a, b, ...c], this.commandOptions));
            bitcount = (...a) => this.chain(new at(a, this.commandOptions));
            bitfield = (...a) => new au(a, this.client, this.commandOptions, this.chain.bind(this));
            bitop = (a, b, c, ...d) => this.chain(new av([a, b, c, ...d], this.commandOptions));
            bitpos = (...a) => this.chain(new aw(a, this.commandOptions));
            clientSetinfo = (...a) => this.chain(new ax(a, this.commandOptions));
            copy = (...a) => this.chain(new ay(a, this.commandOptions));
            zdiffstore = (...a) => this.chain(new dx(a, this.commandOptions));
            dbsize = () => this.chain(new az(this.commandOptions));
            decr = (...a) => this.chain(new aA(a, this.commandOptions));
            decrby = (...a) => this.chain(new aB(a, this.commandOptions));
            del = (...a) => this.chain(new aC(a, this.commandOptions));
            echo = (...a) => this.chain(new aD(a, this.commandOptions));
            evalRo = (...a) => this.chain(new aE(a, this.commandOptions));
            eval = (...a) => this.chain(new aF(a, this.commandOptions));
            evalshaRo = (...a) => this.chain(new aG(a, this.commandOptions));
            evalsha = (...a) => this.chain(new aH(a, this.commandOptions));
            exists = (...a) => this.chain(new aI(a, this.commandOptions));
            expire = (...a) => this.chain(new aJ(a, this.commandOptions));
            expireat = (...a) => this.chain(new aK(a, this.commandOptions));
            flushall = (a) => this.chain(new aN(a, this.commandOptions));
            flushdb = (...a) => this.chain(new aO(a, this.commandOptions));
            geoadd = (...a) => this.chain(new aW(a, this.commandOptions));
            geodist = (...a) => this.chain(new aX(a, this.commandOptions));
            geopos = (...a) => this.chain(new aZ(a, this.commandOptions));
            geohash = (...a) => this.chain(new aY(a, this.commandOptions));
            geosearch = (...a) => this.chain(new a$(a, this.commandOptions));
            geosearchstore = (...a) => this.chain(new a_(a, this.commandOptions));
            get = (...a) => this.chain(new a0(a, this.commandOptions));
            getbit = (...a) => this.chain(new a1(a, this.commandOptions));
            getdel = (...a) => this.chain(new a2(a, this.commandOptions));
            getex = (...a) => this.chain(new a3(a, this.commandOptions));
            getrange = (...a) => this.chain(new a4(a, this.commandOptions));
            getset = (a, b) => this.chain(new a5([a, b], this.commandOptions));
            hdel = (...a) => this.chain(new a6(a, this.commandOptions));
            hexists = (...a) => this.chain(new a7(a, this.commandOptions));
            hexpire = (...a) => this.chain(new a8(a, this.commandOptions));
            hexpireat = (...a) => this.chain(new a9(a, this.commandOptions));
            hexpiretime = (...a) => this.chain(new ba(a, this.commandOptions));
            httl = (...a) => this.chain(new bw(a, this.commandOptions));
            hpexpire = (...a) => this.chain(new bc(a, this.commandOptions));
            hpexpireat = (...a) => this.chain(new bd(a, this.commandOptions));
            hpexpiretime = (...a) => this.chain(new be(a, this.commandOptions));
            hpttl = (...a) => this.chain(new bf(a, this.commandOptions));
            hpersist = (...a) => this.chain(new bb(a, this.commandOptions));
            hget = (...a) => this.chain(new bg(a, this.commandOptions));
            hgetall = (...a) => this.chain(new bh(a, this.commandOptions));
            hgetdel = (...a) => this.chain(new bk(a, this.commandOptions));
            hgetex = (...a) => this.chain(new bl(a, this.commandOptions));
            hincrby = (...a) => this.chain(new bm(a, this.commandOptions));
            hincrbyfloat = (...a) => this.chain(new bn(a, this.commandOptions));
            hkeys = (...a) => this.chain(new bo(a, this.commandOptions));
            hlen = (...a) => this.chain(new bp(a, this.commandOptions));
            hmget = (...a) => this.chain(new bj(a, this.commandOptions));
            hmset = (a, b) => this.chain(new bq([a, b], this.commandOptions));
            hrandfield = (a, b, c) => this.chain(new $([a, b, c], this.commandOptions));
            hscan = (...a) => this.chain(new br(a, this.commandOptions));
            hset = (a, b) => this.chain(new bs([a, b], this.commandOptions));
            hsetex = (...a) => this.chain(new bt(a, this.commandOptions));
            hsetnx = (a, b, c) => this.chain(new bu([a, b, c], this.commandOptions));
            hstrlen = (...a) => this.chain(new bv(a, this.commandOptions));
            hvals = (...a) => this.chain(new bx(a, this.commandOptions));
            incr = (...a) => this.chain(new by(a, this.commandOptions));
            incrby = (...a) => this.chain(new bz(a, this.commandOptions));
            incrbyfloat = (...a) => this.chain(new bA(a, this.commandOptions));
            keys = (...a) => this.chain(new bY(a, this.commandOptions));
            lindex = (...a) => this.chain(new bZ(a, this.commandOptions));
            linsert = (a, b, c, d) => this.chain(new b$([a, b, c, d], this.commandOptions));
            llen = (...a) => this.chain(new b_(a, this.commandOptions));
            lmove = (...a) => this.chain(new b0(a, this.commandOptions));
            lpop = (...a) => this.chain(new b2(a, this.commandOptions));
            lmpop = (...a) => this.chain(new b1(a, this.commandOptions));
            lpos = (...a) => this.chain(new b3(a, this.commandOptions));
            lpush = (a, ...b) => this.chain(new b4([a, ...b], this.commandOptions));
            lpushx = (a, ...b) => this.chain(new b5([a, ...b], this.commandOptions));
            lrange = (...a) => this.chain(new b6(a, this.commandOptions));
            lrem = (a, b, c) => this.chain(new b7([a, b, c], this.commandOptions));
            lset = (a, b, c) => this.chain(new b8([a, b, c], this.commandOptions));
            ltrim = (...a) => this.chain(new b9(a, this.commandOptions));
            mget = (...a) => this.chain(new ca(a, this.commandOptions));
            mset = (a) => this.chain(new cb([a], this.commandOptions));
            msetnx = (a) => this.chain(new cc([a], this.commandOptions));
            persist = (...a) => this.chain(new cd(a, this.commandOptions));
            pexpire = (...a) => this.chain(new ce(a, this.commandOptions));
            pexpireat = (...a) => this.chain(new cf(a, this.commandOptions));
            pfadd = (...a) => this.chain(new cg(a, this.commandOptions));
            pfcount = (...a) => this.chain(new ch(a, this.commandOptions));
            pfmerge = (...a) => this.chain(new ci(a, this.commandOptions));
            ping = (a) => this.chain(new cj(a, this.commandOptions));
            psetex = (a, b, c) => this.chain(new ck([a, b, c], this.commandOptions));
            pttl = (...a) => this.chain(new cl(a, this.commandOptions));
            publish = (...a) => this.chain(new cm(a, this.commandOptions));
            randomkey = () => this.chain(new cn(this.commandOptions));
            rename = (...a) => this.chain(new co(a, this.commandOptions));
            renamenx = (...a) => this.chain(new cp(a, this.commandOptions));
            rpop = (...a) => this.chain(new cq(a, this.commandOptions));
            rpush = (a, ...b) => this.chain(new cr([a, ...b], this.commandOptions));
            rpushx = (a, ...b) => this.chain(new cs([a, ...b], this.commandOptions));
            sadd = (a, b, ...c) => this.chain(new ct([a, b, ...c], this.commandOptions));
            scan = (...a) => this.chain(new cu(a, this.commandOptions));
            scard = (...a) => this.chain(new cv(a, this.commandOptions));
            scriptExists = (...a) => this.chain(new cw(a, this.commandOptions));
            scriptFlush = (...a) => this.chain(new cx(a, this.commandOptions));
            scriptLoad = (...a) => this.chain(new cy(a, this.commandOptions));
            sdiff = (...a) => this.chain(new cz(a, this.commandOptions));
            sdiffstore = (...a) => this.chain(new cA(a, this.commandOptions));
            set = (a, b, c) => this.chain(new cB([a, b, c], this.commandOptions));
            setbit = (...a) => this.chain(new cC(a, this.commandOptions));
            setex = (a, b, c) => this.chain(new cD([a, b, c], this.commandOptions));
            setnx = (a, b) => this.chain(new cE([a, b], this.commandOptions));
            setrange = (...a) => this.chain(new cF(a, this.commandOptions));
            sinter = (...a) => this.chain(new cG(a, this.commandOptions));
            sintercard = (...a) => this.chain(new cH(a, this.commandOptions));
            sinterstore = (...a) => this.chain(new cI(a, this.commandOptions));
            sismember = (a, b) => this.chain(new cJ([a, b], this.commandOptions));
            smembers = (...a) => this.chain(new cK(a, this.commandOptions));
            smismember = (a, b) => this.chain(new cL([a, b], this.commandOptions));
            smove = (a, b, c) => this.chain(new cM([a, b, c], this.commandOptions));
            spop = (...a) => this.chain(new cN(a, this.commandOptions));
            srandmember = (...a) => this.chain(new cO(a, this.commandOptions));
            srem = (a, ...b) => this.chain(new cP([a, ...b], this.commandOptions));
            sscan = (...a) => this.chain(new cQ(a, this.commandOptions));
            strlen = (...a) => this.chain(new cR(a, this.commandOptions));
            sunion = (...a) => this.chain(new cS(a, this.commandOptions));
            sunionstore = (...a) => this.chain(new cT(a, this.commandOptions));
            time = () => this.chain(new cU(this.commandOptions));
            touch = (...a) => this.chain(new cV(a, this.commandOptions));
            ttl = (...a) => this.chain(new cW(a, this.commandOptions));
            type = (...a) => this.chain(new cX(a, this.commandOptions));
            unlink = (...a) => this.chain(new cY(a, this.commandOptions));
            zadd = (...a) => (
              "score" in a[1],
              this.chain(new dd([a[0], a[1], ...a.slice(2)], this.commandOptions))
            );
            xadd = (...a) => this.chain(new c_(a, this.commandOptions));
            xack = (...a) => this.chain(new cZ(a, this.commandOptions));
            xackdel = (...a) => this.chain(new c$(a, this.commandOptions));
            xdel = (...a) => this.chain(new c2(a, this.commandOptions));
            xdelex = (...a) => this.chain(new c3(a, this.commandOptions));
            xgroup = (...a) => this.chain(new c4(a, this.commandOptions));
            xread = (...a) => this.chain(new c9(a, this.commandOptions));
            xreadgroup = (...a) => this.chain(new da(a, this.commandOptions));
            xinfo = (...a) => this.chain(new c5(a, this.commandOptions));
            xlen = (...a) => this.chain(new c6(a, this.commandOptions));
            xpending = (...a) => this.chain(new c7(a, this.commandOptions));
            xclaim = (...a) => this.chain(new c1(a, this.commandOptions));
            xautoclaim = (...a) => this.chain(new c0(a, this.commandOptions));
            xtrim = (...a) => this.chain(new dc(a, this.commandOptions));
            xrange = (...a) => this.chain(new c8(a, this.commandOptions));
            xrevrange = (...a) => this.chain(new db(a, this.commandOptions));
            zcard = (...a) => this.chain(new de(a, this.commandOptions));
            zcount = (...a) => this.chain(new df(a, this.commandOptions));
            zincrby = (a, b, c) => this.chain(new dg([a, b, c], this.commandOptions));
            zinterstore = (...a) => this.chain(new dh(a, this.commandOptions));
            zlexcount = (...a) => this.chain(new di(a, this.commandOptions));
            zmscore = (...a) => this.chain(new dy(a, this.commandOptions));
            zpopmax = (...a) => this.chain(new dj(a, this.commandOptions));
            zpopmin = (...a) => this.chain(new dk(a, this.commandOptions));
            zrange = (...a) => this.chain(new dl(a, this.commandOptions));
            zrank = (a, b) => this.chain(new dm([a, b], this.commandOptions));
            zrem = (a, ...b) => this.chain(new dn([a, ...b], this.commandOptions));
            zremrangebylex = (...a) => this.chain(new dp(a, this.commandOptions));
            zremrangebyrank = (...a) => this.chain(new dq(a, this.commandOptions));
            zremrangebyscore = (...a) => this.chain(new dr(a, this.commandOptions));
            zrevrank = (a, b) => this.chain(new ds([a, b], this.commandOptions));
            zscan = (...a) => this.chain(new dt(a, this.commandOptions));
            zscore = (a, b) => this.chain(new du([a, b], this.commandOptions));
            zunionstore = (...a) => this.chain(new dw(a, this.commandOptions));
            zunion = (...a) => this.chain(new dv(a, this.commandOptions));
            get json() {
              return {
                arrappend: (...a) => this.chain(new bB(a, this.commandOptions)),
                arrindex: (...a) => this.chain(new bC(a, this.commandOptions)),
                arrinsert: (...a) => this.chain(new bD(a, this.commandOptions)),
                arrlen: (...a) => this.chain(new bE(a, this.commandOptions)),
                arrpop: (...a) => this.chain(new bF(a, this.commandOptions)),
                arrtrim: (...a) => this.chain(new bG(a, this.commandOptions)),
                clear: (...a) => this.chain(new bH(a, this.commandOptions)),
                del: (...a) => this.chain(new bI(a, this.commandOptions)),
                forget: (...a) => this.chain(new bJ(a, this.commandOptions)),
                get: (...a) => this.chain(new bK(a, this.commandOptions)),
                merge: (...a) => this.chain(new bL(a, this.commandOptions)),
                mget: (...a) => this.chain(new bM(a, this.commandOptions)),
                mset: (...a) => this.chain(new bN(a, this.commandOptions)),
                numincrby: (...a) => this.chain(new bO(a, this.commandOptions)),
                nummultby: (...a) => this.chain(new bP(a, this.commandOptions)),
                objkeys: (...a) => this.chain(new bQ(a, this.commandOptions)),
                objlen: (...a) => this.chain(new bR(a, this.commandOptions)),
                resp: (...a) => this.chain(new bS(a, this.commandOptions)),
                set: (...a) => this.chain(new bT(a, this.commandOptions)),
                strappend: (...a) => this.chain(new bU(a, this.commandOptions)),
                strlen: (...a) => this.chain(new bV(a, this.commandOptions)),
                toggle: (...a) => this.chain(new bW(a, this.commandOptions)),
                type: (...a) => this.chain(new bX(a, this.commandOptions)),
              };
            }
            get functions() {
              return {
                load: (...a) => this.chain(new aT(a, this.commandOptions)),
                list: (...a) => this.chain(new aR(a, this.commandOptions)),
                delete: (...a) => this.chain(new aP(a, this.commandOptions)),
                flush: () => this.chain(new aQ(this.commandOptions)),
                stats: () => this.chain(new aU(this.commandOptions)),
                call: (...a) => this.chain(new aL(a, this.commandOptions)),
                callRo: (...a) => this.chain(new aM(a, this.commandOptions)),
              };
            }
          },
          dA = new Set([
            "arcount",
            "arget",
            "argetrange",
            "argrep",
            "arinfo",
            "arlastitems",
            "arlen",
            "armget",
            "arnext",
            "arop",
            "arscan",
            "get",
            "getrange",
            "mget",
            "strlen",
            "bitcount",
            "bitpos",
            "getbit",
            "hexists",
            "hget",
            "hgetall",
            "hkeys",
            "hlen",
            "hmget",
            "hrandfield",
            "hscan",
            "hstrlen",
            "httl",
            "hvals",
            "hexpiretime",
            "hpexpiretime",
            "hpttl",
            "lindex",
            "llen",
            "lpos",
            "lrange",
            "scard",
            "sdiff",
            "sinter",
            "sintercard",
            "sismember",
            "smembers",
            "smismember",
            "srandmember",
            "sscan",
            "sunion",
            "zcard",
            "zcount",
            "zlexcount",
            "zmscore",
            "zrange",
            "zrank",
            "zrevrank",
            "zscan",
            "zscore",
            "zunion",
            "exists",
            "type",
            "ttl",
            "pttl",
            "randomkey",
            "touch",
            "pfcount",
            "xinfo",
            "xlen",
            "xpending",
            "xrange",
            "xread",
            "xrevrange",
            "geodist",
            "geohash",
            "geopos",
            "geosearch",
            "scriptExists",
            "evalRo",
            "evalshaRo",
            "dbsize",
            "echo",
            "ping",
            "time",
            "scan",
            "keys",
            "arrindex",
            "arrlen",
            "objkeys",
            "objlen",
            "resp",
            "list",
            "stats",
            "callRo",
          ]),
          dB = new Set([
            "scan",
            "keys",
            "flushdb",
            "flushall",
            "dbsize",
            "hscan",
            "hgetall",
            "hkeys",
            "lrange",
            "sscan",
            "smembers",
            "xrange",
            "xrevrange",
            "zscan",
            "zrange",
            "exec",
          ]),
          dC = class {
            pipelinePromises = new WeakMap();
            activeReadPipeline = null;
            activeWritePipeline = null;
            readIndex = 0;
            writeIndex = 0;
            redis;
            pipeline;
            pipelineCounter = 0;
            constructor(a) {
              ((this.redis = a), (this.pipeline = a.pipeline()));
            }
            async withAutoPipeline(a, b) {
              let c = "read" === a,
                d = c ? this.activeReadPipeline : this.activeWritePipeline,
                e = d ?? this.redis.pipeline();
              (b(e),
                d ||
                  (c
                    ? ((this.activeReadPipeline = e), (this.readIndex = 0))
                    : ((this.activeWritePipeline = e), (this.writeIndex = 0))));
              let f = c ? this.readIndex++ : this.writeIndex++;
              c && this.readIndex >= 1e3
                ? (this.activeReadPipeline = null)
                : !c && this.writeIndex >= 1e3 && (this.activeWritePipeline = null);
              let g = this.deferExecution().then(() => {
                  if (!this.pipelinePromises.has(e)) {
                    let a = e.exec({ keepErrors: !0 });
                    ((this.pipelineCounter += 1),
                      this.pipelinePromises.set(e, a),
                      this.activeReadPipeline === e && (this.activeReadPipeline = null),
                      this.activeWritePipeline === e && (this.activeWritePipeline = null));
                  }
                  return this.pipelinePromises.get(e);
                }),
                h = (await g)[f];
              if (h.error) throw new o(`Command failed: ${h.error}`);
              return h.result;
            }
            async deferExecution() {
              (await Promise.resolve(), await Promise.resolve());
            }
          },
          dD = class extends D {
            constructor(a, b) {
              super([], {
                ...b,
                headers: {
                  Accept: "text/event-stream",
                  "Cache-Control": "no-cache",
                  Connection: "keep-alive",
                },
                path: ["psubscribe", ...a],
                streamOptions: {
                  isStreaming: !0,
                  onMessage: b?.streamOptions?.onMessage,
                  signal: b?.streamOptions?.signal,
                },
              });
            }
          },
          dE = class extends EventTarget {
            subscriptions;
            client;
            listeners;
            opts;
            constructor(a, b, c = !1, d) {
              for (let e of (super(),
              (this.client = a),
              (this.subscriptions = new Map()),
              (this.listeners = new Map()),
              (this.opts = d),
              b))
                c ? this.subscribeToPattern(e) : this.subscribeToChannel(e);
            }
            subscribeToChannel(a) {
              let b = new AbortController(),
                c = new dF([a], {
                  streamOptions: { signal: b.signal, onMessage: (a) => this.handleMessage(a, !1) },
                });
              (c.exec(this.client).catch((a) => {
                "AbortError" !== a.name && this.dispatchToListeners("error", a);
              }),
                this.subscriptions.set(a, { command: c, controller: b, isPattern: !1 }));
            }
            subscribeToPattern(a) {
              let b = new AbortController(),
                c = new dD([a], {
                  streamOptions: { signal: b.signal, onMessage: (a) => this.handleMessage(a, !0) },
                });
              (c.exec(this.client).catch((a) => {
                "AbortError" !== a.name && this.dispatchToListeners("error", a);
              }),
                this.subscriptions.set(a, { command: c, controller: b, isPattern: !0 }));
            }
            handleMessage(a, b) {
              let c = a.replace(/^data:\s*/, ""),
                d = c.indexOf(","),
                e = c.indexOf(",", d + 1),
                f = b ? c.indexOf(",", e + 1) : -1;
              if (-1 !== d && -1 !== e) {
                let a = c.slice(0, d);
                if (b && "pmessage" === a && -1 !== f) {
                  let a = c.slice(d + 1, e),
                    b = c.slice(e + 1, f),
                    g = c.slice(f + 1);
                  try {
                    let c = this.opts?.automaticDeserialization === !1 ? g : dG(g);
                    (this.dispatchToListeners("pmessage", { pattern: a, channel: b, message: c }),
                      this.dispatchToListeners(`pmessage:${a}`, {
                        pattern: a,
                        channel: b,
                        message: c,
                      }));
                  } catch (a) {
                    this.dispatchToListeners("error", Error(`Failed to parse message: ${a}`));
                  }
                } else {
                  let b = c.slice(d + 1, e),
                    f = c.slice(e + 1);
                  try {
                    if (
                      "subscribe" === a ||
                      "psubscribe" === a ||
                      "unsubscribe" === a ||
                      "punsubscribe" === a
                    ) {
                      let b = Number.parseInt(f);
                      this.dispatchToListeners(a, b);
                    } else {
                      let c = this.opts?.automaticDeserialization === !1 ? f : dG(f);
                      (this.dispatchToListeners(a, { channel: b, message: c }),
                        this.dispatchToListeners(`${a}:${b}`, { channel: b, message: c }));
                    }
                  } catch (a) {
                    this.dispatchToListeners("error", Error(`Failed to parse message: ${a}`));
                  }
                }
              }
            }
            dispatchToListeners(a, b) {
              let c = this.listeners.get(a);
              if (c) for (let a of c) a(b);
            }
            on(a, b) {
              (this.listeners.has(a) || this.listeners.set(a, new Set()),
                this.listeners.get(a)?.add(b));
            }
            removeAllListeners() {
              this.listeners.clear();
            }
            async unsubscribe(a) {
              if (a)
                for (let b of a) {
                  let a = this.subscriptions.get(b);
                  if (a) {
                    try {
                      a.controller.abort();
                    } catch {}
                    this.subscriptions.delete(b);
                  }
                }
              else {
                for (let a of this.subscriptions.values())
                  try {
                    a.controller.abort();
                  } catch {}
                (this.subscriptions.clear(), this.removeAllListeners());
              }
            }
            getSubscribedChannels() {
              return [...this.subscriptions.keys()];
            }
          },
          dF = class extends D {
            constructor(a, b) {
              super([], {
                ...b,
                headers: {
                  Accept: "text/event-stream",
                  "Cache-Control": "no-cache",
                  Connection: "keep-alive",
                },
                path: ["subscribe", ...a],
                streamOptions: {
                  isStreaming: !0,
                  onMessage: b?.streamOptions?.onMessage,
                  signal: b?.streamOptions?.signal,
                },
              });
            }
          },
          dG = (a) => {
            try {
              return JSON.parse(a);
            } catch {
              return a;
            }
          },
          dH = class {
            script;
            sha1;
            initPromise;
            redis;
            constructor(a, b) {
              ((this.redis = a), (this.script = b), (this.sha1 = ""), this.init(b));
            }
            init(a) {
              return (
                this.initPromise ||
                  (this.initPromise = this.digest(a).then((a) => {
                    this.sha1 = a;
                  })),
                this.initPromise
              );
            }
            async eval(a, b) {
              return (await this.init(this.script), await this.redis.eval(this.script, a, b));
            }
            async evalsha(a, b) {
              return (await this.init(this.script), await this.redis.evalsha(this.sha1, a, b));
            }
            async exec(a, b) {
              return (
                await this.init(this.script),
                await this.redis.evalsha(this.sha1, a, b).catch(async (c) => {
                  if (c instanceof Error && c.message.toLowerCase().includes("noscript"))
                    return await this.redis.eval(this.script, a, b);
                  throw c;
                })
              );
            }
            async digest(a) {
              let b = new TextEncoder().encode(a);
              return [...new Uint8Array(await j.digest("SHA-1", b))]
                .map((a) => a.toString(16).padStart(2, "0"))
                .join("");
            }
          },
          dI = class {
            script;
            sha1;
            initPromise;
            redis;
            constructor(a, b) {
              ((this.redis = a), (this.sha1 = ""), (this.script = b), this.init(b));
            }
            init(a) {
              return (
                this.initPromise ||
                  (this.initPromise = this.digest(a).then((a) => {
                    this.sha1 = a;
                  })),
                this.initPromise
              );
            }
            async evalRo(a, b) {
              return (await this.init(this.script), await this.redis.evalRo(this.script, a, b));
            }
            async evalshaRo(a, b) {
              return (await this.init(this.script), await this.redis.evalshaRo(this.sha1, a, b));
            }
            async exec(a, b) {
              return (
                await this.init(this.script),
                await this.redis.evalshaRo(this.sha1, a, b).catch(async (c) => {
                  if (c instanceof Error && c.message.toLowerCase().includes("noscript"))
                    return await this.redis.evalRo(this.script, a, b);
                  throw c;
                })
              );
            }
            async digest(a) {
              let b = new TextEncoder().encode(a);
              return [...new Uint8Array(await j.digest("SHA-1", b))]
                .map((a) => a.toString(16).padStart(2, "0"))
                .join("");
            }
          },
          dJ = class {
            client;
            opts;
            enableTelemetry;
            enableAutoPipelining;
            constructor(a, b) {
              ((this.client = a),
                (this.opts = b),
                (this.enableTelemetry = b?.enableTelemetry ?? !0),
                b?.readYourWrites === !1 && (this.client.readYourWrites = !1),
                (this.enableAutoPipelining = b?.enableAutoPipelining ?? !0));
            }
            get readYourWritesSyncToken() {
              return this.client.upstashSyncToken;
            }
            set readYourWritesSyncToken(a) {
              this.client.upstashSyncToken = a;
            }
            get json() {
              return {
                arrappend: (...a) => new bB(a, this.opts).exec(this.client),
                arrindex: (...a) => new bC(a, this.opts).exec(this.client),
                arrinsert: (...a) => new bD(a, this.opts).exec(this.client),
                arrlen: (...a) => new bE(a, this.opts).exec(this.client),
                arrpop: (...a) => new bF(a, this.opts).exec(this.client),
                arrtrim: (...a) => new bG(a, this.opts).exec(this.client),
                clear: (...a) => new bH(a, this.opts).exec(this.client),
                del: (...a) => new bI(a, this.opts).exec(this.client),
                forget: (...a) => new bJ(a, this.opts).exec(this.client),
                get: (...a) => new bK(a, this.opts).exec(this.client),
                merge: (...a) => new bL(a, this.opts).exec(this.client),
                mget: (...a) => new bM(a, this.opts).exec(this.client),
                mset: (...a) => new bN(a, this.opts).exec(this.client),
                numincrby: (...a) => new bO(a, this.opts).exec(this.client),
                nummultby: (...a) => new bP(a, this.opts).exec(this.client),
                objkeys: (...a) => new bQ(a, this.opts).exec(this.client),
                objlen: (...a) => new bR(a, this.opts).exec(this.client),
                resp: (...a) => new bS(a, this.opts).exec(this.client),
                set: (...a) => new bT(a, this.opts).exec(this.client),
                strappend: (...a) => new bU(a, this.opts).exec(this.client),
                strlen: (...a) => new bV(a, this.opts).exec(this.client),
                toggle: (...a) => new bW(a, this.opts).exec(this.client),
                type: (...a) => new bX(a, this.opts).exec(this.client),
              };
            }
            get functions() {
              return {
                load: (...a) => new aT(a, this.opts).exec(this.client),
                list: (...a) => new aR(a, this.opts).exec(this.client),
                delete: (...a) => new aP(a, this.opts).exec(this.client),
                flush: () => new aQ(this.opts).exec(this.client),
                stats: () => new aU(this.opts).exec(this.client),
                call: (...a) => new aL(a, this.opts).exec(this.client),
                callRo: (...a) => new aM(a, this.opts).exec(this.client),
              };
            }
            use = (a) => {
              let b = this.client.request.bind(this.client);
              this.client.request = (c) => a(c, b);
            };
            addTelemetry = (a) => {
              if (this.enableTelemetry)
                try {
                  this.client.mergeTelemetry(a);
                } catch {}
            };
            createScript(a, b) {
              return b?.readonly ? new dI(this, a) : new dH(this, a);
            }
            get search() {
              return {
                createIndex: (a) =>
                  (async function (a, b) {
                    let { name: c, schema: d } = b,
                      e = (function (a) {
                        let b,
                          {
                            name: c,
                            schema: d,
                            dataType: e,
                            language: f,
                            skipInitialScan: g,
                            existsOk: h,
                          } = a;
                        if ("stream" === a.dataType) b = ["ON", "STREAM", a.stream];
                        else {
                          let c = Array.isArray(a.prefix) ? a.prefix : [a.prefix];
                          b = ["ON", e.toUpperCase(), "PREFIX", c.length.toString(), ...c];
                        }
                        let i = [
                          c,
                          ...(g ? ["SKIPINITIALSCAN"] : []),
                          ...(h ? ["EXISTSOK"] : []),
                          ...b,
                          ...(f ? ["LANGUAGE", f] : []),
                          "SCHEMA",
                        ];
                        for (let a of (function a(b, c = []) {
                          let d = [];
                          for (let [e, f] of Object.entries(b)) {
                            let b = [...c, e],
                              g = b.join(".");
                            if (G(f)) d.push({ path: g, type: f });
                            else if (H(f))
                              d.push({
                                path: g,
                                type: f.type,
                                fast: "fast" in f ? f.fast : void 0,
                                noTokenize: "noTokenize" in f ? f.noTokenize : void 0,
                                noStem: "noStem" in f ? f.noStem : void 0,
                                from: "from" in f ? f.from : void 0,
                              });
                            else if ("object" == typeof f && null !== f && !H(f)) {
                              let c = a(f, b);
                              d.push(...c);
                            }
                          }
                          return d;
                        })(d))
                          (i.push(a.path, a.type),
                            a.fast && i.push("FAST"),
                            a.noTokenize && i.push("NOTOKENIZE"),
                            a.noStem && i.push("NOSTEM"),
                            a.from && i.push("FROM", a.from));
                        return ["SEARCH.CREATE", ...i];
                      })(b);
                    return (await new E(e).exec(a), M(a, { name: c, schema: d }));
                  })(this.client, a),
                index: (a) => M(this.client, a),
                alias: {
                  list: () =>
                    (async function (a) {
                      let b = await new E(["SEARCH.LISTALIASES"]).exec(a);
                      if (0 === b || (Array.isArray(b) && 0 === b.length) || !Array.isArray(b))
                        return {};
                      let c = {};
                      for (let a of b)
                        if (Array.isArray(a) && 2 === a.length) {
                          let [b, d] = a;
                          w(c, b, d);
                        }
                      return c;
                    })(this.client),
                  add: ({ indexName: a, alias: b }) =>
                    (async function (a, { indexName: b, alias: c }) {
                      return await new E(["SEARCH.ALIASADD", c, b]).exec(a);
                    })(this.client, { indexName: a, alias: b }),
                  delete: ({ alias: a }) =>
                    (async function (a, { alias: b }) {
                      return await new E(["SEARCH.ALIASDEL", b]).exec(a);
                    })(this.client, { alias: a }),
                },
              };
            }
            get vector() {
              return {
                createIndex: (a) =>
                  (async function (a, { name: b, ...c }, d) {
                    return (
                      await new T([b, c], d).exec(a),
                      new Z({ name: b, client: a, commandOptions: d })
                    );
                  })(this.client, a, this.opts),
                index: (a) => {
                  var b;
                  return (
                    (b = this.client),
                    new Z({ name: a, client: b, commandOptions: this.opts })
                  );
                },
              };
            }
            pipeline = () =>
              new dz({ client: this.client, commandOptions: this.opts, multiExec: !1 });
            autoPipeline = () =>
              (function a(b, c = "root") {
                return (
                  b.autoPipelineExecutor || (b.autoPipelineExecutor = new dC(b)),
                  new Proxy(b, {
                    get: (b, d) => {
                      if ("pipelineCounter" === d) return b.autoPipelineExecutor.pipelineCounter;
                      if ("root" === c && "json" === d) return a(b, "json");
                      if ("root" === c && "functions" === d) return a(b, "functions");
                      if ("root" === c) {
                        let a = d in b && !(d in b.autoPipelineExecutor.pipeline),
                          c = dB.has(d);
                        if (a || c) return b[d];
                      }
                      let e = b.autoPipelineExecutor.pipeline,
                        f = "json" === c ? e.json[d] : "functions" === c ? e.functions[d] : e[d];
                      return "function" == typeof f
                        ? (...a) => {
                            let e = dA.has(d) ? "read" : "write";
                            return b.autoPipelineExecutor.withAutoPipeline(e, (b) => {
                              ("json" === c
                                ? b.json[d]
                                : "functions" === c
                                  ? b.functions[d]
                                  : b[d])(...a);
                            });
                          }
                        : f;
                    },
                  })
                );
              })(this);
            multi = () => new dz({ client: this.client, commandOptions: this.opts, multiExec: !0 });
            bitfield = (...a) => new au(a, this.client, this.opts);
            append = (...a) => new _(a, this.opts).exec(this.client);
            arcount = (...a) => new aa(a, this.opts).exec(this.client);
            ardel = (...a) => new ab(a, this.opts).exec(this.client);
            ardelrange = (...a) => new ac(a, this.opts).exec(this.client);
            arget = (...a) => new ad(a, this.opts).exec(this.client);
            argetrange = (...a) => new ae(a, this.opts).exec(this.client);
            argrep = (a, b, c, d) => new af([a, b, c, d], this.opts).exec(this.client);
            arinfo = (...a) => new ah(a, this.opts).exec(this.client);
            arinsert = (a, ...b) => new ai([a, ...b], this.opts).exec(this.client);
            arlastitems = (...a) => new aj(a, this.opts).exec(this.client);
            arlen = (...a) => new ak(a, this.opts).exec(this.client);
            armget = (...a) => new al(a, this.opts).exec(this.client);
            armset = (a, b) => new am([a, b], this.opts).exec(this.client);
            arnext = (...a) => new an(a, this.opts).exec(this.client);
            arop = (a, b, c, d) => new ao([a, b, c, d], this.opts).exec(this.client);
            arring = (a, b, ...c) => new ap([a, b, ...c], this.opts).exec(this.client);
            arscan = (...a) => new aq(a, this.opts).exec(this.client);
            arseek = (...a) => new ar(a, this.opts).exec(this.client);
            arset = (a, b, ...c) => new as([a, b, ...c], this.opts).exec(this.client);
            bitcount = (...a) => new at(a, this.opts).exec(this.client);
            bitop = (a, b, c, ...d) => new av([a, b, c, ...d], this.opts).exec(this.client);
            bitpos = (...a) => new aw(a, this.opts).exec(this.client);
            clientSetinfo = (...a) => new ax(a, this.opts).exec(this.client);
            copy = (...a) => new ay(a, this.opts).exec(this.client);
            dbsize = () => new az(this.opts).exec(this.client);
            decr = (...a) => new aA(a, this.opts).exec(this.client);
            decrby = (...a) => new aB(a, this.opts).exec(this.client);
            del = (...a) => new aC(a, this.opts).exec(this.client);
            echo = (...a) => new aD(a, this.opts).exec(this.client);
            evalRo = (...a) => new aE(a, this.opts).exec(this.client);
            eval = (...a) => new aF(a, this.opts).exec(this.client);
            evalshaRo = (...a) => new aG(a, this.opts).exec(this.client);
            evalsha = (...a) => new aH(a, this.opts).exec(this.client);
            exec = (a) => new E(a, this.opts).exec(this.client);
            exists = (...a) => new aI(a, this.opts).exec(this.client);
            expire = (...a) => new aJ(a, this.opts).exec(this.client);
            expireat = (...a) => new aK(a, this.opts).exec(this.client);
            flushall = (a) => new aN(a, this.opts).exec(this.client);
            flushdb = (...a) => new aO(a, this.opts).exec(this.client);
            geoadd = (...a) => new aW(a, this.opts).exec(this.client);
            geopos = (...a) => new aZ(a, this.opts).exec(this.client);
            geodist = (...a) => new aX(a, this.opts).exec(this.client);
            geohash = (...a) => new aY(a, this.opts).exec(this.client);
            geosearch = (...a) => new a$(a, this.opts).exec(this.client);
            geosearchstore = (...a) => new a_(a, this.opts).exec(this.client);
            get = (...a) => new a0(a, this.opts).exec(this.client);
            getbit = (...a) => new a1(a, this.opts).exec(this.client);
            getdel = (...a) => new a2(a, this.opts).exec(this.client);
            getex = (...a) => new a3(a, this.opts).exec(this.client);
            getrange = (...a) => new a4(a, this.opts).exec(this.client);
            getset = (a, b) => new a5([a, b], this.opts).exec(this.client);
            hdel = (...a) => new a6(a, this.opts).exec(this.client);
            hexists = (...a) => new a7(a, this.opts).exec(this.client);
            hexpire = (...a) => new a8(a, this.opts).exec(this.client);
            hexpireat = (...a) => new a9(a, this.opts).exec(this.client);
            hexpiretime = (...a) => new ba(a, this.opts).exec(this.client);
            httl = (...a) => new bw(a, this.opts).exec(this.client);
            hpexpire = (...a) => new bc(a, this.opts).exec(this.client);
            hpexpireat = (...a) => new bd(a, this.opts).exec(this.client);
            hpexpiretime = (...a) => new be(a, this.opts).exec(this.client);
            hpttl = (...a) => new bf(a, this.opts).exec(this.client);
            hpersist = (...a) => new bb(a, this.opts).exec(this.client);
            hget = (...a) => new bg(a, this.opts).exec(this.client);
            hgetall = (...a) => new bh(a, this.opts).exec(this.client);
            hgetdel = (...a) => new bk(a, this.opts).exec(this.client);
            hgetex = (...a) => new bl(a, this.opts).exec(this.client);
            hincrby = (...a) => new bm(a, this.opts).exec(this.client);
            hincrbyfloat = (...a) => new bn(a, this.opts).exec(this.client);
            hkeys = (...a) => new bo(a, this.opts).exec(this.client);
            hlen = (...a) => new bp(a, this.opts).exec(this.client);
            hmget = (...a) => new bj(a, this.opts).exec(this.client);
            hmset = (a, b) => new bq([a, b], this.opts).exec(this.client);
            hrandfield = (a, b, c) => new $([a, b, c], this.opts).exec(this.client);
            hscan = (...a) => new br(a, this.opts).exec(this.client);
            hset = (a, b) => new bs([a, b], this.opts).exec(this.client);
            hsetex = (...a) => new bt(a, this.opts).exec(this.client);
            hsetnx = (a, b, c) => new bu([a, b, c], this.opts).exec(this.client);
            hstrlen = (...a) => new bv(a, this.opts).exec(this.client);
            hvals = (...a) => new bx(a, this.opts).exec(this.client);
            incr = (...a) => new by(a, this.opts).exec(this.client);
            incrby = (...a) => new bz(a, this.opts).exec(this.client);
            incrbyfloat = (...a) => new bA(a, this.opts).exec(this.client);
            keys = (...a) => new bY(a, this.opts).exec(this.client);
            lindex = (...a) => new bZ(a, this.opts).exec(this.client);
            linsert = (a, b, c, d) => new b$([a, b, c, d], this.opts).exec(this.client);
            llen = (...a) => new b_(a, this.opts).exec(this.client);
            lmove = (...a) => new b0(a, this.opts).exec(this.client);
            lpop = (...a) => new b2(a, this.opts).exec(this.client);
            lmpop = (...a) => new b1(a, this.opts).exec(this.client);
            lpos = (...a) => new b3(a, this.opts).exec(this.client);
            lpush = (a, ...b) => new b4([a, ...b], this.opts).exec(this.client);
            lpushx = (a, ...b) => new b5([a, ...b], this.opts).exec(this.client);
            lrange = (...a) => new b6(a, this.opts).exec(this.client);
            lrem = (a, b, c) => new b7([a, b, c], this.opts).exec(this.client);
            lset = (a, b, c) => new b8([a, b, c], this.opts).exec(this.client);
            ltrim = (...a) => new b9(a, this.opts).exec(this.client);
            mget = (...a) => new ca(a, this.opts).exec(this.client);
            mset = (a) => new cb([a], this.opts).exec(this.client);
            msetnx = (a) => new cc([a], this.opts).exec(this.client);
            persist = (...a) => new cd(a, this.opts).exec(this.client);
            pexpire = (...a) => new ce(a, this.opts).exec(this.client);
            pexpireat = (...a) => new cf(a, this.opts).exec(this.client);
            pfadd = (...a) => new cg(a, this.opts).exec(this.client);
            pfcount = (...a) => new ch(a, this.opts).exec(this.client);
            pfmerge = (...a) => new ci(a, this.opts).exec(this.client);
            ping = (a) => new cj(a, this.opts).exec(this.client);
            psetex = (a, b, c) => new ck([a, b, c], this.opts).exec(this.client);
            psubscribe = (a) => {
              let b = Array.isArray(a) ? a : [a];
              return new dE(this.client, b, !0, this.opts);
            };
            pttl = (...a) => new cl(a, this.opts).exec(this.client);
            publish = (...a) => new cm(a, this.opts).exec(this.client);
            randomkey = () => new cn().exec(this.client);
            rename = (...a) => new co(a, this.opts).exec(this.client);
            renamenx = (...a) => new cp(a, this.opts).exec(this.client);
            rpop = (...a) => new cq(a, this.opts).exec(this.client);
            rpush = (a, ...b) => new cr([a, ...b], this.opts).exec(this.client);
            rpushx = (a, ...b) => new cs([a, ...b], this.opts).exec(this.client);
            sadd = (a, b, ...c) => new ct([a, b, ...c], this.opts).exec(this.client);
            scan(a, b) {
              return new cu([a, b], this.opts).exec(this.client);
            }
            scard = (...a) => new cv(a, this.opts).exec(this.client);
            scriptExists = (...a) => new cw(a, this.opts).exec(this.client);
            scriptFlush = (...a) => new cx(a, this.opts).exec(this.client);
            scriptLoad = (...a) => new cy(a, this.opts).exec(this.client);
            sdiff = (...a) => new cz(a, this.opts).exec(this.client);
            sdiffstore = (...a) => new cA(a, this.opts).exec(this.client);
            set = (a, b, c) => new cB([a, b, c], this.opts).exec(this.client);
            setbit = (...a) => new cC(a, this.opts).exec(this.client);
            setex = (a, b, c) => new cD([a, b, c], this.opts).exec(this.client);
            setnx = (a, b) => new cE([a, b], this.opts).exec(this.client);
            setrange = (...a) => new cF(a, this.opts).exec(this.client);
            sinter = (...a) => new cG(a, this.opts).exec(this.client);
            sintercard = (...a) => new cH(a, this.opts).exec(this.client);
            sinterstore = (...a) => new cI(a, this.opts).exec(this.client);
            sismember = (a, b) => new cJ([a, b], this.opts).exec(this.client);
            smismember = (a, b) => new cL([a, b], this.opts).exec(this.client);
            smembers = (...a) => new cK(a, this.opts).exec(this.client);
            smove = (a, b, c) => new cM([a, b, c], this.opts).exec(this.client);
            spop = (...a) => new cN(a, this.opts).exec(this.client);
            srandmember = (...a) => new cO(a, this.opts).exec(this.client);
            srem = (a, ...b) => new cP([a, ...b], this.opts).exec(this.client);
            sscan = (...a) => new cQ(a, this.opts).exec(this.client);
            strlen = (...a) => new cR(a, this.opts).exec(this.client);
            subscribe = (a) => {
              let b = Array.isArray(a) ? a : [a];
              return new dE(this.client, b, !1, this.opts);
            };
            sunion = (...a) => new cS(a, this.opts).exec(this.client);
            sunionstore = (...a) => new cT(a, this.opts).exec(this.client);
            time = () => new cU().exec(this.client);
            touch = (...a) => new cV(a, this.opts).exec(this.client);
            ttl = (...a) => new cW(a, this.opts).exec(this.client);
            type = (...a) => new cX(a, this.opts).exec(this.client);
            unlink = (...a) => new cY(a, this.opts).exec(this.client);
            xadd = (...a) => new c_(a, this.opts).exec(this.client);
            xack = (...a) => new cZ(a, this.opts).exec(this.client);
            xackdel = (...a) => new c$(a, this.opts).exec(this.client);
            xdel = (...a) => new c2(a, this.opts).exec(this.client);
            xdelex = (...a) => new c3(a, this.opts).exec(this.client);
            xgroup = (...a) => new c4(a, this.opts).exec(this.client);
            xread = (...a) => new c9(a, this.opts).exec(this.client);
            xreadgroup = (...a) => new da(a, this.opts).exec(this.client);
            xinfo = (...a) => new c5(a, this.opts).exec(this.client);
            xlen = (...a) => new c6(a, this.opts).exec(this.client);
            xpending = (...a) => new c7(a, this.opts).exec(this.client);
            xclaim = (...a) => new c1(a, this.opts).exec(this.client);
            xautoclaim = (...a) => new c0(a, this.opts).exec(this.client);
            xtrim = (...a) => new dc(a, this.opts).exec(this.client);
            xrange = (...a) => new c8(a, this.opts).exec(this.client);
            xrevrange = (...a) => new db(a, this.opts).exec(this.client);
            zadd = (...a) => (
              "score" in a[1],
              new dd([a[0], a[1], ...a.slice(2)], this.opts).exec(this.client)
            );
            zcard = (...a) => new de(a, this.opts).exec(this.client);
            zcount = (...a) => new df(a, this.opts).exec(this.client);
            zdiffstore = (...a) => new dx(a, this.opts).exec(this.client);
            zincrby = (a, b, c) => new dg([a, b, c], this.opts).exec(this.client);
            zinterstore = (...a) => new dh(a, this.opts).exec(this.client);
            zlexcount = (...a) => new di(a, this.opts).exec(this.client);
            zmscore = (...a) => new dy(a, this.opts).exec(this.client);
            zpopmax = (...a) => new dj(a, this.opts).exec(this.client);
            zpopmin = (...a) => new dk(a, this.opts).exec(this.client);
            zrange = (...a) => new dl(a, this.opts).exec(this.client);
            zrank = (a, b) => new dm([a, b], this.opts).exec(this.client);
            zrem = (a, ...b) => new dn([a, ...b], this.opts).exec(this.client);
            zremrangebylex = (...a) => new dp(a, this.opts).exec(this.client);
            zremrangebyrank = (...a) => new dq(a, this.opts).exec(this.client);
            zremrangebyscore = (...a) => new dr(a, this.opts).exec(this.client);
            zrevrank = (a, b) => new ds([a, b], this.opts).exec(this.client);
            zscan = (...a) => new dt(a, this.opts).exec(this.client);
            zscore = (a, b) => new du([a, b], this.opts).exec(this.client);
            zunion = (...a) => new dv(a, this.opts).exec(this.client);
            zunionstore = (...a) => new dw(a, this.opts).exec(this.client);
          };
        "u" < typeof atob && (a.g.atob = (a) => Buffer.from(a, "base64").toString("utf8"));
        var dK = class a extends dJ {
          constructor(a) {
            if ("request" in a) return void super(a);
            (a.url
              ? (a.url.startsWith(" ") || a.url.endsWith(" ") || /\r|\n/.test(a.url)) &&
                console.warn(
                  "[Upstash Redis] The redis url contains whitespace or newline, which can cause errors!",
                )
              : console.warn(
                  "[Upstash Redis] The 'url' property is missing or undefined in your Redis config.",
                ),
              a.token
                ? (a.token.startsWith(" ") || a.token.endsWith(" ") || /\r|\n/.test(a.token)) &&
                  console.warn(
                    "[Upstash Redis] The redis token contains whitespace or newline, which can cause errors!",
                  )
                : console.warn(
                    "[Upstash Redis] The 'token' property is missing or undefined in your Redis config.",
                  ));
            let b = new y({
                baseUrl: a.url,
                retry: a.retry,
                headers: { authorization: `Bearer ${a.token}` },
                agent: a.agent,
                responseEncoding: a.responseEncoding,
                cache: a.cache ?? "no-store",
                signal: a.signal,
                keepAlive: a.keepAlive,
                readYourWrites: a.readYourWrites,
              }),
              c =
                "object" == typeof process &&
                process &&
                "object" == typeof process.env &&
                process.env
                  ? process.env
                  : {};
            super(b, {
              automaticDeserialization: a.automaticDeserialization,
              enableTelemetry: a.enableTelemetry ?? !c.UPSTASH_DISABLE_TELEMETRY,
              latencyLogging: a.latencyLogging,
              enableAutoPipelining: a.enableAutoPipelining,
            });
            let d = "object" == typeof process && process ? process.version : void 0;
            if (
              (this.addTelemetry({
                runtime:
                  "string" == typeof EdgeRuntime ? "edge-light" : d ? `node@${d}` : "unknown",
                platform: c.UPSTASH_CONSOLE
                  ? "console"
                  : c.VERCEL
                    ? "vercel"
                    : c.AWS_REGION
                      ? "aws"
                      : "unknown",
                sdk: "@upstash/redis@v1.41.1",
              }),
              this.enableAutoPipelining)
            )
              return this.autoPipeline();
          }
          static fromEnv(b) {
            if (
              "object" != typeof process ||
              !process ||
              "object" != typeof process.env ||
              !process.env
            )
              throw TypeError(
                '[Upstash Redis] Unable to get environment variables, `process.env` is undefined. If you are deploying to cloudflare, please import from "@upstash/redis/cloudflare" instead',
              );
            let c = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
            c ||
              console.warn(
                "[Upstash Redis] Unable to find environment variable: `UPSTASH_REDIS_REST_URL`",
              );
            let d = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
            return (
              d ||
                console.warn(
                  "[Upstash Redis] Unable to find environment variable: `UPSTASH_REDIS_REST_TOKEN`",
                ),
              new a({ ...b, url: c, token: d })
            );
          }
        };
        (a.s(
          [
            "f",
            0,
            async function (a, b, c) {
              let d = g();
              if (d.UPSTASH_REDIS_REST_URL && d.UPSTASH_REDIS_REST_TOKEN) {
                let e = new h.Ratelimit({
                    redis: new dK({
                      url: d.UPSTASH_REDIS_REST_URL,
                      token: d.UPSTASH_REDIS_REST_TOKEN,
                    }),
                    limiter: h.Ratelimit.slidingWindow(b, c),
                    prefix: "perfect-web-dev",
                  }),
                  f = await e.limit(a);
                return { allowed: f.success, reset: f.reset };
              }
              throw Error("Configure Upstash Redis before enabling production API routes.");
            },
          ],
          38339,
        ),
          a.s(
            [
              "f",
              0,
              async function (a, b) {
                let c = Number(a.headers.get("content-length"));
                if (Number.isFinite(c) && c > b) return { ok: !1, status: 413 };
                let d = a.body?.getReader();
                if (!d) return { ok: !1, status: 400 };
                let e = [],
                  f = 0;
                for (;;) {
                  let { done: a, value: c } = await d.read();
                  if (a) break;
                  if ((f += c.byteLength) > b) return (await d.cancel(), { ok: !1, status: 413 });
                  e.push(c);
                }
                let g = new Uint8Array(f),
                  h = 0;
                for (let a of e) (g.set(a, h), (h += a.byteLength));
                try {
                  return { ok: !0, value: JSON.parse(new TextDecoder().decode(g)) };
                } catch {
                  return { ok: !1, status: 400 };
                }
              },
            ],
            23101,
          ));
      },
      58357,
      (a, b, c) => {
        var d = Object.defineProperty,
          e = Object.getOwnPropertyDescriptor,
          f = Object.getOwnPropertyNames,
          g = Object.prototype.hasOwnProperty,
          h = {},
          i = { Analytics: () => n };
        for (var j in i) d(h, j, { get: i[j], enumerable: !0 });
        b.exports = ((a, b, c) => {
          if ((b && "object" == typeof b) || "function" == typeof b)
            for (let h of f(b))
              g.call(a, h) ||
                void 0 === h ||
                d(a, h, { get: () => b[h], enumerable: !(c = e(b, h)) || c.enumerable });
          return a;
        })(d({}, "__esModule", { value: !0 }), h);
        var k = `
local key = KEYS[1]
local field = ARGV[1]

local data = redis.call("ZRANGE", key, 0, -1, "WITHSCORES")
local count = {}

for i = 1, #data, 2 do
  local json_str = data[i]
  local score = tonumber(data[i + 1])
  local obj = cjson.decode(json_str)

  local fieldValue = obj[field]

  if count[fieldValue] == nil then
    count[fieldValue] = score
  else
    count[fieldValue] = count[fieldValue] + score
  end
end

local result = {}
for k, v in pairs(count) do
  table.insert(result, {k, v})
end

return result
`,
          l = `
local prefix = KEYS[1]
local first_timestamp = tonumber(ARGV[1]) -- First timestamp to check
local increment = tonumber(ARGV[2])       -- Increment between each timestamp
local num_timestamps = tonumber(ARGV[3])  -- Number of timestampts to check (24 for a day and 24 * 7 for a week)
local num_elements = tonumber(ARGV[4])    -- Number of elements to fetch in each category
local check_at_most = tonumber(ARGV[5])   -- Number of elements to check at most.

local keys = {}
for i = 1, num_timestamps do
  local timestamp = first_timestamp - (i - 1) * increment
  table.insert(keys, prefix .. ":" .. timestamp)
end

-- get the union of the groups
local zunion_params = {"ZUNION", num_timestamps, unpack(keys)}
table.insert(zunion_params, "WITHSCORES")
local result = redis.call(unpack(zunion_params))

-- select num_elements many items
local true_group = {}
local false_group = {}
local denied_group = {}
local true_count = 0
local false_count = 0
local denied_count = 0
local i = #result - 1

-- index to stop at after going through "checkAtMost" many items:
local cutoff_index = #result - 2 * check_at_most

-- iterate over the results
while (true_count + false_count + denied_count) < (num_elements * 3) and 1 <= i and i >= cutoff_index do
  local score = tonumber(result[i + 1])
  if score > 0 then
    local element = result[i]
    if string.find(element, "success\\":true") and true_count < num_elements then
      table.insert(true_group, {score, element})
      true_count = true_count + 1
    elseif string.find(element, "success\\":false") and false_count < num_elements then
      table.insert(false_group, {score, element})
      false_count = false_count + 1
    elseif string.find(element, "success\\":\\"denied") and denied_count < num_elements then
      table.insert(denied_group, {score, element})
      denied_count = denied_count + 1
    end
  end
  i = i - 2
end

return {true_group, false_group, denied_group}
`,
          m = `
local prefix = KEYS[1]
local first_timestamp = tonumber(ARGV[1])
local increment = tonumber(ARGV[2])
local num_timestamps = tonumber(ARGV[3])

local keys = {}
for i = 1, num_timestamps do
  local timestamp = first_timestamp - (i - 1) * increment
  table.insert(keys, prefix .. ":" .. timestamp)
end

-- get the union of the groups
local zunion_params = {"ZUNION", num_timestamps, unpack(keys)}
table.insert(zunion_params, "WITHSCORES")
local result = redis.call(unpack(zunion_params))

return result
`,
          n = class {
            redis;
            prefix;
            bucketSize;
            constructor(a) {
              ((this.redis = a.redis),
                (this.prefix = a.prefix ?? "@upstash/analytics"),
                (this.bucketSize = this.parseWindow(a.window)));
            }
            validateTableName(a) {
              if (!/^[a-zA-Z0-9_-]+$/.test(a))
                throw Error(
                  `Invalid table name: ${a}. Table names can only contain letters, numbers, dashes and underscores.`,
                );
            }
            parseWindow(a) {
              if ("number" == typeof a) {
                if (a <= 0) throw Error(`Invalid window: ${a}`);
                return a;
              }
              let b = /^(\d+)([smhd])$/;
              if (!b.test(a)) throw Error(`Invalid window: ${a}`);
              let [, c, d] = a.match(b),
                e = parseInt(c);
              switch (d) {
                case "s":
                  return 1e3 * e;
                case "m":
                  return 1e3 * e * 60;
                case "h":
                  return 1e3 * e * 60 * 60;
                case "d":
                  return 1e3 * e * 60 * 60 * 24;
                default:
                  throw Error(`Invalid window unit: ${d}`);
              }
            }
            getBucket(a) {
              return Math.floor((a ?? Date.now()) / this.bucketSize) * this.bucketSize;
            }
            async ingest(a, ...b) {
              (this.validateTableName(a),
                await Promise.all(
                  b.map(async (b) => {
                    let c = this.getBucket(b.time),
                      d = [this.prefix, a, c].join(":");
                    await this.redis.zincrby(d, 1, JSON.stringify({ ...b, time: void 0 }));
                  }),
                ));
            }
            formatBucketAggregate(a, b, c) {
              let d = {};
              return (
                a.forEach(([a, c]) => {
                  ("success" == b && (a = 1 === a ? "true" : null === a ? "false" : a),
                    (d[b] = d[b] || {}),
                    (d[b][(a ?? "null").toString()] = c));
                }),
                { time: c, ...d }
              );
            }
            async aggregateBucket(a, b, c) {
              this.validateTableName(a);
              let d = this.getBucket(c),
                e = [this.prefix, a, d].join(":"),
                f = await this.redis.eval(k, [e], [b]);
              return this.formatBucketAggregate(f, b, d);
            }
            async aggregateBuckets(a, b, c, d) {
              this.validateTableName(a);
              let e = this.getBucket(d),
                f = [];
              for (let d = 0; d < c; d += 1)
                (f.push(this.aggregateBucket(a, b, e)), (e -= this.bucketSize));
              return Promise.all(f);
            }
            async aggregateBucketsWithPipeline(a, b, c, d, e) {
              (this.validateTableName(a), (e = e ?? 48));
              let f = this.getBucket(d),
                g = [],
                h = this.redis.pipeline(),
                i = [];
              for (let d = 1; d <= c; d += 1) {
                let j = [this.prefix, a, f].join(":");
                (h.eval(k, [j], [b]),
                  g.push(f),
                  (f -= this.bucketSize),
                  (d % e == 0 || d == c) && (i.push(h.exec()), (h = this.redis.pipeline())));
              }
              return (await Promise.all(i))
                .flat()
                .map((a, c) => this.formatBucketAggregate(a, b, g[c]));
            }
            async getAllowedBlocked(a, b, c) {
              this.validateTableName(a);
              let d = [this.prefix, a].join(":"),
                e = this.getBucket(c),
                f = await this.redis.eval(m, [d], [e, this.bucketSize, b]),
                g = {};
              for (let a = 0; a < f.length; a += 2) {
                let b = f[a],
                  c = b.identifier,
                  d = +f[a + 1];
                (g[c] || (g[c] = { success: 0, blocked: 0 }),
                  (g[c][b.success ? "success" : "blocked"] = d));
              }
              return g;
            }
            async getMostAllowedBlocked(a, b, c, d, e) {
              this.validateTableName(a);
              let f = [this.prefix, a].join(":"),
                g = this.getBucket(d),
                [h, i, j] = await this.redis.eval(l, [f], [g, this.bucketSize, b, c, e ?? 5 * c]);
              return {
                allowed: this.toDicts(h),
                ratelimited: this.toDicts(i),
                denied: this.toDicts(j),
              };
            }
            toDicts(a) {
              let b = [];
              for (let c = 0; c < a.length; c += 1) {
                let d = +a[c][0],
                  e = a[c][1];
                b.push({ identifier: e.identifier, count: d });
              }
              return b;
            }
          };
      },
      15411,
      (a, b, c) => {
        var d = Object.defineProperty,
          e = Object.getOwnPropertyDescriptor,
          f = Object.getOwnPropertyNames,
          g = Object.prototype.hasOwnProperty,
          h = (a, b) => {
            for (var c in b) d(a, c, { get: b[c], enumerable: !0 });
          },
          i = {};
        (h(i, {
          Analytics: () => k,
          IpDenyList: () => L,
          MultiRegionRatelimit: () => U,
          Ratelimit: () => V,
        }),
          (b.exports = ((a, b, c) => {
            if ((b && "object" == typeof b) || "function" == typeof b)
              for (let h of f(b))
                g.call(a, h) ||
                  void 0 === h ||
                  d(a, h, { get: () => b[h], enumerable: !(c = e(b, h)) || c.enumerable });
            return a;
          })(d({}, "__esModule", { value: !0 }), i)));
        var j = a.r(58357),
          k = class {
            analytics;
            table = "events";
            constructor(a) {
              this.analytics = new j.Analytics({
                redis: a.redis,
                window: "1h",
                prefix: a.prefix ?? "@upstash/ratelimit",
                retention: "90d",
              });
            }
            extractGeo(a) {
              return void 0 !== a.geo ? a.geo : void 0 !== a.cf ? a.cf : {};
            }
            async record(a) {
              await this.analytics.ingest(this.table, a);
            }
            async series(a, b) {
              let c = Math.min(
                (this.analytics.getBucket(Date.now()) - this.analytics.getBucket(b)) / 36e5,
                256,
              );
              return this.analytics.aggregateBucketsWithPipeline(this.table, a, c);
            }
            async getUsage(a = 0) {
              let b = Math.min(
                (this.analytics.getBucket(Date.now()) - this.analytics.getBucket(a)) / 36e5,
                256,
              );
              return await this.analytics.getAllowedBlocked(this.table, b);
            }
            async getUsageOverTime(a, b) {
              return await this.analytics.aggregateBucketsWithPipeline(this.table, b, a);
            }
            async getMostAllowedBlocked(a, b, c) {
              return (
                (b = b ?? 5),
                this.analytics.getMostAllowedBlocked(this.table, a, b, void 0, c)
              );
            }
          },
          l = class {
            cache;
            constructor(a) {
              this.cache = a;
            }
            isBlocked(a) {
              if (!this.cache.has(a)) return { blocked: !1, reset: 0 };
              let b = this.cache.get(a);
              return b < Date.now()
                ? (this.cache.delete(a), { blocked: !1, reset: 0 })
                : { blocked: !0, reset: b };
            }
            blockUntil(a, b) {
              this.cache.set(a, b);
            }
            set(a, b) {
              this.cache.set(a, b);
            }
            get(a) {
              return this.cache.get(a) ?? null;
            }
            incr(a, b = 1) {
              let c = this.cache.get(a) ?? 0;
              return ((c += b), this.cache.set(a, c), c);
            }
            pop(a) {
              this.cache.delete(a);
            }
            empty() {
              this.cache.clear();
            }
            size() {
              return this.cache.size;
            }
          },
          m = ":dynamic:global",
          n = "@upstash/ratelimit",
          o = { ms: 1, s: 1e3, m: 6e4, h: 36e5, d: 864e5, w: 6048e5 };
        function p(a) {
          let b = a.match(/^(\d+(?:\.\d+)?)\s?(ms|s|m|h|d|w)$/);
          if (!b) throw Error(`Unable to parse window size: ${a}`);
          let c = Number.parseFloat(b[1]),
            d = o[b[2]];
          if (void 0 === d) throw Error(`Unable to parse window size: ${a}`);
          let e = Math.round(c * d);
          if (e < 1) throw Error(`Window size must be at least 1 ms, got: ${a}`);
          return e;
        }
        var q = {
            limit: {
              script: `
  local key           = KEYS[1]
  local dynamicLimitKey = KEYS[2]  -- optional: key for dynamic limit in redis
  local tokens        = tonumber(ARGV[1])  -- default limit
  local window        = ARGV[2]
  local incrementBy   = ARGV[3] -- increment rate per request at a given value, default is 1

  -- Check for dynamic limit
  local effectiveLimit = tokens
  if dynamicLimitKey and dynamicLimitKey ~= "" then
    local dynamicLimit = redis.call("GET", dynamicLimitKey)
    if dynamicLimit then
      effectiveLimit = tonumber(dynamicLimit)
    end
  end

  local r = redis.call("INCRBY", key, incrementBy)
  if r == tonumber(incrementBy) then
  -- The first time this key is set, the value will be equal to incrementBy.
  -- So we only need the expire command once
  redis.call("PEXPIRE", key, window)
  end

  return {r, effectiveLimit}
`,
              hash: "b2efc02798c8e9b471a10f9b1d5745db89923ff3",
              keyLocking: !0,
            },
            getRemaining: {
              script: `
  local key = KEYS[1]
  local dynamicLimitKey = KEYS[2]  -- optional: key for dynamic limit in redis
  local tokens = tonumber(ARGV[1])  -- default limit

  -- Check for dynamic limit
  local effectiveLimit = tokens
  if dynamicLimitKey and dynamicLimitKey ~= "" then
    local dynamicLimit = redis.call("GET", dynamicLimitKey)
    if dynamicLimit then
      effectiveLimit = tonumber(dynamicLimit)
    end
  end

  local value = redis.call('GET', key)
  local usedTokens = 0
  if value then
    usedTokens = tonumber(value)
  end
  
  return {effectiveLimit - usedTokens, effectiveLimit}
`,
              hash: "823cb2a5a902d69681244f5e28e5ebb8f2a89edd",
              keyLocking: !0,
            },
          },
          r = {
            limit: {
              script: `
  local currentKey  = KEYS[1]           -- identifier including prefixes
  local previousKey = KEYS[2]           -- key of the previous bucket
  local dynamicLimitKey = KEYS[3]       -- optional: key for dynamic limit in redis
  local tokens      = tonumber(ARGV[1]) -- default tokens per window
  local now         = ARGV[2]           -- current timestamp in milliseconds
  local window      = ARGV[3]           -- interval in milliseconds
  local incrementBy = tonumber(ARGV[4]) -- increment rate per request at a given value, default is 1

  -- Check for dynamic limit
  local effectiveLimit = tokens
  if dynamicLimitKey and dynamicLimitKey ~= "" then
    local dynamicLimit = redis.call("GET", dynamicLimitKey)
    if dynamicLimit then
      effectiveLimit = tonumber(dynamicLimit)
    end
  end

  local requestsInCurrentWindow = redis.call("GET", currentKey)
  if requestsInCurrentWindow == false then
    requestsInCurrentWindow = 0
  end

  local requestsInPreviousWindow = redis.call("GET", previousKey)
  if requestsInPreviousWindow == false then
    requestsInPreviousWindow = 0
  end
  local percentageInCurrent = ( now % window ) / window
  -- weighted requests to consider from the previous window
  requestsInPreviousWindow = math.floor(( 1 - percentageInCurrent ) * requestsInPreviousWindow)

  -- Only check limit if not refunding (negative rate)
  if incrementBy > 0 and requestsInPreviousWindow + requestsInCurrentWindow >= effectiveLimit then
    return {-1, effectiveLimit}
  end

  local newValue = redis.call("INCRBY", currentKey, incrementBy)
  if newValue == incrementBy then
    -- The first time this key is set, the value will be equal to incrementBy.
    -- So we only need the expire command once
    redis.call("PEXPIRE", currentKey, window * 2 + 1000) -- Enough time to overlap with a new window + 1 second
  end
  return {effectiveLimit - ( newValue + requestsInPreviousWindow ), effectiveLimit}
`,
              hash: "74740bb3d7792848093cdef586b6b6037c455fd6",
              keyLocking: !0,
            },
            getRemaining: {
              script: `
  local currentKey  = KEYS[1]           -- identifier including prefixes
  local previousKey = KEYS[2]           -- key of the previous bucket
  local dynamicLimitKey = KEYS[3]       -- optional: key for dynamic limit in redis
  local tokens      = tonumber(ARGV[1]) -- default tokens per window
  local now         = ARGV[2]           -- current timestamp in milliseconds
  local window      = ARGV[3]           -- interval in milliseconds

  -- Check for dynamic limit
  local effectiveLimit = tokens
  if dynamicLimitKey and dynamicLimitKey ~= "" then
    local dynamicLimit = redis.call("GET", dynamicLimitKey)
    if dynamicLimit then
      effectiveLimit = tonumber(dynamicLimit)
    end
  end

  local requestsInCurrentWindow = redis.call("GET", currentKey)
  if requestsInCurrentWindow == false then
    requestsInCurrentWindow = 0
  end

  local requestsInPreviousWindow = redis.call("GET", previousKey)
  if requestsInPreviousWindow == false then
    requestsInPreviousWindow = 0
  end

  local percentageInCurrent = ( now % window ) / window
  -- weighted requests to consider from the previous window
  requestsInPreviousWindow = math.floor(( 1 - percentageInCurrent ) * requestsInPreviousWindow)

  local usedTokens = requestsInPreviousWindow + requestsInCurrentWindow
  return {effectiveLimit - usedTokens, effectiveLimit}
`,
              hash: "7ca36169e0fc9caedd81b4eef8e99854c157f9b5",
              keyLocking: !0,
            },
          },
          s = {
            limit: {
              script: `
  local key         = KEYS[1]           -- identifier including prefixes
  local dynamicLimitKey = KEYS[2]       -- optional: key for dynamic limit in redis
  local maxTokens   = tonumber(ARGV[1]) -- default maximum number of tokens
  local interval    = tonumber(ARGV[2]) -- size of the window in milliseconds
  local refillRate  = tonumber(ARGV[3]) -- how many tokens are refilled after each interval
  local now         = tonumber(ARGV[4]) -- current timestamp in milliseconds
  local incrementBy = tonumber(ARGV[5]) -- how many tokens to consume, default is 1

  -- Check for dynamic limit
  local effectiveLimit = maxTokens
  if dynamicLimitKey and dynamicLimitKey ~= "" then
    local dynamicLimit = redis.call("GET", dynamicLimitKey)
    if dynamicLimit then
      effectiveLimit = tonumber(dynamicLimit)
    end
  end
        
  local bucket = redis.call("HMGET", key, "refilledAt", "tokens")
        
  local refilledAt
  local tokens

  if bucket[1] == false then
    refilledAt = now
    tokens = effectiveLimit
  else
    refilledAt = tonumber(bucket[1])
    tokens = tonumber(bucket[2])
  end
        
  if now >= refilledAt + interval then
    local numRefills = math.floor((now - refilledAt) / interval)
    tokens = math.min(effectiveLimit, tokens + numRefills * refillRate)

    refilledAt = refilledAt + numRefills * interval
  end

  -- Only reject when consuming (not refunding) and there are not enough tokens
  -- for this request. Checking tokens == 0 only covered incrementBy == 1: with
  -- a larger rate (e.g. 2 tokens left, incrementBy 5) the request fell through,
  -- drove tokens negative and still wrote it back, so a rejected request
  -- consumed tokens and a single large rate could lock the identifier out.
  if incrementBy > 0 and tokens < incrementBy then
    return {-1, refilledAt + interval, effectiveLimit}
  end

  local remaining = tokens - incrementBy
  local expireAt = math.ceil(((effectiveLimit - remaining) / refillRate)) * interval
        
  redis.call("HSET", key, "refilledAt", refilledAt, "tokens", remaining)

  if (expireAt > 0) then
    redis.call("PEXPIRE", key, expireAt)
  end
  return {remaining, refilledAt + interval, effectiveLimit}
`,
              hash: "d60be5bd3d83482ae229309f1f7425424f891204",
              keyLocking: !0,
            },
            getRemaining: {
              script: `
  local key         = KEYS[1]
  local dynamicLimitKey = KEYS[2]       -- optional: key for dynamic limit in redis
  local maxTokens   = tonumber(ARGV[1]) -- default maximum number of tokens

  -- Check for dynamic limit
  local effectiveLimit = maxTokens
  if dynamicLimitKey and dynamicLimitKey ~= "" then
    local dynamicLimit = redis.call("GET", dynamicLimitKey)
    if dynamicLimit then
      effectiveLimit = tonumber(dynamicLimit)
    end
  end
        
  local bucket = redis.call("HMGET", key, "refilledAt", "tokens")

  if bucket[1] == false then
    return {effectiveLimit, -1, effectiveLimit}
  end
        
  return {tonumber(bucket[2]), tonumber(bucket[1]), effectiveLimit}
`,
              hash: "40daf4a441df736f5c99f8b77bbe176c909e5de4",
              keyLocking: !0,
            },
          },
          t = {
            limit: {
              script: `
  local key     = KEYS[1]
  local window  = ARGV[1]
  local incrementBy   = ARGV[2] -- increment rate per request at a given value, default is 1

  local r = redis.call("INCRBY", key, incrementBy)
  if r == incrementBy then
  -- The first time this key is set, the value will be equal to incrementBy.
  -- So we only need the expire command once
  redis.call("PEXPIRE", key, window)
  end
      
  return r
`,
              hash: "1861a700bafe96c833a483af6b1c28a8897cfdb0",
              keyLocking: !0,
            },
            getRemaining: {
              script: `
  local key = KEYS[1]
  local tokens = 0

  local value = redis.call('GET', key)
  if value then
      tokens = value
  end
  return tokens
`,
              hash: "eb82f0e853d2fc9a236fa9bfbe704fda6ac2fc36",
              keyLocking: !0,
            },
          },
          u = {
            limit: {
              script: `
	local key           = KEYS[1]
	local id            = ARGV[1]
	local window        = ARGV[2]
	local incrementBy   = tonumber(ARGV[3])

	redis.call("HSET", key, id, incrementBy)
	local fields = redis.call("HGETALL", key)
	if #fields == 2 and tonumber(fields[2])==incrementBy then
	-- The first time this key is set, and the value will be equal to incrementBy.
	-- So we only need the expire command once
	  redis.call("PEXPIRE", key, window)
	end

	return fields
`,
              hash: "e04b753a75909b7f99aae4c04cf8869a8de02a9e",
              keyLocking: !0,
            },
            getRemaining: {
              script: `
      local key = KEYS[1]
      local tokens = 0

      local fields = redis.call("HGETALL", key)

      return fields
    `,
              hash: "e066c8ce3eaca142b0894ad1541e0a58c9924819",
              keyLocking: !0,
            },
          },
          v = {
            limit: {
              script: `
	local currentKey    = KEYS[1]           -- identifier including prefixes
	local previousKey   = KEYS[2]           -- key of the previous bucket
	local tokens        = tonumber(ARGV[1]) -- tokens per window
	local now           = ARGV[2]           -- current timestamp in milliseconds
	local window        = ARGV[3]           -- interval in milliseconds
	local requestId     = ARGV[4]           -- uuid for this request
	local incrementBy   = tonumber(ARGV[5]) -- custom rate, default is  1

	local currentFields = redis.call("HGETALL", currentKey)
	local requestsInCurrentWindow = 0
	for i = 2, #currentFields, 2 do
	requestsInCurrentWindow = requestsInCurrentWindow + tonumber(currentFields[i])
	end

	local previousFields = redis.call("HGETALL", previousKey)
	local requestsInPreviousWindow = 0
	for i = 2, #previousFields, 2 do
	requestsInPreviousWindow = requestsInPreviousWindow + tonumber(previousFields[i])
	end

	local percentageInCurrent = ( now % window) / window

	-- Only check limit if not refunding (negative rate)
	if incrementBy > 0 and requestsInPreviousWindow * (1 - percentageInCurrent ) + requestsInCurrentWindow + incrementBy > tokens then
	  return {currentFields, previousFields, false}
	end

	redis.call("HSET", currentKey, requestId, incrementBy)

	if requestsInCurrentWindow == 0 then 
	  -- The first time this key is set, the value will be equal to incrementBy.
	  -- So we only need the expire command once
	  redis.call("PEXPIRE", currentKey, window * 2 + 1000) -- Enough time to overlap with a new window + 1 second
	end
	return {currentFields, previousFields, true}
`,
              hash: "aeb4d8f381e8dafc8e69041baae1324d254ded44",
              keyLocking: !0,
            },
            getRemaining: {
              script: `
	local currentKey    = KEYS[1]           -- identifier including prefixes
	local previousKey   = KEYS[2]           -- key of the previous bucket
	local now         	= ARGV[1]           -- current timestamp in milliseconds
  	local window      	= ARGV[2]           -- interval in milliseconds

	local currentFields = redis.call("HGETALL", currentKey)
	local requestsInCurrentWindow = 0
	for i = 2, #currentFields, 2 do
	requestsInCurrentWindow = requestsInCurrentWindow + tonumber(currentFields[i])
	end

	local previousFields = redis.call("HGETALL", previousKey)
	local requestsInPreviousWindow = 0
	for i = 2, #previousFields, 2 do
	requestsInPreviousWindow = requestsInPreviousWindow + tonumber(previousFields[i])
	end

	local percentageInCurrent = ( now % window) / window
  	requestsInPreviousWindow = math.floor(( 1 - percentageInCurrent ) * requestsInPreviousWindow)
	
	return requestsInCurrentWindow + requestsInPreviousWindow
`,
              hash: "87828c1088f6a8d1f512a434ea330189982a1c0a",
              keyLocking: !0,
            },
          },
          w = {
            script: `
      local pattern = KEYS[1]

      -- When given, a key is only deleted if it is this text followed by a
      -- window number. Keys of other identifiers which start with the same
      -- text also match the pattern, and are left alone.
      local start = ARGV[1] or ""

      -- Initialize cursor to start from 0
      local cursor = "0"

      repeat
          -- Scan for keys matching the pattern
          local scan_result = redis.call('SCAN', cursor, 'MATCH', pattern)

          -- Extract cursor for the next iteration
          cursor = scan_result[1]

          -- Extract keys from the scan result
          local keys = scan_result[2]

          for i=1, #keys do
            local key = keys[i]
            if start == "" or (string.sub(key, 1, #start) == start and string.match(string.sub(key, #start + 1), "^%d+$")) then
              redis.call('DEL', key)
            end
          end

      -- Continue scanning until cursor is 0 (end of keyspace)
      until cursor == "0"
    `,
            hash: "2456e0596b0cba036df5871178532f4b28305d5c",
            keyLocking: !1,
          },
          x = new WeakMap(),
          y = [".upstash.io", ".kv.vercel-storage.com"],
          z = async (a, b, c, d) => {
            if (
              !((a) => {
                let b = x.get(a);
                if (void 0 !== b) return b;
                let c = !1;
                try {
                  let b = a.client?.baseUrl;
                  if ("string" == typeof b) {
                    let { hostname: a } = new URL(b);
                    c = y.some((b) => a.endsWith(b));
                  }
                } catch {}
                return (x.set(a, c), c);
              })(a.redis)
            )
              return await a.redis.eval(b.script, c, d);
            try {
              return await a.redis.evalsha(b.hash, c, d);
            } catch (e) {
              if (`${e}`.includes("NOSCRIPT")) {
                let e = b.keyLocking ? `#!lua flags=allow-key-locking${b.script}` : b.script;
                return await a.redis.eval(e, c, d);
              }
              throw e;
            }
          },
          A = "denyList",
          B = "ipDenyList",
          C = "ipDenyListStatus",
          D = "events",
          E = new Set([m.slice(1), [A, "all"].join(":"), [A, B].join(":"), C]),
          F = new RegExp(String.raw`^${D}:\d+$`),
          G = new Set([m.split(":")[1], A, D]),
          H = (a) => Error(`"${a}" is reserved and can't be used as an identifier`),
          I = (a, b) => {
            let c = `${a}:`,
              d = b.startsWith(c) ? b.slice(c.length) : b;
            if (E.has(d) || F.test(d)) throw H(d);
          },
          J = (a) => a.replaceAll(/[*?[\\\]]/g, (a) => ("\\" === a ? String.raw`[\\]` : `\\${a}`)),
          K = `
  -- Checks if values provideed in ARGV are present in the deny lists.
  -- This is done using the allDenyListsKey below.

  -- Additionally, checks the status of the ip deny list using the
  -- ipDenyListStatusKey below. Here are the possible states of the
  -- ipDenyListStatusKey key:
  -- * status == -1: set to "disabled" with no TTL
  -- * status == -2: not set, meaning that is was set before but expired
  -- * status  >  0: set to "valid", with a TTL
  --
  -- In the case of status == -2, we set the status to "pending" with
  -- 30 second ttl. During this time, the process which got status == -2
  -- will update the ip deny list.

  local allDenyListsKey     = KEYS[1]
  local ipDenyListStatusKey = KEYS[2]

  local results = redis.call('SMISMEMBER', allDenyListsKey, unpack(ARGV))
  local status  = redis.call('TTL', ipDenyListStatusKey)
  if status == -2 then
    redis.call('SETEX', ipDenyListStatusKey, 30, "pending")
  end

  return { results, status }
`,
          L = {};
        h(L, { ThresholdError: () => M, disableIpDenyList: () => O, updateIpDenyList: () => N });
        var M = class extends Error {
            constructor(a) {
              (super(`Allowed threshold values are from 1 to 8, 1 and 8 included. Received: ${a}`),
                (this.name = "ThresholdError"));
            }
          },
          N = async (a, b, c, d) => {
            let e = await (async (a) => {
                if ("number" != typeof a || a < 1 || a > 8) throw new M(a);
                try {
                  let b = await fetch(
                    `https://raw.githubusercontent.com/stamparm/ipsum/master/levels/${a}.txt`,
                  );
                  if (!b.ok) throw Error(`Error fetching data: ${b.statusText}`);
                  return (await b.text()).split("\n").filter((a) => a.length > 0);
                } catch (a) {
                  throw Error(`Failed to fetch ip deny list: ${a}`);
                }
              })(c),
              f = [b, A, "all"].join(":"),
              g = [b, A, B].join(":"),
              h = [b, C].join(":"),
              i = a.multi();
            return (
              i.sdiffstore(f, f, g),
              i.del(g),
              i.sadd(g, e.at(0), ...e.slice(1)),
              i.sdiffstore(g, g, f),
              i.sunionstore(f, f, g),
              i.set(h, "valid", { px: d ?? 864e5 - ((Date.now() - 72e5) % 864e5) }),
              await i.exec()
            );
          },
          O = async (a, b) => {
            let c = [b, A, "all"].join(":"),
              d = [b, A, B].join(":"),
              e = [b, C].join(":"),
              f = a.multi();
            return (f.sdiffstore(c, c, d), f.del(d), f.set(e, "disabled"), await f.exec());
          },
          P = new l(new Map()),
          Q = class {
            limiter;
            ctx;
            prefix;
            timeout;
            primaryRedis;
            analytics;
            enableProtection;
            denyListThreshold;
            dynamicLimits;
            constructor(a) {
              ((this.ctx = a.ctx),
                (this.limiter = a.limiter),
                (this.timeout = a.timeout ?? 5e3),
                (this.prefix = a.prefix ?? n),
                (this.dynamicLimits = a.dynamicLimits ?? !1),
                (this.enableProtection = a.enableProtection ?? !1),
                (this.denyListThreshold = a.denyListThreshold ?? 6),
                (this.primaryRedis =
                  "redis" in this.ctx ? this.ctx.redis : this.ctx.regionContexts[0].redis),
                "redis" in this.ctx &&
                  ((this.ctx.dynamicLimits = this.dynamicLimits), (this.ctx.prefix = this.prefix)),
                (this.analytics = a.analytics
                  ? new k({ redis: this.primaryRedis, prefix: this.prefix })
                  : void 0),
                a.ephemeralCache instanceof Map
                  ? (this.ctx.cache = new l(a.ephemeralCache))
                  : void 0 === a.ephemeralCache && (this.ctx.cache = new l(new Map())));
            }
            limit = async (a, b) => {
              let c = null;
              try {
                let d = this.getRatelimitResponse(a, b),
                  { responseArray: e, newTimeoutId: f } = this.applyTimeout(d);
                c = f;
                let g = await Promise.race(e);
                return this.submitAnalytics(g, a, b);
              } finally {
                c && clearTimeout(c);
              }
            };
            blockUntilReady = async (a, b) => {
              let c;
              if (b <= 0) throw Error("timeout must be positive");
              let d = Date.now() + b;
              for (; !(c = await this.limit(a)).success && "denyList" !== c.reason;) {
                if (0 === c.reset) throw Error("This should not happen");
                let a = Math.min(c.reset, d) - Date.now();
                if ((await new Promise((b) => setTimeout(b, a > 0 ? a : 100)), Date.now() > d))
                  break;
              }
              return c;
            };
            resetUsedTokens = async (a) => {
              let b = String(a);
              if (G.has(b)) throw H(b);
              let c = this.getKey(a);
              await this.limiter().resetTokens(this.ctx, c);
            };
            getRemaining = async (a) => {
              let b = this.getKey(a);
              return await this.limiter().getRemaining(this.ctx, b);
            };
            getRatelimitResponse = async (a, b) => {
              let c = this.getKey(a),
                d = this.getDefinedMembers(a, b),
                e = d.find((a) => P.isBlocked(a).blocked),
                f = e
                  ? [
                      {
                        success: !1,
                        limit: 0,
                        remaining: 0,
                        reset: 0,
                        pending: Promise.resolve(),
                        reason: "denyList",
                        deniedValue: e,
                      },
                      { deniedValue: e, invalidIpDenyList: !1 },
                    ]
                  : await Promise.all([
                      this.limiter().limit(this.ctx, c, b?.rate),
                      this.enableProtection
                        ? (async (a, b, c) => {
                            let d,
                              [e, f] = await a.eval(
                                K,
                                [[b, A, "all"].join(":"), [b, C].join(":")],
                                c,
                              );
                            return (
                              e.map((a, b) => {
                                if (a) {
                                  var e;
                                  ((e = c[b]),
                                    P.size() > 1e3 && P.empty(),
                                    P.blockUntil(e, Date.now() + 6e4),
                                    (d = c[b]));
                                }
                              }),
                              { deniedValue: d, invalidIpDenyList: -2 === f }
                            );
                          })(this.primaryRedis, this.prefix, d)
                        : { deniedValue: void 0, invalidIpDenyList: !1 },
                    ]);
              return ((a, b, [c, d], e) => {
                if (
                  (d.deniedValue &&
                    ((c.success = !1),
                    (c.remaining = 0),
                    (c.reason = "denyList"),
                    (c.deniedValue = d.deniedValue)),
                  d.invalidIpDenyList)
                ) {
                  let d = N(a, b, e);
                  c.pending = Promise.all([c.pending, d]);
                }
                return c;
              })(this.primaryRedis, this.prefix, f, this.denyListThreshold);
            };
            applyTimeout = (a) => {
              let b = null,
                c = [a];
              if (this.timeout > 0) {
                let a = new Promise((a) => {
                  b = setTimeout(() => {
                    a({
                      success: !0,
                      limit: 0,
                      remaining: 0,
                      reset: 0,
                      pending: Promise.resolve(),
                      reason: "timeout",
                    });
                  }, this.timeout);
                });
                c.push(a);
              }
              return { responseArray: c, newTimeoutId: b };
            };
            submitAnalytics = (a, b, c) => {
              if (this.analytics)
                try {
                  let d = c ? this.analytics.extractGeo(c) : void 0,
                    e = this.analytics
                      .record({
                        identifier: "denyList" === a.reason ? a.deniedValue : b,
                        time: Date.now(),
                        success: "denyList" === a.reason ? "denied" : a.success,
                        ...d,
                      })
                      .catch((a) => {
                        let b = "Failed to record analytics";
                        (`${a}`.includes("WRONGTYPE") &&
                          (b = `
    Failed to record analytics. See the information below:

    This can occur when you uprade to Ratelimit version 1.1.2
    or later from an earlier version.

    This occurs simply because the way we store analytics data
    has changed. To avoid getting this error, disable analytics
    for *an hour*, then simply enable it back.

    `),
                          console.warn(b, a));
                      });
                  a.pending = Promise.all([a.pending, e]);
                } catch (a) {
                  console.warn("Failed to record analytics", a);
                }
              return a;
            };
            getKey = (a) => [this.prefix, a].join(":");
            getDefinedMembers = (a, b) => [a, b?.ip, b?.userAgent, b?.country].filter(Boolean);
            setDynamicLimit = async (a) => {
              if (!this.dynamicLimits)
                throw Error(
                  "dynamicLimits must be enabled in the Ratelimit constructor to use setDynamicLimit()",
                );
              let b = `${this.prefix}${m}`;
              await (!1 === a.limit ? this.primaryRedis.del(b) : this.primaryRedis.set(b, a.limit));
            };
            getDynamicLimit = async () => {
              if (!this.dynamicLimits)
                throw Error(
                  "dynamicLimits must be enabled in the Ratelimit constructor to use getDynamicLimit()",
                );
              let a = `${this.prefix}${m}`,
                b = await this.primaryRedis.get(a);
              return { dynamicLimit: null === b ? null : Number(b) };
            };
          },
          R = new WeakSet(),
          S = (a, b = !0) => {
            if (
              b &&
              !(
                "object" == typeof process && process && "object" == typeof process.env
                  ? process.env
                  : {}
              ).UPSTASH_DISABLE_TELEMETRY &&
              a &&
              "object" == typeof a &&
              !R.has(a)
            ) {
              R.add(a);
              try {
                a.addTelemetry?.({ sdk: "@upstash/ratelimit@2.2.4" });
              } catch {}
            }
          };
        function T() {
          let a = "",
            b = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
            c = b.length;
          for (let d = 0; d < 16; d++) a += b.charAt(Math.floor(Math.random() * c));
          return a;
        }
        var U = class extends Q {
            constructor(a) {
              for (let b of (super({
                prefix: a.prefix,
                limiter: a.limiter,
                timeout: a.timeout,
                analytics: a.analytics,
                dynamicLimits: a.dynamicLimits,
                ctx: {
                  regionContexts: a.redis.map((b) => ({ redis: b, prefix: a.prefix ?? n })),
                  cache: a.ephemeralCache ? new l(a.ephemeralCache) : void 0,
                },
              }),
              a.redis))
                S(b, a.enableTelemetry);
              a.dynamicLimits &&
                console.warn(
                  "Warning: Dynamic limits are not yet supported for multi-region rate limiters. The dynamicLimits option will be ignored.",
                );
            }
            static fixedWindow(a, b) {
              let c = p(b);
              return () => ({
                async limit(b, d, e) {
                  let f = T(),
                    g = Math.floor(Date.now() / c),
                    h = [d, g].join(":"),
                    i = e ?? 1;
                  if (b.cache && i > 0) {
                    let { blocked: c, reset: e } = b.cache.isBlocked(d);
                    if (c)
                      return {
                        success: !1,
                        limit: a,
                        remaining: 0,
                        reset: e,
                        pending: Promise.resolve(),
                        reason: "cacheBlock",
                      };
                  }
                  let j = b.regionContexts.map((a) => ({
                      redis: a.redis,
                      request: z(a, u.limit, [h], [f, c, i]),
                    })),
                    k =
                      a -
                      (await Promise.any(j.map((a) => a.request))).reduce((a, b, c) => {
                        let d = 0;
                        return (c % 2 && (d = Number.parseInt(b)), a + d);
                      }, 0),
                    l = k >= 0,
                    m = (g + 1) * c;
                  return (
                    b.cache && (l ? i < 0 && b.cache.pop(d) : b.cache.blockUntil(d, m)),
                    {
                      success: l,
                      limit: a,
                      remaining: k,
                      reset: m,
                      pending: (async function () {
                        let b = [
                          ...new Set(
                            (await Promise.all(j.map((a) => a.request)))
                              .flat()
                              .reduce((a, b, c) => (c % 2 == 0 && a.push(b), a), []),
                          ).values(),
                        ];
                        for (let c of j) {
                          let d = (await c.request).reduce((a, b, c) => {
                              let d = 0;
                              return (c % 2 && (d = Number.parseInt(b)), a + d);
                            }, 0),
                            e = (await c.request).reduce(
                              (a, b, c) => (c % 2 == 0 && a.push(b), a),
                              [],
                            );
                          if (d >= a) continue;
                          let f = b.filter((a) => !e.includes(a));
                          if (0 !== f.length) for (let a of f) await c.redis.hset(h, { [a]: i });
                        }
                      })(),
                    }
                  );
                },
                async getRemaining(b, d) {
                  let e = Math.floor(Date.now() / c),
                    f = [d, e].join(":"),
                    g = b.regionContexts.map((a) => ({
                      redis: a.redis,
                      request: z(a, u.getRemaining, [f], [null]),
                    }));
                  return {
                    remaining: Math.max(
                      0,
                      a -
                        (await Promise.any(g.map((a) => a.request))).reduce((a, b, c) => {
                          let d = 0;
                          return (c % 2 && (d = Number.parseInt(b)), a + d);
                        }, 0),
                    ),
                    reset: (e + 1) * c,
                    limit: a,
                  };
                },
                async resetTokens(a, b) {
                  let c = [J(b), "*"].join(":"),
                    d = `${b}:`;
                  (a.cache && a.cache.pop(b),
                    await Promise.all(
                      a.regionContexts.map((a) => {
                        z(a, w, [c], [d]);
                      }),
                    ));
                },
              });
            }
            static slidingWindow(a, b) {
              let c = p(b),
                d = p(b);
              return () => ({
                async limit(b, e, f) {
                  let g = T(),
                    h = Date.now(),
                    i = Math.floor(h / c),
                    j = [e, i].join(":"),
                    k = [e, i - 1].join(":"),
                    l = f ?? 1;
                  if (b.cache && l > 0) {
                    let { blocked: c, reset: d } = b.cache.isBlocked(e);
                    if (c)
                      return {
                        success: !1,
                        limit: a,
                        remaining: 0,
                        reset: d,
                        pending: Promise.resolve(),
                        reason: "cacheBlock",
                      };
                  }
                  let m = b.regionContexts.map((b) => ({
                      redis: b.redis,
                      request: z(b, v.limit, [j, k], [a, h, d, g, l]),
                    })),
                    n = (h % d) / d,
                    [o, p, q] = await Promise.any(m.map((a) => a.request));
                  q && o.push(g, l.toString());
                  let r =
                      a -
                      (Math.ceil(
                        p.reduce((a, b, c) => {
                          let d = 0;
                          return (c % 2 && (d = Number.parseInt(b)), a + d);
                        }, 0) *
                          (1 - n),
                      ) +
                        o.reduce((a, b, c) => {
                          let d = 0;
                          return (c % 2 && (d = Number.parseInt(b)), a + d);
                        }, 0)),
                    s = (i + 1) * d;
                  return (
                    b.cache && (q ? l < 0 && b.cache.pop(e) : b.cache.blockUntil(e, s)),
                    {
                      success: !!q,
                      limit: a,
                      remaining: Math.max(0, r),
                      reset: s,
                      pending: (async function () {
                        let b = [
                          ...new Set(
                            (await Promise.all(m.map((a) => a.request)))
                              .flatMap(([a]) => a)
                              .reduce((a, b, c) => (c % 2 == 0 && a.push(b), a), []),
                          ).values(),
                        ];
                        for (let c of m) {
                          let [d, e, f] = await c.request,
                            g = d.reduce((a, b, c) => (c % 2 == 0 && a.push(b), a), []);
                          if (
                            d.reduce((a, b, c) => {
                              let d = 0;
                              return (c % 2 && (d = Number.parseInt(b)), a + d);
                            }, 0) >= a
                          )
                            continue;
                          let h = b.filter((a) => !g.includes(a));
                          if (0 !== h.length) for (let a of h) await c.redis.hset(j, { [a]: l });
                        }
                      })(),
                    }
                  );
                },
                async getRemaining(b, d) {
                  let e = Date.now(),
                    f = Math.floor(e / c),
                    g = [d, f].join(":"),
                    h = [d, f - 1].join(":"),
                    i = b.regionContexts.map((a) => ({
                      redis: a.redis,
                      request: z(a, v.getRemaining, [g, h], [e, c]),
                    }));
                  return {
                    remaining: Math.max(0, a - (await Promise.any(i.map((a) => a.request)))),
                    reset: (f + 1) * c,
                    limit: a,
                  };
                },
                async resetTokens(a, b) {
                  let c = [J(b), "*"].join(":"),
                    d = `${b}:`;
                  (a.cache && a.cache.pop(b),
                    await Promise.all(
                      a.regionContexts.map((a) => {
                        z(a, w, [c], [d]);
                      }),
                    ));
                },
              });
            }
          },
          V = class extends Q {
            constructor(a) {
              (super({
                prefix: a.prefix,
                limiter: a.limiter,
                timeout: a.timeout,
                analytics: a.analytics,
                ctx: { redis: a.redis, prefix: a.prefix ?? n },
                ephemeralCache: a.ephemeralCache,
                enableProtection: a.enableProtection,
                denyListThreshold: a.denyListThreshold,
                dynamicLimits: a.dynamicLimits,
              }),
                S(a.redis, a.enableTelemetry));
            }
            static fixedWindow(a, b) {
              let c = p(b);
              return () => ({
                async limit(b, d, e) {
                  let f = Math.floor(Date.now() / c),
                    g = [d, f].join(":"),
                    h = e ?? 1;
                  if (b.cache && h > 0) {
                    let { blocked: c, reset: e } = b.cache.isBlocked(d);
                    if (c)
                      return {
                        success: !1,
                        limit: a,
                        remaining: 0,
                        reset: e,
                        pending: Promise.resolve(),
                        reason: "cacheBlock",
                      };
                  }
                  let i = b.dynamicLimits ? [`${b.prefix}${m}`] : [],
                    [j, k] = await z(b, q.limit, [g, ...i], [a, c, h]),
                    l = j <= k,
                    n = Math.max(0, k - j),
                    o = (f + 1) * c;
                  return (
                    b.cache && (l ? h < 0 && b.cache.pop(d) : b.cache.blockUntil(d, o)),
                    { success: l, limit: k, remaining: n, reset: o, pending: Promise.resolve() }
                  );
                },
                async getRemaining(b, d) {
                  let e = Math.floor(Date.now() / c),
                    f = [d, e].join(":"),
                    g = b.dynamicLimits ? [`${b.prefix}${m}`] : [],
                    [h, i] = await z(b, q.getRemaining, [f, ...g], [a]);
                  return { remaining: Math.max(0, h), reset: (e + 1) * c, limit: i };
                },
                async resetTokens(a, b) {
                  let c = [J(b), "*"].join(":"),
                    d = `${b}:`;
                  (a.cache && a.cache.pop(b), await z(a, w, [c], [d]));
                },
              });
            }
            static slidingWindow(a, b) {
              let c = p(b);
              return () => ({
                async limit(b, d, e) {
                  let f = Date.now(),
                    g = Math.floor(f / c),
                    h = [d, g].join(":"),
                    i = [d, g - 1].join(":"),
                    j = e ?? 1;
                  if (b.cache && j > 0) {
                    let { blocked: c, reset: e } = b.cache.isBlocked(d);
                    if (c)
                      return {
                        success: !1,
                        limit: a,
                        remaining: 0,
                        reset: e,
                        pending: Promise.resolve(),
                        reason: "cacheBlock",
                      };
                  }
                  let k = b.dynamicLimits ? [`${b.prefix}${m}`] : [],
                    [l, n] = await z(b, r.limit, [h, i, ...k], [a, f, c, j]),
                    o = l >= 0,
                    p = (g + 1) * c;
                  return (
                    b.cache && (o ? j < 0 && b.cache.pop(d) : b.cache.blockUntil(d, p)),
                    {
                      success: o,
                      limit: n,
                      remaining: Math.max(0, l),
                      reset: p,
                      pending: Promise.resolve(),
                    }
                  );
                },
                async getRemaining(b, d) {
                  let e = Date.now(),
                    f = Math.floor(e / c),
                    g = [d, f].join(":"),
                    h = [d, f - 1].join(":"),
                    i = b.dynamicLimits ? [`${b.prefix}${m}`] : [],
                    [j, k] = await z(b, r.getRemaining, [g, h, ...i], [a, e, c]);
                  return { remaining: Math.max(0, j), reset: (f + 1) * c, limit: k };
                },
                async resetTokens(a, b) {
                  let c = [J(b), "*"].join(":"),
                    d = `${b}:`;
                  (a.cache && a.cache.pop(b), await z(a, w, [c], [d]));
                },
              });
            }
            static tokenBucket(a, b, c) {
              let d = p(b);
              return () => ({
                async limit(b, e, f) {
                  I(b.prefix, e);
                  let g = Date.now(),
                    h = f ?? 1;
                  if (b.cache && h > 0) {
                    let { blocked: a, reset: d } = b.cache.isBlocked(e);
                    if (a)
                      return {
                        success: !1,
                        limit: c,
                        remaining: 0,
                        reset: d,
                        pending: Promise.resolve(),
                        reason: "cacheBlock",
                      };
                  }
                  let i = b.dynamicLimits ? [`${b.prefix}${m}`] : [],
                    [j, k, l] = await z(b, s.limit, [e, ...i], [c, d, a, g, h]),
                    n = j >= 0;
                  return (
                    b.cache && (n ? h < 0 && b.cache.pop(e) : b.cache.blockUntil(e, k)),
                    {
                      success: n,
                      limit: l,
                      remaining: Math.max(0, j),
                      reset: k,
                      pending: Promise.resolve(),
                    }
                  );
                },
                async getRemaining(a, b) {
                  I(a.prefix, b);
                  let e = a.dynamicLimits ? [`${a.prefix}${m}`] : [],
                    [f, g, h] = await z(a, s.getRemaining, [b, ...e], [c]),
                    i = Date.now() + d,
                    j = g + d;
                  return { remaining: Math.max(0, f), reset: -1 === g ? i : j, limit: h };
                },
                async resetTokens(a, b) {
                  I(a.prefix, b);
                  let c = J(b);
                  (a.cache && a.cache.pop(b), await z(a, w, [c], [""]));
                },
              });
            }
            static cachedFixedWindow(a, b) {
              let c = p(b);
              return () => ({
                async limit(b, d, e) {
                  if (!b.cache) throw Error("This algorithm requires a cache");
                  b.dynamicLimits &&
                    console.warn(
                      "Warning: Dynamic limits are not yet supported for cachedFixedWindow algorithm. The dynamicLimits option will be ignored.",
                    );
                  let f = Math.floor(Date.now() / c),
                    g = [d, f].join(":"),
                    h = (f + 1) * c,
                    i = e ?? 1;
                  if ("number" == typeof b.cache.get(g)) {
                    let d = b.cache.incr(g, i),
                      e = d <= a,
                      f = e ? z(b, t.limit, [g], [c, i]) : Promise.resolve();
                    return { success: e, limit: a, remaining: a - d, reset: h, pending: f };
                  }
                  let j = await z(b, t.limit, [g], [c, i]);
                  b.cache.set(g, j);
                  let k = a - j;
                  return {
                    success: k >= 0,
                    limit: a,
                    remaining: k,
                    reset: h,
                    pending: Promise.resolve(),
                  };
                },
                async getRemaining(b, d) {
                  if (!b.cache) throw Error("This algorithm requires a cache");
                  let e = Math.floor(Date.now() / c),
                    f = [d, e].join(":");
                  return "number" == typeof b.cache.get(f)
                    ? {
                        remaining: Math.max(0, a - (b.cache.get(f) ?? 0)),
                        reset: (e + 1) * c,
                        limit: a,
                      }
                    : {
                        remaining: Math.max(0, a - (await z(b, t.getRemaining, [f], [null]))),
                        reset: (e + 1) * c,
                        limit: a,
                      };
                },
                async resetTokens(a, b) {
                  if (!a.cache) throw Error("This algorithm requires a cache");
                  let d = [b, Math.floor(Date.now() / c)].join(":");
                  a.cache.pop(d);
                  let e = [J(b), "*"].join(":"),
                    f = `${b}:`;
                  await z(a, w, [e], [f]);
                },
              });
            }
          };
      },
      4147,
      (a) => {
        var b = a.i(62810);
        a.s(["z", 0, b]);
      },
      71724,
      62810,
      (a) => {
        let b, c, d, e, f, g, h, i, j, k;
        function l(a) {
          return a;
        }
        function m(a) {
          return a;
        }
        function n() {
          return (a) => a;
        }
        function o(a) {}
        function p(a) {
          throw Error("Unexpected value in exhaustive check");
        }
        function q(a) {}
        function r(a) {
          let b = Object.values(a).filter((a) => "number" == typeof a);
          return Object.entries(a)
            .filter(([a, c]) => -1 === b.indexOf(+a))
            .map(([a, b]) => b);
        }
        function s(a, b = "|") {
          return a.map((a) => aa(a)).join(b);
        }
        function t(a, b) {
          return "bigint" == typeof b ? b.toString() : b;
        }
        a.s(
          [
            "BIGINT_FORMAT_RANGES",
            () => ad,
            "CONSTANT_CATCH",
            () => aQ,
            "Class",
            () => aH,
            "NUMBER_FORMAT_RANGES",
            () => ac,
            "aborted",
            () => an,
            "allowsEval",
            () => R,
            "assert",
            () => q,
            "assertEqual",
            () => l,
            "assertIs",
            () => o,
            "assertNever",
            () => p,
            "assertNotEqual",
            () => m,
            "assignProp",
            () => C,
            "attachSchema",
            () => as,
            "base64ToUint8Array",
            () => aB,
            "base64urlToUint8Array",
            () => aD,
            "cached",
            () => v,
            "captureStackTrace",
            () => P,
            "cleanEnum",
            () => aA,
            "cleanRegex",
            () => x,
            "clone",
            () => Z,
            "cloneDef",
            () => J,
            "codePointLength",
            () => aw,
            "constantCatch",
            () => aR,
            "createTransparentProxy",
            () => _,
            "defineLazy",
            () => A,
            "defineLazyInternal",
            () => aO,
            "derived",
            () => aL,
            "esc",
            () => N,
            "escapeRegex",
            () => Y,
            "explicitlyAborted",
            () => ao,
            "extend",
            () => ah,
            "finalizeIssue",
            () => at,
            "floatSafeRemainder",
            () => y,
            "getElementAtPath",
            () => K,
            "getEnumValues",
            () => r,
            "getLengthableOrigin",
            () => ax,
            "getParsedType",
            () => V,
            "getSizableOrigin",
            () => au,
            "hexToUint8Array",
            () => aF,
            "hide",
            () => aK,
            "installLazyProp",
            () => aP,
            "isObject",
            () => Q,
            "isPlainObject",
            () => S,
            "issue",
            () => az,
            "joinValues",
            () => s,
            "jsonStringifyReplacer",
            () => t,
            "members",
            () => aI,
            "merge",
            () => ak,
            "mergeDefs",
            () => I,
            "normalizeParams",
            () => $,
            "nullish",
            () => w,
            "numKeys",
            () => U,
            "objectClone",
            () => B,
            "omit",
            () => ag,
            "optionalKeys",
            () => ab,
            "own",
            () => aJ,
            "parsedType",
            () => ay,
            "partial",
            () => al,
            "pick",
            () => ae,
            "prefixIssues",
            () => ap,
            "primitiveTypes",
            () => X,
            "promiseAllObject",
            () => L,
            "propertyKeyTypes",
            () => W,
            "randomString",
            () => M,
            "rawShape",
            () => D,
            "required",
            () => am,
            "safeExtend",
            () => aj,
            "shallowClone",
            () => T,
            "sizeCaps",
            () => ar,
            "slugify",
            () => O,
            "stringifyPrimitive",
            () => aa,
            "toZod",
            () => n,
            "uint8ArrayToBase64",
            () => aC,
            "uint8ArrayToBase64url",
            () => aE,
            "uint8ArrayToHex",
            () => aG,
            "unwrapMessage",
            () => aq,
          ],
          86618,
        );
        class u {
          constructor(a) {
            ((this._getter = a), (this._value = void 0));
          }
          get value() {
            let a = this._getter;
            return (void 0 !== a && ((this._value = a()), (this._getter = void 0)), this._value);
          }
        }
        function v(a) {
          return new u(a);
        }
        function w(a) {
          return null == a;
        }
        function x(a) {
          let b = +!!a.startsWith("^"),
            c = a.endsWith("$") ? a.length - 1 : a.length;
          return a.slice(b, c);
        }
        function y(a, b) {
          let c = a / b,
            d = Math.round(c),
            e = 4 * Number.EPSILON * Math.max(Math.abs(c), 1);
          return Math.abs(c - d) < e ? 0 : c - d;
        }
        let z = Symbol("evaluating");
        function A(a, b, c) {
          let d;
          Object.defineProperty(a, b, {
            get() {
              if (d !== z) return (void 0 === d && ((d = z), (d = c())), d);
            },
            set(c) {
              Object.defineProperty(a, b, { value: c });
            },
            configurable: !0,
          });
        }
        function B(a) {
          return Object.create(Object.getPrototypeOf(a), Object.getOwnPropertyDescriptors(a));
        }
        function C(a, b, c) {
          Object.defineProperty(a, b, { value: c, writable: !0, enumerable: !0, configurable: !0 });
        }
        function D(a) {
          let b = Object.getOwnPropertyDescriptor(a, "shape");
          return b?.get ? b.get.raw : b?.value;
        }
        function E(a) {
          return D(a._zod.def) ?? a._zod.def.shape;
        }
        function F(a, b, c) {
          Object.defineProperty(a, b, {
            get() {
              let a = c();
              return (C(this, b, a), a);
            },
            enumerable: !0,
            configurable: !0,
          });
        }
        function G(a, b, c) {
          b in a ? C(a, b, c) : (a[b] = c);
        }
        function H(a, b, c, d) {
          let e = E(b);
          for (let f of c) {
            let c = Object.getOwnPropertyDescriptor(e, f);
            c.enumerable &&
              (c.get
                ? F(a, f, () => {
                    let a = b._zod.def.shape[f];
                    return d ? d(a, f) : a;
                  })
                : G(a, f, d ? d(c.value, f) : c.value));
          }
        }
        function I(...a) {
          let b = {};
          for (let c of a) Object.assign(b, Object.getOwnPropertyDescriptors(c));
          return Object.defineProperties({}, b);
        }
        function J(a) {
          return I(a._zod.def);
        }
        function K(a, b) {
          return b ? b.reduce((a, b) => a?.[b], a) : a;
        }
        function L(a) {
          let b = Object.keys(a);
          return Promise.all(b.map((b) => a[b])).then((a) => {
            let c = {};
            for (let d = 0; d < b.length; d++) c[b[d]] = a[d];
            return c;
          });
        }
        function M(a = 10) {
          let b = "abcdefghijklmnopqrstuvwxyz",
            c = "";
          for (let d = 0; d < a; d++) c += b[Math.floor(Math.random() * b.length)];
          return c;
        }
        function N(a) {
          return JSON.stringify(a);
        }
        function O(a) {
          return a
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, "")
            .replace(/[\s_-]+/g, "-")
            .replace(/^-+|-+$/g, "");
        }
        let P = "captureStackTrace" in Error ? Error.captureStackTrace : (...a) => {};
        function Q(a) {
          return "object" == typeof a && null !== a && !Array.isArray(a);
        }
        let R = v(() => {
          if (
            aX.jitless ||
            ("u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare"))
          )
            return !1;
          try {
            return (Function(""), !0);
          } catch (a) {
            return !1;
          }
        });
        function S(a) {
          if (!1 === Q(a)) return !1;
          let b = a.constructor;
          if (void 0 === b || "function" != typeof b) return !0;
          let c = b.prototype;
          return !1 !== Q(c) && !1 !== Object.prototype.hasOwnProperty.call(c, "isPrototypeOf");
        }
        function T(a) {
          return S(a)
            ? { ...a }
            : Array.isArray(a)
              ? [...a]
              : a instanceof Map
                ? new Map(a)
                : a instanceof Set
                  ? new Set(a)
                  : a;
        }
        function U(a) {
          let b = 0;
          for (let c in a) Object.prototype.hasOwnProperty.call(a, c) && b++;
          return b;
        }
        let V = (a) => {
            let b = typeof a;
            switch (b) {
              case "undefined":
                return "undefined";
              case "string":
                return "string";
              case "number":
                return Number.isNaN(a) ? "nan" : "number";
              case "boolean":
                return "boolean";
              case "function":
                return "function";
              case "bigint":
                return "bigint";
              case "symbol":
                return "symbol";
              case "object":
                if (Array.isArray(a)) return "array";
                if (null === a) return "null";
                if (
                  a.then &&
                  "function" == typeof a.then &&
                  a.catch &&
                  "function" == typeof a.catch
                )
                  return "promise";
                if ("u" > typeof Map && a instanceof Map) return "map";
                if ("u" > typeof Set && a instanceof Set) return "set";
                if ("u" > typeof Date && a instanceof Date) return "date";
                if ("u" > typeof File && a instanceof File) return "file";
                return "object";
              default:
                throw Error(`Unknown data type: ${b}`);
            }
          },
          W = new Set(["string", "number", "symbol"]),
          X = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
        function Y(a) {
          return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }
        function Z(a, b, c) {
          let d = new a._zod.constr(b ?? a._zod.def);
          return ((!b || c?.parent) && (d._zod.parent = a), d);
        }
        function $(a) {
          if (!a) return {};
          if ("string" == typeof a) return { error: () => a };
          if (a?.message !== void 0) {
            if (a?.error !== void 0)
              throw Error("Cannot specify both `message` and `error` params");
            a.error = a.message;
          }
          return (delete a.message, "string" == typeof a.error)
            ? { ...a, error: () => a.error }
            : a;
        }
        function _(a) {
          let b;
          return new Proxy(
            {},
            {
              get: (c, d, e) => (b ?? (b = a()), Reflect.get(b, d, e)),
              set: (c, d, e, f) => (b ?? (b = a()), Reflect.set(b, d, e, f)),
              has: (c, d) => (b ?? (b = a()), Reflect.has(b, d)),
              deleteProperty: (c, d) => (b ?? (b = a()), Reflect.deleteProperty(b, d)),
              ownKeys: (c) => (b ?? (b = a()), Reflect.ownKeys(b)),
              getOwnPropertyDescriptor: (c, d) => (
                b ?? (b = a()),
                Reflect.getOwnPropertyDescriptor(b, d)
              ),
              defineProperty: (c, d, e) => (b ?? (b = a()), Reflect.defineProperty(b, d, e)),
            },
          );
        }
        function aa(a) {
          return "bigint" == typeof a
            ? a.toString() + "n"
            : "string" == typeof a
              ? `"${a}"`
              : `${a}`;
        }
        function ab(a) {
          return Object.keys(a).filter(
            (b) => void 0 !== a[b]._zod.optin && "optional" === a[b]._zod.optout,
          );
        }
        let ac = {
            safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
            int32: [-0x80000000, 0x7fffffff],
            uint32: [0, 0xffffffff],
            float32: [-34028234663852886e22, 34028234663852886e22],
            float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
          },
          ad = {
            int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
            uint64: [BigInt(0), BigInt("18446744073709551615")],
          };
        function ae(a, b) {
          let c = a._zod.def,
            d = c.checks;
          if (d && d.length > 0)
            throw Error(".pick() cannot be used on object schemas containing refinements");
          let e = {};
          return (H(e, a, af(a, b)), Z(a, I(c, { shape: e, checks: [] })));
        }
        function af(a, b) {
          let c = E(a),
            d = [];
          for (let a of Reflect.ownKeys(b)) {
            if (!Object.getOwnPropertyDescriptor(c, a)?.enumerable)
              throw Error(`Unrecognized key: "${String(a)}"`);
            b[a] && d.push(a);
          }
          return d;
        }
        function ag(a, b) {
          let c = a._zod.def,
            d = c.checks;
          if (d && d.length > 0)
            throw Error(".omit() cannot be used on object schemas containing refinements");
          let e = new Set(af(a, b)),
            f = {};
          return (
            H(
              f,
              a,
              Reflect.ownKeys(E(a)).filter((a) => !e.has(a)),
            ),
            Z(a, I(c, { shape: f, checks: [] }))
          );
        }
        function ah(a, b) {
          if (!S(b)) throw Error("Invalid input to extend: expected a plain object");
          let c = a._zod.def.checks;
          if (c && c.length > 0) {
            let c = E(a);
            for (let a of Reflect.ownKeys(b))
              if (void 0 !== Object.getOwnPropertyDescriptor(c, a))
                throw Error(
                  "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
                );
          }
          return Z(a, I(a._zod.def, { shape: ai(a, b) }));
        }
        function ai(a, b) {
          let c = {};
          H(c, a, Reflect.ownKeys(E(a)));
          for (let a of Reflect.ownKeys(b)) {
            let d = Object.getOwnPropertyDescriptor(b, a);
            d.enumerable && (d.get ? F(c, a, () => b[a]) : G(c, a, d.value));
          }
          return c;
        }
        function aj(a, b) {
          if (!S(b)) throw Error("Invalid input to safeExtend: expected a plain object");
          return Z(a, I(a._zod.def, { shape: ai(a, b) }));
        }
        function ak(a, b) {
          if (!b?._zod?.def)
            throw Error(
              "Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.",
            );
          if (a._zod.def.checks?.length)
            throw Error(
              ".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.",
            );
          let c = {};
          (H(c, a, Reflect.ownKeys(E(a))), H(c, b, Reflect.ownKeys(E(b))));
          let d = I(a._zod.def, {
            shape: c,
            get catchall() {
              return b._zod.def.catchall;
            },
            checks: b._zod.def.checks ?? [],
          });
          return Z(a, d);
        }
        function al(a, b, c, d = "partial") {
          let e = b._zod.def.checks;
          if (e && e.length > 0)
            throw Error(`.${d}() cannot be used on object schemas containing refinements`);
          let f = c ? new Set(af(b, c)) : void 0,
            g = {};
          return (
            H(
              g,
              b,
              Reflect.ownKeys(E(b)),
              a && ((b, c) => (f && !f.has(c) ? b : new a({ type: "optional", innerType: b }))),
            ),
            Z(b, I(b._zod.def, { shape: g, checks: [] }))
          );
        }
        function am(a, b, c) {
          let d = c ? new Set(af(b, c)) : void 0,
            e = {};
          return (
            H(e, b, Reflect.ownKeys(E(b)), (b, c) =>
              d && !d.has(c) ? b : new a({ type: "nonoptional", innerType: b }),
            ),
            Z(b, I(b._zod.def, { shape: e }))
          );
        }
        function an(a, b = 0) {
          if (!0 === a.aborted) return !0;
          for (let c = b; c < a.issues.length; c++) if (a.issues[c]?.continue !== !0) return !0;
          return !1;
        }
        function ao(a, b = 0) {
          if (!0 === a.aborted) return !0;
          for (let c = b; c < a.issues.length; c++) if (a.issues[c]?.continue === !1) return !0;
          return !1;
        }
        function ap(a, b) {
          return b.map((b) => (b.path ?? (b.path = []), b.path.unshift(a), b));
        }
        function aq(a) {
          return "string" == typeof a ? a : a?.message;
        }
        function ar(a) {
          let b = [];
          for (let c of a ?? []) {
            let a = c._zod.def;
            if (!/_(length|size)$|_equals$/.test(a.check)) break;
            let d = a.maximum ?? a.length ?? a.size;
            d >= 0 && b.push([d, c]);
          }
          return b;
        }
        function as(a, b, c) {
          var d;
          for (let e = b; e < a.length; e++) (d = a[e]).schema ?? (d.schema = c);
        }
        function at(a, b, c) {
          let d = a.inst?._zod?.traits;
          d?.has("$ZodType") &&
            (d.has("$ZodCheck") ? (a.schema ?? (a.schema = a.inst)) : (a.schema = a.inst));
          let e = a.schema !== a.inst ? a.schema?._zod.def?.error : void 0,
            f = a.message
              ? a.message
              : (aq(a.inst?._zod.def?.error?.(a)) ??
                aq(e?.(a)) ??
                aq(b?.error?.(a)) ??
                aq(c.customError?.(a)) ??
                aq(c.localeError?.(a)) ??
                "Invalid input"),
            g = {};
          for (let b of Object.keys(a))
            "inst" !== b &&
              "schema" !== b &&
              "continue" !== b &&
              "input" !== b &&
              "__proto__" !== b &&
              (g[b] = a[b]);
          return (
            g.path ?? (g.path = []),
            (g.message = f),
            b?.reportInput && (g.input = a.input),
            g
          );
        }
        function au(a) {
          return a instanceof Set
            ? "set"
            : a instanceof Map
              ? "map"
              : a instanceof File
                ? "file"
                : "unknown";
        }
        let av = /[\uD800-\uDBFF]/;
        function aw(a) {
          let b = a.length;
          if (!av.test(a)) return b;
          let c = b;
          for (let d = 0; d < b - 1; d++)
            (64512 & a.charCodeAt(d)) == 55296 &&
              (64512 & a.charCodeAt(d + 1)) == 56320 &&
              (c--, d++);
          return c;
        }
        function ax(a) {
          return Array.isArray(a) ? "array" : "string" == typeof a ? "string" : "unknown";
        }
        function ay(a) {
          let b = typeof a;
          switch (b) {
            case "number":
              return Number.isNaN(a) ? "nan" : "number";
            case "object":
              if (null === a) return "null";
              if (Array.isArray(a)) return "array";
              if (
                a &&
                Object.getPrototypeOf(a) !== Object.prototype &&
                "constructor" in a &&
                a.constructor
              )
                return a.constructor.name;
          }
          return b;
        }
        function az(...a) {
          let [b, c, d] = a;
          return "string" == typeof b
            ? { message: b, code: "custom", input: c, inst: d }
            : { ...b };
        }
        function aA(a) {
          return Object.entries(a)
            .filter(([a, b]) => Number.isNaN(Number.parseInt(a, 10)))
            .map((a) => a[1]);
        }
        function aB(a) {
          let b = atob(a),
            c = new Uint8Array(b.length);
          for (let a = 0; a < b.length; a++) c[a] = b.charCodeAt(a);
          return c;
        }
        function aC(a) {
          let b = "";
          for (let c = 0; c < a.length; c++) b += String.fromCharCode(a[c]);
          return btoa(b);
        }
        function aD(a) {
          let b = a.replace(/-/g, "+").replace(/_/g, "/"),
            c = "=".repeat((4 - (b.length % 4)) % 4);
          return aB(b + c);
        }
        function aE(a) {
          return aC(a).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
        }
        function aF(a) {
          let b = a.replace(/^0x/, "");
          if (b.length % 2 != 0) throw Error("Invalid hex string length");
          let c = new Uint8Array(b.length / 2);
          for (let a = 0; a < b.length; a += 2) c[a / 2] = Number.parseInt(b.slice(a, a + 2), 16);
          return c;
        }
        function aG(a) {
          return Array.from(a)
            .map((a) => a.toString(16).padStart(2, "0"))
            .join("");
        }
        class aH {
          constructor(...a) {}
        }
        function aI(a, b) {
          for (let c in b) {
            let d = Object.getOwnPropertyDescriptor(b, c);
            d.get
              ? Object.defineProperty(a, c, { ...d, enumerable: !1 })
              : (function (a, b, c) {
                  Object.defineProperty(a, b, {
                    configurable: !0,
                    get() {
                      return this == null ? c : aJ(this, b, c.bind(this));
                    },
                    set(a) {
                      aJ(this, b, a);
                    },
                  });
                })(a, c, d.value);
          }
        }
        function aJ(a, b, c, d = !0) {
          return (
            Object.defineProperty(a, b, {
              configurable: !0,
              writable: !0,
              enumerable: d,
              value: c,
            }),
            c
          );
        }
        function aK(a, b, c) {
          return aJ(a, b, c, !1);
        }
        function aL(a, b) {
          for (let c in a) {
            let d = a[c];
            Object.defineProperty(b, c, {
              configurable: !0,
              enumerable: !0,
              get() {
                return aJ(this, c, d(this));
              },
              set(a) {
                aJ(this, c, a);
              },
            });
          }
          return b;
        }
        let aM = !1,
          aN = {
            configurable: !0,
            get() {
              aM = !0;
            },
          };
        function aO(a, c, d) {
          let e = Object.getPrototypeOf(a._zod);
          if (c in e && b !== a._zod) {
            b = void 0;
            return;
          }
          ((b = a._zod),
            Object.defineProperty(e, c, {
              configurable: !0,
              get() {
                Object.defineProperty(this, c, aN);
                let a = aM;
                aM = !1;
                try {
                  let b = d(this);
                  return (
                    aM
                      ? delete this[c]
                      : Object.defineProperty(this, c, {
                          configurable: !0,
                          writable: !0,
                          value: b,
                        }),
                    (aM = aM || a),
                    b
                  );
                } catch (b) {
                  throw (delete this[c], (aM = aM || a), b);
                }
              },
              set(a) {
                Object.defineProperty(this, c, { configurable: !0, writable: !0, value: a });
              },
            }));
        }
        function aP(a, b, c, d) {
          let e,
            f = b in (e = Object.getPrototypeOf(a)) ? void 0 : e;
          f &&
            Object.defineProperty(f, b, {
              configurable: !0,
              get() {
                let a = { configurable: !0, writable: !0, enumerable: d, value: void 0 };
                return (
                  Object.defineProperty(this, b, a),
                  (a.value = c(this)),
                  Object.defineProperty(this, b, a),
                  a.value
                );
              },
              set(a) {
                Object.defineProperty(this, b, {
                  configurable: !0,
                  writable: !0,
                  enumerable: d,
                  value: a,
                });
              },
            });
        }
        let aQ = "~constantCatch";
        function aR(a) {
          let b = () => a;
          return ((b[aQ] = !0), b);
        }
        let aS = { value: void 0, enumerable: !1 },
          aT = "captureStackTrace" in Error ? Error : null;
        function aU(a, b, c, d) {
          function e(a) {
            ((this.def = a), (this.constr = j), (this.traits = new Set()));
          }
          e.prototype = {};
          let f = c && new WeakSet();
          function g(d, g) {
            if (d._zod) {
              if (d._zod.traits.has(a)) return;
            } else {
              aS.value = new e(g);
              try {
                Object.defineProperty(d, "_zod", aS);
              } finally {
                aS.value = void 0;
              }
            }
            if ((d._zod.traits.add(a), b(d, g), f)) {
              let a = Object.getPrototypeOf(d),
                b = d._zod.constr.prototype,
                e = a;
              for (; e && e !== b;) e = Object.getPrototypeOf(e);
              let g = e ?? a;
              f.has(g) || (f.add(g), aI(g, c));
            }
            let h = j.prototype;
            for (let a in h)
              Object.prototype.hasOwnProperty.call(h, a) && (a in d || (d[a] = h[a].bind(d)));
          }
          let h = d?.Parent ?? Object;
          class i extends h {}
          function j(a) {
            let b = d?.Parent
              ? (function (a) {
                  let b = aT;
                  if (b) {
                    let c = b.stackTraceLimit;
                    if ("number" == typeof c) {
                      try {
                        b.stackTraceLimit = 0;
                      } catch {
                        return ((aT = null), new a());
                      }
                      try {
                        return new a();
                      } finally {
                        b.stackTraceLimit = c;
                      }
                    }
                  }
                  return new a();
                })(i)
              : this;
            g(b, a);
            let c = b._zod.deferred;
            if (c) {
              for (let a of c) a();
              b._zod.deferred = void 0;
            }
            let e = globalThis.__zod_globalConfig?.postProcessor;
            return (e && e(b), b);
          }
          return (
            Object.defineProperty(i, "name", { value: a }),
            Object.defineProperty(j, "init", { value: g }),
            Object.defineProperty(j, Symbol.hasInstance, {
              value: (b) => (!!d?.Parent && b instanceof d.Parent) || b?._zod?.traits?.has(a),
            }),
            Object.defineProperty(j, "name", { value: a }),
            j
          );
        }
        class aV extends Error {
          constructor() {
            super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
          }
        }
        class aW extends Error {
          constructor(a) {
            (super(`Encountered unidirectional transform during encode: ${a}`),
              (this.name = "ZodEncodeError"));
          }
        }
        (d7 = globalThis).__zod_globalConfig ?? (d7.__zod_globalConfig = {});
        let aX = globalThis.__zod_globalConfig;
        function aY(a) {
          return (a && Object.assign(aX, a), aX);
        }
        class aZ extends Error {
          constructor() {
            (super("Cannot parse a reference cycle that closes through a transform"),
              (this.name = "ZodCyclicError"));
          }
        }
        let a$ = "~memo",
          a_ = [];
        function a0(a) {
          return null !== a && "object" == typeof a;
        }
        function a1(a) {
          return a.map((a) => (a.path ? { ...a, path: a.path.slice() } : { ...a }));
        }
        let a2 = new WeakMap(),
          a3 = [],
          a4 = {
            alloc(a, b, d) {
              let e = c;
              if (!e) return d;
              c = void 0;
              let f = { value: d, issues: null };
              return (e.set(b.value, f), a3.push(f), d);
            },
            guard(a) {
              var b;
              ((b = a._zod).deferred ?? (b.deferred = []),
                a._zod.deferred.push(() => {
                  let b = a._zod.parse,
                    c = (a, c) => {
                      var d, e;
                      let f;
                      if (
                        "backward" !== c.direction &&
                        ((d = c),
                        (e = a.value),
                        void 0 !== (f = d[a$]?.backEdges) && a0(e) && f.has(e))
                      )
                        throw new aZ();
                      return b(a, c);
                    };
                  ((a._zod.parse = c), a._zod.run === b && (a._zod.run = c));
                }));
            },
            attach(a) {
              var b;
              let d,
                e,
                f,
                g = !1;
              ((b = a._zod).deferred ?? (b.deferred = []),
                a._zod.deferred.push(() => {
                  let b = a._zod.parse,
                    h = (i, j) => {
                      let k;
                      if (void 0 === d) {
                        let c = (function a(b, c, d) {
                          var e, f;
                          let g = a2.get(b);
                          if (void 0 !== g) return 2 * !!g;
                          if (c.has(b)) return 2;
                          c.add(b);
                          let h = 0,
                            i = (b) => {
                              if (2 !== h && b?._zod) {
                                let e = a(b, c, d);
                                e > h && (h = e);
                              }
                            },
                            j = (a) => {
                              a > h && (h = a);
                            },
                            k = b._zod.def;
                          switch (k.type) {
                            case "object": {
                              let b = D(k);
                              (j(
                                b
                                  ? ((b, e) => {
                                      let f = 0;
                                      for (let g of Reflect.ownKeys(b)) {
                                        let h = Object.getOwnPropertyDescriptor(b, g);
                                        if (e && !h.enumerable) continue;
                                        let i = h.get ? 1 : h.value?._zod ? a(h.value, c, d) : 0;
                                        i > f && (f = i);
                                      }
                                      return f;
                                    })(b, !0)
                                  : 1,
                              ),
                                i(k.catchall));
                              break;
                            }
                            case "array":
                              i(k.element);
                              break;
                            case "tuple":
                              for (let a of k.items) i(a);
                              i(k.rest);
                              break;
                            case "record":
                            case "map":
                              (i(k.keyType), i(k.valueType));
                              break;
                            case "set":
                              i(k.valueType);
                              break;
                            case "union":
                              for (let a of k.options) i(a);
                              break;
                            case "intersection":
                              (i(k.left), i(k.right));
                              break;
                            case "optional":
                            case "nullable":
                            case "default":
                            case "prefault":
                            case "catch":
                            case "readonly":
                            case "nonoptional":
                            case "promise":
                            case "success":
                              i(k.innerType);
                              break;
                            case "pipe":
                              (i(k.in), i(k.out));
                              break;
                            case "function":
                              (i(k.input), i(k.output));
                              break;
                            case "lazy": {
                              let e = k._cachedInner ?? (d ? b._zod.innerType : void 0);
                              j(e ? a(e, c, !1) : 1);
                              break;
                            }
                            case "template_literal":
                            case "string":
                            case "number":
                            case "int":
                            case "boolean":
                            case "bigint":
                            case "symbol":
                            case "undefined":
                            case "null":
                            case "void":
                            case "never":
                            case "any":
                            case "unknown":
                            case "date":
                            case "nan":
                            case "enum":
                            case "literal":
                            case "file":
                            case "transform":
                            case "custom":
                              break;
                            default:
                              for (let a in k) {
                                let b = Object.getOwnPropertyDescriptor(k, a);
                                if (!b || b.get) continue;
                                let c = b.value;
                                if (c && "object" == typeof c) {
                                  if (c._zod) i(c);
                                  else if (Array.isArray(c)) for (let a of c) i(a);
                                }
                              }
                          }
                          return (c.delete(b), (e = b), 1 !== (f = h) && a2.set(e, 2 === f), f);
                        })(a, new Set(), !1);
                        if (0 === c)
                          return (
                            (a._zod.parse = b),
                            a._zod.run === h && (a._zod.run = b),
                            b(i, j)
                          );
                        2 === c || g ? (d = !0) : (g = !0);
                      }
                      let l = i.value;
                      if (!a0(l)) return b(i, j);
                      let m = j[a$];
                      if (
                        (m || ((m = { buckets: new WeakMap(), backEdges: void 0 }), (j[a$] = m)),
                        e === j)
                      )
                        k = f;
                      else {
                        var n;
                        let b;
                        ((b = (n = m).buckets.get(a)) || ((b = new WeakMap()), n.buckets.set(a, b)),
                          (k = b),
                          (e = j),
                          (f = k));
                      }
                      let o = k.get(l);
                      if (o)
                        return (
                          (i.value = o.value),
                          o.issues
                            ? o.issues.length && i.issues.push(...a1(o.issues))
                            : ((i.memo = !0),
                              m.backEdges ?? (m.backEdges = new WeakSet()),
                              m.backEdges.add(o.value)),
                          i
                        );
                      c = k;
                      let p = a3.length,
                        q = b(i, j);
                      c = void 0;
                      let r = a3.length > p ? a3.pop() : void 0;
                      return q instanceof Promise
                        ? q.then((a) => (r && (r.issues = a.issues.length ? a1(a.issues) : a_), a))
                        : (r && (r.issues = q.issues.length ? a1(q.issues) : a_), q);
                    };
                  ((a._zod.parse = h), a._zod.run === b && (a._zod.run = h));
                }));
            },
          },
          a5 = /^[cC][0-9a-z]{6,}$/,
          a6 = /^[0-9a-z]+$/,
          a7 = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
          a8 = /^[0-9a-vA-V]{20}$/,
          a9 = /^[A-Za-z0-9]{27}$/,
          ba = /^[a-zA-Z0-9_-]{21}$/;
        function bb(a) {
          return RegExp(`^[a-zA-Z0-9_-]{${a}}$`);
        }
        let bc =
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          bd = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          be = (a) =>
            a
              ? RegExp(
                  `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${a}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
                )
              : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          bf = be(4),
          bg = be(6),
          bh = be(7),
          bi =
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          bj = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
        function bk() {
          return RegExp(
            "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$",
            "u",
          );
        }
        let bl =
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          bm =
            /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
          bn = (a) => {
            let b = Y(a ?? ":");
            return RegExp(
              `^(?:[0-9A-F]{2}${b}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${b}){5}[0-9a-f]{2}$`,
            );
          },
          bo =
            /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
          bp =
            /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
          bq = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
          br = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
          bs = /^https?$/,
          bt = /^\+[1-9]\d{6,14}$/,
          bu = /^\d(?:[ -]?\d){11,18}$/,
          bv = /^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/,
          bw =
            "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
          bx = RegExp(`^${bw}$`);
        function by(a) {
          let b = "(?:[01]\\d|2[0-3]):[0-5]\\d";
          return "number" == typeof a.precision
            ? -1 === a.precision
              ? `${b}`
              : 0 === a.precision
                ? `${b}:[0-5]\\d`
                : `${b}:[0-5]\\d\\.\\d{${a.precision}}`
            : a.seconds
              ? `${b}:[0-5]\\d(?:\\.\\d+)?`
              : `${b}(?::[0-5]\\d(?:\\.\\d+)?)?`;
        }
        function bz(a) {
          return RegExp(`^${by(a)}$`);
        }
        function bA(a) {
          let b = ["Z"];
          a.offset && b.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
          let c = `${by({ precision: a.precision, seconds: !0 })}(?:${b.join("|")})`,
            d = a.local ? `${c}|${by({ precision: a.precision })}` : c;
          return RegExp(`^${bw}T(?:${d})$`);
        }
        let bB = /^[\s\S]{0,}$/,
          bC = (a) => {
            let b = a ? `[\\s\\S]{${a?.minimum ?? 0},${a?.maximum ?? ""}}` : "[\\s\\S]*";
            return RegExp(`^${b}$`);
          },
          bD = /^-?\d+n?$/,
          bE = /^-?\d+$/,
          bF = /^-?\d+(?:\.\d+)?$/,
          bG = /^(?:true|false)$/i,
          bH = /^null$/i,
          bI = /^undefined$/i,
          bJ = /^[^A-Z]*$/,
          bK = /^[^a-z]*$/;
        function bL(a, b) {
          return RegExp(`^[A-Za-z0-9+/]{${a}}${b}$`);
        }
        function bM(a) {
          return RegExp(`^[A-Za-z0-9_-]{${a}}$`);
        }
        let bN = bL(22, "=="),
          bO = bM(22),
          bP = bL(27, "="),
          bQ = bM(27),
          bR = bL(43, "="),
          bS = bM(43),
          bT = bL(64, ""),
          bU = bM(64),
          bV = bL(86, "=="),
          bW = bM(86);
        a.s(
          [
            "anyString",
            0,
            bB,
            "base64",
            0,
            bq,
            "base64url",
            0,
            br,
            "bigint",
            0,
            bD,
            "boolean",
            0,
            bG,
            "browserEmail",
            0,
            /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
            "cidrv4",
            0,
            bo,
            "cidrv6",
            0,
            bp,
            "creditCard",
            0,
            bu,
            "cuid",
            0,
            a5,
            "cuid2",
            0,
            a6,
            "currencyCode",
            0,
            /^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/,
            "date",
            0,
            bx,
            "datetime",
            0,
            bA,
            "domain",
            0,
            /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/,
            "duration",
            0,
            bc,
            "e164",
            0,
            bt,
            "email",
            0,
            bi,
            "emoji",
            0,
            bk,
            "extendedDuration",
            0,
            /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
            "guid",
            0,
            bd,
            "hex",
            0,
            /^[0-9a-fA-F]*$/,
            "hostname",
            0,
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            "html5Email",
            0,
            /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
            "httpProtocol",
            0,
            bs,
            "iban",
            0,
            bv,
            "idnEmail",
            0,
            bj,
            "integer",
            0,
            bE,
            "ipv4",
            0,
            bl,
            "ipv6",
            0,
            bm,
            "ksuid",
            0,
            a9,
            "lowercase",
            0,
            bJ,
            "mac",
            0,
            bn,
            "md5_base64",
            0,
            bN,
            "md5_base64url",
            0,
            bO,
            "md5_hex",
            0,
            /^[0-9a-fA-F]{32}$/,
            "nanoid",
            0,
            ba,
            "nanoidOfLength",
            0,
            bb,
            "null",
            0,
            bH,
            "number",
            0,
            bF,
            "rfc5322Email",
            0,
            /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            "sha1_base64",
            0,
            bP,
            "sha1_base64url",
            0,
            bQ,
            "sha1_hex",
            0,
            /^[0-9a-fA-F]{40}$/,
            "sha256_base64",
            0,
            bR,
            "sha256_base64url",
            0,
            bS,
            "sha256_hex",
            0,
            /^[0-9a-fA-F]{64}$/,
            "sha384_base64",
            0,
            bT,
            "sha384_base64url",
            0,
            bU,
            "sha384_hex",
            0,
            /^[0-9a-fA-F]{96}$/,
            "sha512_base64",
            0,
            bV,
            "sha512_base64url",
            0,
            bW,
            "sha512_hex",
            0,
            /^[0-9a-fA-F]{128}$/,
            "string",
            0,
            bC,
            "time",
            0,
            bz,
            "ulid",
            0,
            a7,
            "undefined",
            0,
            bI,
            "unicodeEmail",
            0,
            bj,
            "uppercase",
            0,
            bK,
            "uuid",
            0,
            be,
            "uuid4",
            0,
            bf,
            "uuid6",
            0,
            bg,
            "uuid7",
            0,
            bh,
            "xid",
            0,
            a8,
          ],
          21131,
        );
        let bX = aU("$ZodCheck", (a, b) => {
            var c;
            (a._zod ?? (a._zod = {}), (a._zod.def = b), (c = a._zod).onattach ?? (c.onattach = []));
          }),
          bY = (a) => {
            let b = a.value;
            return !w(b) && void 0 !== b.size;
          },
          bZ = (a) => {
            let b = a.value;
            return !w(b) && void 0 !== b.length;
          },
          b$ = { number: "number", bigint: "bigint", object: "date" },
          b_ = aU("$ZodCheckLessThan", (a, b) => {
            bX.init(a, b);
            let c = b$[typeof b.value];
            a._zod.check = (d) => {
              (b.inclusive ? d.value <= b.value : d.value < b.value) ||
                d.issues.push({
                  origin: b$[typeof d.value] ?? c,
                  code: "too_big",
                  maximum: "object" == typeof b.value ? b.value.getTime() : b.value,
                  input: d.value,
                  inclusive: b.inclusive,
                  inst: a,
                  continue: !b.abort,
                });
            };
          }),
          b0 = aU("$ZodCheckGreaterThan", (a, b) => {
            bX.init(a, b);
            let c = b$[typeof b.value];
            a._zod.check = (d) => {
              (b.inclusive ? d.value >= b.value : d.value > b.value) ||
                d.issues.push({
                  origin: b$[typeof d.value] ?? c,
                  code: "too_small",
                  minimum: "object" == typeof b.value ? b.value.getTime() : b.value,
                  input: d.value,
                  inclusive: b.inclusive,
                  inst: a,
                  continue: !b.abort,
                });
            };
          }),
          b1 = aU("$ZodCheckMultipleOf", (a, b) => {
            (bX.init(a, b),
              (a._zod.check = (c) => {
                if (typeof c.value != typeof b.value)
                  throw Error("Cannot mix number and bigint in multiple_of check.");
                ("bigint" == typeof c.value
                  ? b.value !== BigInt(0) && c.value % b.value === BigInt(0)
                  : 0 === y(c.value, b.value)) ||
                  c.issues.push({
                    origin: typeof c.value,
                    code: "not_multiple_of",
                    divisor: b.value,
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          }),
          b2 = aU("$ZodCheckNumberFormat", (a, b) => {
            (bX.init(a, b), (b.format = b.format || "float64"));
            let c = b.format?.includes("int"),
              d = c ? "int" : "number",
              [e, f] = ac[b.format];
            a._zod.check = (g) => {
              let h = g.value;
              if (c) {
                if (!Number.isInteger(h))
                  return void g.issues.push({
                    expected: d,
                    format: b.format,
                    code: "invalid_type",
                    continue: !1,
                    input: h,
                    inst: a,
                  });
                if (!Number.isSafeInteger(h))
                  return void (h > 0
                    ? g.issues.push({
                        input: h,
                        code: "too_big",
                        maximum: Number.MAX_SAFE_INTEGER,
                        note: "Integers must be within the safe integer range.",
                        inst: a,
                        origin: d,
                        inclusive: !0,
                        continue: !b.abort,
                      })
                    : g.issues.push({
                        input: h,
                        code: "too_small",
                        minimum: Number.MIN_SAFE_INTEGER,
                        note: "Integers must be within the safe integer range.",
                        inst: a,
                        origin: d,
                        inclusive: !0,
                        continue: !b.abort,
                      }));
              }
              (h < e &&
                g.issues.push({
                  origin: "number",
                  input: h,
                  code: "too_small",
                  minimum: e,
                  inclusive: !0,
                  inst: a,
                  continue: !b.abort,
                }),
                h > f &&
                  g.issues.push({
                    origin: "number",
                    input: h,
                    code: "too_big",
                    maximum: f,
                    inclusive: !0,
                    inst: a,
                    continue: !b.abort,
                  }));
            };
          }),
          b3 = aU("$ZodCheckBigIntFormat", (a, b) => {
            bX.init(a, b);
            let [c, d] = ad[b.format];
            a._zod.check = (e) => {
              let f = e.value;
              (f < c &&
                e.issues.push({
                  origin: "bigint",
                  input: f,
                  code: "too_small",
                  minimum: c,
                  inclusive: !0,
                  inst: a,
                  continue: !b.abort,
                }),
                f > d &&
                  e.issues.push({
                    origin: "bigint",
                    input: f,
                    code: "too_big",
                    maximum: d,
                    inclusive: !0,
                    inst: a,
                    continue: !b.abort,
                  }));
            };
          }),
          b4 = aU("$ZodCheckMaxSize", (a, b) => {
            var c;
            (bX.init(a, b),
              (c = a._zod.def).when ?? (c.when = bY),
              (a._zod.check = (c) => {
                let d = c.value;
                d.size <= b.maximum ||
                  c.issues.push({
                    origin: au(d),
                    code: "too_big",
                    maximum: b.maximum,
                    inclusive: !0,
                    input: d,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          }),
          b5 = aU("$ZodCheckMinSize", (a, b) => {
            var c;
            (bX.init(a, b),
              (c = a._zod.def).when ?? (c.when = bY),
              (a._zod.check = (c) => {
                let d = c.value;
                d.size >= b.minimum ||
                  c.issues.push({
                    origin: au(d),
                    code: "too_small",
                    minimum: b.minimum,
                    inclusive: !0,
                    input: d,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          }),
          b6 = aU("$ZodCheckSizeEquals", (a, b) => {
            var c;
            (bX.init(a, b),
              (c = a._zod.def).when ?? (c.when = bY),
              (a._zod.check = (c) => {
                let d = c.value,
                  e = d.size;
                if (e === b.size) return;
                let f = e > b.size;
                c.issues.push({
                  origin: au(d),
                  ...(f
                    ? { code: "too_big", maximum: b.size }
                    : { code: "too_small", minimum: b.size }),
                  inclusive: !0,
                  exact: !0,
                  input: c.value,
                  inst: a,
                  continue: !b.abort,
                });
              }));
          }),
          b7 = aU("$ZodCheckMaxLength", (a, b) => {
            var c;
            (bX.init(a, b),
              (c = a._zod.def).when ?? (c.when = bZ),
              (a._zod.check = (c) => {
                let d = c.value,
                  e = d.length;
                if (("string" == typeof d && e > b.maximum ? aw(d) : e) <= b.maximum) return;
                let f = ax(d);
                c.issues.push({
                  origin: f,
                  code: "too_big",
                  maximum: b.maximum,
                  inclusive: !0,
                  input: d,
                  inst: a,
                  continue: !b.abort,
                });
              }));
          }),
          b8 = aU("$ZodCheckMinLength", (a, b) => {
            var c;
            (bX.init(a, b),
              (c = a._zod.def).when ?? (c.when = bZ),
              (a._zod.check = (c) => {
                let d = c.value,
                  e = d.length;
                if (
                  ("string" == typeof d && e >= b.minimum && e < 2 * b.minimum ? aw(d) : e) >=
                  b.minimum
                )
                  return;
                let f = ax(d);
                c.issues.push({
                  origin: f,
                  code: "too_small",
                  minimum: b.minimum,
                  inclusive: !0,
                  input: d,
                  inst: a,
                  continue: !b.abort,
                });
              }));
          }),
          b9 = aU("$ZodCheckLengthEquals", (a, b) => {
            var c;
            (bX.init(a, b),
              (c = a._zod.def).when ?? (c.when = bZ),
              (a._zod.check = (c) => {
                let d = c.value,
                  e = d.length,
                  f = "string" == typeof d && e >= b.length && e <= 2 * b.length ? aw(d) : e;
                if (f === b.length) return;
                let g = ax(d),
                  h = f > b.length;
                c.issues.push({
                  origin: g,
                  ...(h
                    ? { code: "too_big", maximum: b.length }
                    : { code: "too_small", minimum: b.length }),
                  inclusive: !0,
                  exact: !0,
                  input: c.value,
                  inst: a,
                  continue: !b.abort,
                });
              }));
          }),
          ca = aU("$ZodCheckStringFormat", (a, b) => {
            var c, d;
            (bX.init(a, b),
              b.pattern
                ? ((c = a._zod).check ??
                  (c.check = (c) => {
                    ((b.pattern.lastIndex = 0),
                      b.pattern.test(c.value) ||
                        c.issues.push({
                          origin: "string",
                          code: "invalid_format",
                          format: b.format,
                          input: c.value,
                          ...(b.pattern ? { pattern: b.pattern.toString() } : {}),
                          inst: a,
                          continue: !b.abort,
                        }));
                  }))
                : ((d = a._zod).check ?? (d.check = () => {})));
          }),
          cb = aU("$ZodCheckRegex", (a, b) => {
            (ca.init(a, b),
              (a._zod.check = (c) => {
                ((b.pattern.lastIndex = 0),
                  b.pattern.test(c.value) ||
                    c.issues.push({
                      origin: "string",
                      code: "invalid_format",
                      format: "regex",
                      input: c.value,
                      pattern: b.pattern.toString(),
                      inst: a,
                      continue: !b.abort,
                    }));
              }));
          }),
          cc = aU("$ZodCheckLowerCase", (a, b) => {
            (b.pattern ?? (b.pattern = bJ), ca.init(a, b));
          }),
          cd = aU("$ZodCheckUpperCase", (a, b) => {
            (b.pattern ?? (b.pattern = bK), ca.init(a, b));
          }),
          ce = aU("$ZodCheckIncludes", (a, b) => {
            bX.init(a, b);
            let c = Y(b.includes),
              d = new RegExp("number" == typeof b.position ? `^.{${b.position},}${c}` : c);
            ((b.pattern = d),
              (a._zod.check = (c) => {
                c.value.includes(b.includes, b.position) ||
                  c.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: "includes",
                    includes: b.includes,
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          }),
          cf = aU("$ZodCheckStartsWith", (a, b) => {
            bX.init(a, b);
            let c = RegExp(`^${Y(b.prefix)}.*`);
            (b.pattern ?? (b.pattern = c),
              (a._zod.check = (c) => {
                c.value.startsWith(b.prefix) ||
                  c.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: "starts_with",
                    prefix: b.prefix,
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          }),
          cg = aU("$ZodCheckEndsWith", (a, b) => {
            bX.init(a, b);
            let c = RegExp(`.*${Y(b.suffix)}$`);
            (b.pattern ?? (b.pattern = c),
              (a._zod.check = (c) => {
                c.value.endsWith(b.suffix) ||
                  c.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: "ends_with",
                    suffix: b.suffix,
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          });
        function ch(a, b, c) {
          a.issues.length && b.issues.push(...ap(c, a.issues));
        }
        ((a, b) => {
          let c;
          (bX.init(a, b),
            aK(a, Symbol.iterator, function* () {
              yield a;
            }),
            (a._zod.check = (d) => {
              let e;
              if (null == d.value)
                return void d.issues.push({
                  expected: "object",
                  code: "invalid_type",
                  input: d.value,
                  inst: a,
                });
              c ?? (c = Reflect.ownKeys(b.shape).map((a) => [a, b.shape[a]]));
              let f = d.value;
              for (let [a, b] of c) {
                let c = b._zod.run({ value: f[a], issues: [] }, {});
                c instanceof Promise
                  ? (e ?? (e = []), e.push(c.then((b) => ch(b, d, a))))
                  : ch(c, d, a);
              }
              if (e) return Promise.all(e).then(() => void 0);
            }));
        },
          (a, b) => {
            bX.init(a, b);
            let c = new Set(b.mime);
            a._zod.check = (d) => {
              c.has(d.value.type) ||
                d.issues.push({
                  code: "invalid_value",
                  values: b.mime,
                  input: d.value.type,
                  inst: a,
                  continue: !b.abort,
                });
            };
          });
        let ci = aU("$ZodCheckOverwrite", (a, b) => {
          (bX.init(a, b),
            (a._zod.check = (a) => {
              a.value = b.tx(a.value);
            }));
        });
        class cj {
          constructor(a = [], b = {}) {
            ((this.content = []), (this.indent = 0), (this.args = a), (this.closed = b));
          }
          indented(a) {
            this.indent += 1;
            try {
              a(this);
            } finally {
              this.indent -= 1;
            }
          }
          write(a) {
            if ("function" == typeof a) {
              (a(this, { execution: "sync" }), a(this, { execution: "async" }));
              return;
            }
            let b = a.split("\n").filter((a) => a),
              c = Math.min(...b.map((a) => a.length - a.trimStart().length));
            for (let a of b.map((a) => a.slice(c)).map((a) => " ".repeat(2 * this.indent) + a))
              this.content.push(a);
          }
          compile() {
            let a = Function,
              b = this?.content ?? [""];
            return new a(
              ...Object.keys(this.closed),
              `return function (${this.args.join(", ")}) {
${b.join("\n")}
};`,
            )(...Object.values(this.closed));
          }
        }
        let ck = {
            get: function () {
              let a = this._zod;
              return (a.message ?? (a.message = JSON.stringify(a.def, t, 2)), a.message);
            },
            set: function (a) {
              this._zod.message = a;
            },
            enumerable: !0,
            configurable: !0,
          },
          cl = { value: void 0, enumerable: !1 },
          cm = new WeakSet([Object.prototype, Error.prototype]),
          cn = (a, b) => {
            ((a.name = "$ZodError"),
              (cl.value = b),
              Object.defineProperty(a, "issues", cl),
              (cl.value = void 0),
              Object.defineProperty(a, "message", ck));
            let c = Object.getPrototypeOf(a);
            cm.has(c) ||
              (cm.add(c),
              Object.defineProperty(c, "toString", {
                configurable: !0,
                enumerable: !1,
                get() {
                  let a = () => this.message;
                  return (
                    Object.defineProperty(this, "toString", {
                      value: a,
                      configurable: !0,
                      writable: !0,
                    }),
                    a
                  );
                },
                set(a) {
                  Object.defineProperty(this, "toString", {
                    value: a,
                    configurable: !0,
                    writable: !0,
                  });
                },
              }));
          },
          co = aU("$ZodError", cn),
          cp = aU("$ZodError", cn, void 0, { Parent: Error });
        function cq(a, b) {
          return { callee: b?.callee ?? a, Err: b?.Err };
        }
        let cr = (a) => {
            let b = (c, d, e, f) => {
              let g = e ? { ...e, async: !1 } : { async: !1 },
                h = c._zod.run({ value: d, issues: [] }, g);
              if (h instanceof Promise) throw new aV();
              if (h.issues.length) {
                let c = new (f?.Err ?? a)(h.issues.map((a) => at(a, g, aY())));
                throw (P(c, f?.callee ?? b), c);
              }
              return h.value;
            };
            return b;
          },
          cs = cr(cp),
          ct = (a) => {
            let b = async (c, d, e, f) => {
              let g = e ? { ...e, async: !0 } : { async: !0 },
                h = c._zod.run({ value: d, issues: [] }, g);
              if ((h instanceof Promise && (h = await h), h.issues.length)) {
                let c = new (f?.Err ?? a)(h.issues.map((a) => at(a, g, aY())));
                throw (P(c, f?.callee ?? b), c);
              }
              return h.value;
            };
            return b;
          },
          cu = ct(cp),
          cv = (a) => (b, c, d) => {
            let e = d ? { ...d, async: !1 } : { async: !1 },
              f = b._zod.run({ value: c, issues: [] }, e);
            if (f instanceof Promise) throw new aV();
            return f.issues.length ? cw(a, f.issues, e) : { success: !0, data: f.value };
          };
        function cw(a, b, c) {
          let d;
          return {
            success: !1,
            get error() {
              return (
                d || ((d = new a(b.map((a) => at(a, c, aY())))), (b = void 0), (c = void 0)),
                d
              );
            },
            set error(a) {
              ((d = a), (b = void 0), (c = void 0));
            },
          };
        }
        let cx = (a) => async (b, c, d) => {
            let e = d ? { ...d, async: !0 } : { async: !0 },
              f = b._zod.run({ value: c, issues: [] }, e);
            return (
              f instanceof Promise && (f = await f),
              f.issues.length ? cw(a, f.issues, e) : { success: !0, data: f.value }
            );
          },
          cy = Symbol.for("zod.compile.invalid"),
          cz = Symbol.for("zod.compile.fallback"),
          cA = { major: 4, minor: 6, patch: 7 },
          cB = aU(
            "$ZodType",
            (a, b) => {
              var c;
              (a ?? (a = {}),
                (a._zod.def = b),
                (a._zod.bag = a._zod.bag || {}),
                (a._zod.version = cA));
              let d = a._zod.def.checks,
                e = a._zod.traits.has("$ZodCheck") ? [a, ...(d ?? [])] : d?.length ? [...d] : [];
              for (let b of e) for (let c of b._zod.onattach) c(a);
              if (0 === e.length)
                ((c = a._zod).deferred ?? (c.deferred = []),
                  a._zod.deferred?.push(() => {
                    a._zod.run = a._zod.parse;
                  }));
              else {
                let b = (b, c, d) => {
                    let e;
                    if (b.memo) return b;
                    let f = an(b);
                    for (let g of c) {
                      if (g._zod.def.when) {
                        if (ao(b) || !g._zod.def.when(b)) continue;
                      } else if (f) continue;
                      let c = b.issues.length,
                        h = g._zod.check(b);
                      if (h instanceof Promise && d?.async === !1) throw new aV();
                      if (e || h instanceof Promise)
                        e = (e ?? Promise.resolve()).then(async () => {
                          (await h,
                            b.issues.length !== c && (as(b.issues, c, a), f || (f = an(b, c))));
                        });
                      else {
                        if (b.issues.length === c) continue;
                        (as(b.issues, c, a), f || (f = an(b, c)));
                      }
                    }
                    return e ? e.then(() => b) : b;
                  },
                  c = (c, d, f) => {
                    if (an(c)) return ((c.aborted = !0), c);
                    let g = b(d, e, f);
                    if (g instanceof Promise) {
                      if (!1 === f.async) throw new aV();
                      return g.then((b) => a._zod.parse(b, f));
                    }
                    return a._zod.parse(g, f);
                  };
                a._zod.run = (d, f) => {
                  if (f.skipChecks) return a._zod.parse(d, f);
                  if ("backward" === f.direction) {
                    let b = a._zod.parse({ value: d.value, issues: [] }, { ...f, skipChecks: !0 });
                    return b instanceof Promise ? b.then((a) => c(a, d, f)) : c(b, d, f);
                  }
                  let g = a._zod.parse(d, f);
                  if (g instanceof Promise) {
                    if (!1 === f.async) throw new aV();
                    return g.then((a) => b(a, e, f));
                  }
                  return b(g, e, f);
                };
              }
            },
            {
              get "~standard"() {
                return aK(this, "~standard", cD(this));
              },
              set "~standard"(a) {
                aJ(this, "~standard", a);
              },
            },
          ),
          cC = (a, b) =>
            a.issues.length ? { issues: a.issues.map((a) => at(a, b, aY())) } : { value: a.value };
        function cD(a) {
          return {
            validate: (b) => {
              let c = { async: !1 };
              try {
                let d = a._zod.run({ value: b, issues: [] }, c);
                if (!(d instanceof Promise)) return cC(d, c);
              } catch (a) {}
              return (async function (a, b) {
                let c = { async: !0 };
                return cC(await a._zod.run({ value: b, issues: [] }, c), c);
              })(a, b);
            },
            vendor: "zod",
            version: 1,
          };
        }
        let cE = aU("$ZodString", (a, b) => {
            (cB.init(a, b),
              (a._zod.pattern = b.pattern ?? bB),
              (a._zod.parse = (c, d) => {
                if (b.coerce)
                  try {
                    c.value = String(c.value);
                  } catch (a) {}
                return (
                  "string" == typeof c.value ||
                    c.issues.push({
                      expected: "string",
                      code: "invalid_type",
                      input: c.value,
                      inst: a,
                    }),
                  c
                );
              }));
          }),
          cF = aU("$ZodStringFormat", (a, b) => {
            (ca.init(a, b), cE.init(a, b));
          }),
          cG = aU("$ZodGUID", (a, b) => {
            (b.pattern ?? (b.pattern = bd), cF.init(a, b));
          }),
          cH = aU("$ZodUUID", (a, b) => {
            if (b.version) {
              let a = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[b.version];
              if (void 0 === a) throw Error(`Invalid UUID version: "${b.version}"`);
              b.pattern ?? (b.pattern = be(a));
            } else b.pattern ?? (b.pattern = be());
            cF.init(a, b);
          }),
          cI = aU("$ZodEmail", (a, b) => {
            (b.pattern ?? (b.pattern = bi), cF.init(a, b));
          });
        function cJ(a) {
          try {
            if ("u" > typeof URL && "function" == typeof URL.canParse) return URL.canParse(a);
            return (new URL(a), !0);
          } catch {
            return !1;
          }
        }
        let cK = /[\t\n\r]/g;
        function cL(a) {
          return a.replace(cK, "");
        }
        let cM = aU("$ZodURL", (a, b) => {
            (cF.init(a, b),
              (a._zod.check = (c) => {
                try {
                  var d, e;
                  let f = c.value.trim(),
                    g =
                      "normalize" in b || "hostname" in b || "protocol" in b
                        ? (function (a, b) {
                            if (
                              !b.normalize &&
                              b.protocol?.source === bs.source &&
                              !/^https?:\/\//i.test(a)
                            )
                              return 1;
                            try {
                              if ("u" > typeof URL) {
                                let b = URL;
                                if ("function" == typeof b.parse) return b.parse(a) ?? 2;
                              }
                              return new URL(a);
                            } catch {
                              return 2;
                            }
                          })(f, b)
                        : cJ(f) || 2;
                  if (1 === g)
                    return void c.issues.push({
                      code: "invalid_format",
                      format: "url",
                      note: "Invalid URL format",
                      input: c.value,
                      inst: a,
                      continue: !b.abort,
                    });
                  if (2 === g)
                    return void c.issues.push({
                      code: "invalid_format",
                      format: "url",
                      input: c.value,
                      inst: a,
                      continue: !b.abort,
                    });
                  if (!0 === g) {
                    c.value = cL(f);
                    return;
                  }
                  (b.hostname &&
                    (((d = b.hostname).lastIndex = 0), !d.test(g.hostname)) &&
                    c.issues.push({
                      code: "invalid_format",
                      format: "url",
                      note: "Invalid hostname",
                      pattern: b.hostname.source,
                      input: c.value,
                      inst: a,
                      continue: !b.abort,
                    }),
                    b.protocol &&
                      (((e = b.protocol).lastIndex = 0),
                      !e.test(g.protocol.endsWith(":") ? g.protocol.slice(0, -1) : g.protocol)) &&
                      c.issues.push({
                        code: "invalid_format",
                        format: "url",
                        note: "Invalid protocol",
                        pattern: b.protocol.source,
                        input: c.value,
                        inst: a,
                        continue: !b.abort,
                      }),
                    (c.value = b.normalize ? g.href : cL(f)));
                  return;
                } catch (d) {
                  c.issues.push({
                    code: "invalid_format",
                    format: "url",
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
                }
              }));
          }),
          cN = aU("$ZodEmoji", (a, b) => {
            (b.pattern ?? (b.pattern = bk()), cF.init(a, b));
          }),
          cO = aU("$ZodNanoID", (a, b) => {
            if (void 0 !== b.length && (!Number.isInteger(b.length) || b.length < 1))
              throw Error(`Invalid nanoid length: ${b.length}`);
            (b.pattern ?? (b.pattern = void 0 === b.length ? ba : bb(b.length)), cF.init(a, b));
          }),
          cP = aU("$ZodCUID", (a, b) => {
            (b.pattern ?? (b.pattern = a5), cF.init(a, b));
          }),
          cQ = aU("$ZodCUID2", (a, b) => {
            (b.pattern ?? (b.pattern = a6), cF.init(a, b));
          }),
          cR = aU("$ZodULID", (a, b) => {
            (b.pattern ?? (b.pattern = a7), cF.init(a, b));
          }),
          cS = aU("$ZodXID", (a, b) => {
            (b.pattern ?? (b.pattern = a8), cF.init(a, b));
          }),
          cT = aU("$ZodKSUID", (a, b) => {
            (b.pattern ?? (b.pattern = a9), cF.init(a, b));
          }),
          cU = aU("$ZodISODateTime", (a, b) => {
            (b.pattern ?? (b.pattern = bA(b)), cF.init(a, b));
          }),
          cV = aU("$ZodISODate", (a, b) => {
            (b.pattern ?? (b.pattern = bx), cF.init(a, b));
          }),
          cW = aU("$ZodISOTime", (a, b) => {
            (b.pattern ?? (b.pattern = bz(b)), cF.init(a, b));
          }),
          cX = aU("$ZodISODuration", (a, b) => {
            (b.pattern ?? (b.pattern = bc), cF.init(a, b));
          }),
          cY = aU("$ZodIPv4", (a, b) => {
            (b.pattern ?? (b.pattern = bl), cF.init(a, b));
          }),
          cZ = /^[0-9a-fA-F:.]+$/;
        function c$(a) {
          return !!cZ.test(a) && cJ(`http://[${a}]`);
        }
        let c_ = aU("$ZodIPv6", (a, b) => {
            (b.pattern ?? (b.pattern = bm),
              cF.init(a, b),
              (a._zod.check = (c) => {
                c$(c.value) ||
                  c.issues.push({
                    code: "invalid_format",
                    format: "ipv6",
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          }),
          c0 =
            ((a, b) => {
              (b.pattern ?? (b.pattern = bn(b.delimiter)), cF.init(a, b));
            },
            aU("$ZodCIDRv4", (a, b) => {
              (b.pattern ?? (b.pattern = bo), cF.init(a, b));
            })),
          c1 = aU("$ZodCIDRv6", (a, b) => {
            (b.pattern ?? (b.pattern = bp),
              cF.init(a, b),
              (a._zod.check = (c) => {
                !(function (a) {
                  let b = a.split("/");
                  if (2 !== b.length) return !1;
                  let [c, d] = b;
                  if (!d) return !1;
                  let e = Number(d);
                  return `${e}` === d && !(e < 0) && !(e > 128) && c$(c);
                })(c.value) &&
                  c.issues.push({
                    code: "invalid_format",
                    format: "cidrv6",
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          });
        function c2(a) {
          if ("" === a) return !0;
          if (/\s/.test(a) || a.length % 4 != 0) return !1;
          try {
            return (atob(a), !0);
          } catch {
            return !1;
          }
        }
        let c3 = /^[0-9a-zA-Z+/]*={0,2}$/,
          c4 = aU("$ZodBase64", (a, b) => {
            (b.pattern ?? (b.pattern = c3),
              cF.init(a, b),
              (a._zod.check = (c) => {
                c2(c.value) ||
                  c.issues.push({
                    code: "invalid_format",
                    format: "base64",
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          }),
          c5 = /^[A-Za-z0-9_-]*$/,
          c6 = aU("$ZodBase64URL", (a, b) => {
            (b.pattern ?? (b.pattern = c5),
              cF.init(a, b),
              (a._zod.check = (c) => {
                !(function (a) {
                  if (!c5.test(a)) return !1;
                  let b = a.replace(/[-_]/g, (a) => ("-" === a ? "+" : "/"));
                  return c2(b.padEnd(4 * Math.ceil(b.length / 4), "="));
                })(c.value) &&
                  c.issues.push({
                    code: "invalid_format",
                    format: "base64url",
                    input: c.value,
                    inst: a,
                    continue: !b.abort,
                  });
              }));
          }),
          c7 = aU("$ZodE164", (a, b) => {
            (b.pattern ?? (b.pattern = bt), cF.init(a, b));
          }),
          c8 = /[- ]/g,
          c9 =
            ((a, b) => {
              (b.pattern ?? (b.pattern = bu),
                cF.init(a, b),
                (a._zod.check = (c) => {
                  var d;
                  ((d = c.value),
                    (bu.test(d) &&
                      (function (a) {
                        let b = a.length,
                          c = 1,
                          d = 0;
                        for (; b;) {
                          let e = a.charCodeAt(--b) - 48;
                          ((c ^= 1), (d += c ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][e] : e));
                        }
                        return d % 10 == 0;
                      })(d.replace(c8, ""))) ||
                      c.issues.push({
                        code: "invalid_format",
                        format: "credit_card",
                        input: c.value,
                        inst: a,
                        continue: !b.abort,
                      }));
                }));
            },
            aU("$ZodJWT", (a, b) => {
              (cF.init(a, b),
                (a._zod.check = (c) => {
                  !(function (a, b = null) {
                    try {
                      let c = a.split(".");
                      if (3 !== c.length) return !1;
                      let [d] = c;
                      if (!d) return !1;
                      let e = JSON.parse(atob(d));
                      if (
                        ("typ" in e && e?.typ !== "JWT") ||
                        !e.alg ||
                        (b && (!("alg" in e) || e.alg !== b))
                      )
                        return !1;
                      return !0;
                    } catch {
                      return !1;
                    }
                  })(c.value, b.alg) &&
                    c.issues.push({
                      code: "invalid_format",
                      format: "jwt",
                      input: c.value,
                      inst: a,
                      continue: !b.abort,
                    });
                }));
            })),
          da =
            ((a, b) => {
              (cF.init(a, b),
                (a._zod.check = (c) => {
                  b.fn(c.value) ||
                    c.issues.push({
                      code: "invalid_format",
                      format: b.format,
                      input: c.value,
                      inst: a,
                      continue: !b.abort,
                    });
                }));
            },
            aU("$ZodNumber", (a, b) => {
              (cB.init(a, b),
                (a._zod.pattern = bF),
                (a._zod.parse = (c, d) => {
                  if (b.coerce)
                    try {
                      c.value = Number(c.value);
                    } catch (a) {}
                  let e = c.value;
                  if ("number" == typeof e && !Number.isNaN(e) && Number.isFinite(e)) return c;
                  let f =
                    "number" == typeof e
                      ? Number.isNaN(e)
                        ? "NaN"
                        : Number.isFinite(e)
                          ? void 0
                          : String(e)
                      : void 0;
                  return (
                    c.issues.push({
                      expected: "number",
                      code: "invalid_type",
                      input: e,
                      inst: a,
                      ...(f ? { received: f } : {}),
                    }),
                    c
                  );
                }));
            })),
          db = aU("$ZodNumberFormat", (a, b) => {
            (b2.init(a, b), da.init(a, b));
          }),
          dc =
            ((a, b) => {
              (cB.init(a, b),
                (a._zod.pattern = bG),
                (a._zod.parse = (c, d) => {
                  if (b.coerce)
                    try {
                      c.value = !!c.value;
                    } catch (a) {}
                  let e = c.value;
                  return (
                    "boolean" == typeof e ||
                      c.issues.push({
                        expected: "boolean",
                        code: "invalid_type",
                        input: e,
                        inst: a,
                      }),
                    c
                  );
                }));
            },
            aU("$ZodBigInt", (a, b) => {
              (cB.init(a, b),
                (a._zod.pattern = bD),
                (a._zod.parse = (c, d) => {
                  if (b.coerce)
                    try {
                      c.value = BigInt(c.value);
                    } catch (a) {}
                  return (
                    "bigint" == typeof c.value ||
                      c.issues.push({
                        expected: "bigint",
                        code: "invalid_type",
                        input: c.value,
                        inst: a,
                      }),
                    c
                  );
                }));
            })),
          dd =
            ((a, b) => {
              (b3.init(a, b), dc.init(a, b));
            },
            aU("$ZodUnknown", (a, b) => {
              (cB.init(a, b), (a._zod.parse = (a) => a));
            })),
          de = aU("$ZodNever", (a, b) => {
            (cB.init(a, b),
              (a._zod.parse = (b, c) => (
                b.issues.push({ expected: "never", code: "invalid_type", input: b.value, inst: a }),
                b
              )));
          });
        function df(a, b) {
          let c = ar(a._zod.def.checks);
          if (!c.length) return;
          let d = Math.min(...c.map((a) => a[0])),
            e = a._zod.parse;
          a._zod.parse = (c, f) => {
            let g = b(c.value);
            if (g > d && !f?.skipChecks && f?.direction !== "backward") {
              for (let [b, d] of ar(a._zod.def.checks))
                if (g > b && d._zod.def.when(c)) {
                  let b = c.issues.length;
                  return (d._zod.check(c), (c.issues[b].continue = !1), as(c.issues, b, a), c);
                }
            }
            return e(c, f);
          };
        }
        ((a, b) => {
          (cB.init(a, b),
            (a._zod.parse = (b, c) => {
              let d = b.value;
              return (
                void 0 === d ||
                  b.issues.push({ expected: "void", code: "invalid_type", input: d, inst: a }),
                b
              );
            }));
        },
          (a, b) => {
            (cB.init(a, b),
              (a._zod.parse = (c, d) => {
                if (b.coerce)
                  try {
                    c.value = new Date(c.value);
                  } catch (a) {}
                let e = c.value,
                  f = e instanceof Date;
                return (
                  (f && !Number.isNaN(e.getTime())) ||
                    c.issues.push({
                      expected: "date",
                      code: "invalid_type",
                      input: e,
                      ...(f ? { received: "Invalid Date" } : {}),
                      inst: a,
                    }),
                  c
                );
              }));
          });
        let dg = (a) => (Array.isArray(a) ? a.length : -1),
          dh = (a) => (a instanceof Map ? a.size : -1),
          di = (a) => (a instanceof Set ? a.size : -1);
        function dj(a, b, c) {
          (a.issues.length && b.issues.push(...ap(c, a.issues)), (b.value[c] = a.value));
        }
        let dk = aU("$ZodArray", (a, b) => {
          cB.init(a, b);
          let c = aX.memoizer;
          (c?.attach(a),
            (a._zod.parse = (d, e) => {
              let f = d.value;
              if (!Array.isArray(f))
                return (
                  d.issues.push({ expected: "array", code: "invalid_type", input: f, inst: a }),
                  d
                );
              d.value = c ? c.alloc(a, d, Array(f.length), e) : Array(f.length);
              let g = [],
                h = e?.abortEarly;
              for (let a = 0; a < f.length; a++) {
                let c = f[a],
                  i = b.element._zod.run({ value: c, issues: [] }, e);
                if (i instanceof Promise) g.push(i.then((b) => dj(b, d, a)));
                else if ((dj(i, d, a), h && 0 !== i.issues.length && an(i))) break;
              }
              return g.length ? Promise.all(g).then(() => d) : d;
            }),
            df(a, dg));
        });
        function dl(a, b, c, d, e, f) {
          let g = c in d,
            h = "optional" === f;
          if (g || !h || "optional" !== e) {
            if (a.issues.length) {
              if (void 0 !== e && h && !g) return;
              b.issues.push(...ap(c, a.issues));
            }
            if (!g && void 0 === e) {
              a.issues.length ||
                b.issues.push({
                  code: "invalid_type",
                  expected: "nonoptional",
                  input: void 0,
                  path: [c],
                });
              return;
            }
            void 0 === a.value
              ? (g || ("defaulted" === e && !h)) && (b.value[c] = void 0)
              : (b.value[c] = a.value);
          }
        }
        let dm = [];
        function dn(a) {
          let b = Object.keys(a.shape),
            c = Object.getOwnPropertySymbols(a.shape),
            d = c.length ? c : dm,
            e = d.length ? [...b, ...d] : b;
          for (let b of e)
            if (!a.shape?.[b]?._zod?.traits?.has("$ZodType"))
              throw Error(`Invalid element at key "${String(b)}": expected a Zod schema`);
          let f = ab(a.shape);
          return {
            ...a,
            allKeys: e,
            symbolKeys: d,
            keySet: new Set(b),
            numKeys: b.length,
            optionalKeys: new Set(f),
          };
        }
        function dp(a, b, c, d, e, f, g) {
          let h = [],
            i = e.keySet,
            j = e.catchall._zod,
            k = j.def.type,
            l = j.optin,
            m = j.optout,
            n = 0;
          for (let e in b) {
            if (g && c.issues.length !== n) {
              if (an(c, n)) break;
              n = c.issues.length;
            }
            if (i.has(e)) continue;
            if ("__proto__" === e) {
              "never" === k && h.push(e);
              continue;
            }
            if ("never" === k) {
              h.push(e);
              continue;
            }
            let f = j.run({ value: b[e], issues: [] }, d);
            f instanceof Promise
              ? a.push(f.then((a) => dl(a, c, e, b, l, m)))
              : dl(f, c, e, b, l, m);
          }
          return (h.length &&
            c.issues.push({ code: "unrecognized_keys", keys: h, input: b, inst: f, continue: !0 }),
          a.length)
            ? Promise.all(a).then(() => c)
            : c;
        }
        let dq = aU("$ZodObject", (a, b) => {
            let c;
            cB.init(a, b);
            let d = Object.getOwnPropertyDescriptor(b, "shape"),
              e = d?.get ? d.get.raw : (b.shape ?? {});
            if (e) {
              let a = () => {
                let c = { ...e };
                return (Object.defineProperty(b, "shape", { value: c }), (a.raw = c), c);
              };
              ((a.raw = e), Object.defineProperty(b, "shape", { get: a }));
            }
            let f = v(() => dn(b));
            aO(a, "propValues", (a) => {
              let b = a.def.shape,
                c = {};
              for (let a in b) {
                let d = b[a]._zod;
                if (d.values) {
                  for (let b of (Object.prototype.hasOwnProperty.call(c, a) || C(c, a, new Set()),
                  d.values))
                    c[a].add(b);
                  void 0 !== d.optin && c[a].add(void 0);
                }
              }
              return c;
            });
            let g = b.catchall,
              h = aX.memoizer;
            (h?.attach(a),
              (a._zod.parse = (b, d) => {
                c ?? (c = f.value);
                let e = b.value;
                if (!Q(e))
                  return (
                    b.issues.push({ expected: "object", code: "invalid_type", input: e, inst: a }),
                    b
                  );
                b.value = h ? h.alloc(a, b, {}, d) : {};
                let i = [],
                  j = c.shape,
                  k = d?.abortEarly,
                  l = b.issues.length;
                for (let a of c.allKeys) {
                  if (k && b.issues.length !== l) {
                    if (an(b, l)) break;
                    l = b.issues.length;
                  }
                  if ("__proto__" === a) continue;
                  let c = j[a],
                    f = c._zod.optin,
                    g = c._zod.optout,
                    h = c._zod.run({ value: e[a], issues: [] }, d);
                  h instanceof Promise
                    ? i.push(h.then((c) => dl(c, b, a, e, f, g)))
                    : dl(h, b, a, e, f, g);
                }
                return g
                  ? dp(i, e, b, d, f.value, a, !0 === k)
                  : i.length
                    ? Promise.all(i).then(() => b)
                    : b;
              }));
          }),
          dr = aU("$ZodObjectJIT", (a, b) => {
            let c, d;
            dq.init(a, b);
            let e = a._zod.parse,
              f = v(() => dn(b)),
              g = aX.memoizer,
              h = !aX.jitless,
              i = h && R.value,
              j = b.catchall;
            a._zod.parse = (k, l) => {
              d ?? (d = f.value);
              let m = k.value;
              return Q(m)
                ? h && i && l?.async === !1 && !0 !== l.jitless
                  ? (c ||
                      (c = ((b) => {
                        let c = f.value,
                          d = c.symbolKeys,
                          e = new cj(["payload", "ctx"], { shape: b, inst: a, memo: g, syms: d }),
                          h = (a) =>
                            `shape[${a}]._zod.run({ value: input[${a}], issues: [] }, ctx)`,
                          i = (a, b) => `
          let ${a}_ab = false;
          for (let i = 0; i < ${a}.issues.length; i++) {
            const iss = ${a}.issues[i];
            iss.path = iss.path ? [${b}, ...iss.path] : [${b}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${a}_ab = true;
          }
          if (${a}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
                        e.write("const input = payload.value;");
                        let j = Object.create(null),
                          k = 0;
                        for (let a of c.allKeys) j[a] = `key_${k++}`;
                        for (let a of (e.write(
                          g
                            ? "const newResult = memo.alloc(inst, payload, {}, ctx);"
                            : "const newResult = {};",
                        ),
                        c.allKeys)) {
                          if ("__proto__" === a) continue;
                          let c = j[a],
                            f = "symbol" == typeof a ? `syms[${d.indexOf(a)}]` : N(a),
                            g = `${f} in input`,
                            k = b[a],
                            l = k?._zod?.optin,
                            m = void 0 !== l,
                            n = k?._zod?.optout === "optional";
                          if ((e.write(`const ${c} = ${h(f)};`), m && n)) {
                            let a =
                              "optional" === l
                                ? `${c}_present`
                                : `${c}.value !== undefined || ${c}_present`;
                            e.write(`
        const ${c}_present = ${g};
        if (!${c}.issues.length || ${c}_present) {
          if (${c}.issues.length) {${i(c, f)}
          }

          if (${a}) {
            newResult[${f}] = ${c}.value;
          }
        }

      `);
                          } else
                            m
                              ? (e.write(`
        if (${c}.issues.length) {${i(c, f)}
        }
      `),
                                "defaulted" === l
                                  ? e.write(`newResult[${f}] = ${c}.value;`)
                                  : e.write(`
        if (${c}.value !== undefined || ${g}) {
          newResult[${f}] = ${c}.value;
        }
      `))
                              : e.write(`
        const ${c}_present = ${g};
        if (${c}.issues.length) {${i(c, f)}
        }
        if (!${c}_present && !${c}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${f}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${c}_present) {
          newResult[${f}] = ${c}.value;
        }

      `);
                        }
                        return (
                          e.write("payload.value = newResult;"),
                          e.write("return payload;"),
                          e.compile()
                        );
                      })(b.shape)),
                    (k = c(k, l)),
                    j)
                    ? dp([], m, k, l, d, a, l?.abortEarly === !0)
                    : k
                  : e(k, l)
                : (k.issues.push({ expected: "object", code: "invalid_type", input: m, inst: a }),
                  k);
            };
          });
        function ds(a, b, c, d) {
          for (let c of a) if (0 === c.issues.length) return ((b.value = c.value), b);
          let e = a.filter((a) => !an(a));
          return 1 === e.length
            ? ((b.value = e[0].value), e[0])
            : (b.issues.push({
                code: "invalid_union",
                input: b.value,
                inst: c,
                errors: a.map((a) => a.issues.map((a) => at(a, d, aY()))),
              }),
              b);
        }
        let dt = aU("$ZodUnion", (a, b) => {
          (cB.init(a, b),
            aO(a, "optin", (a) =>
              a.def.options.some((a) => "defaulted" === a._zod.optin)
                ? "defaulted"
                : a.def.options.some((a) => void 0 !== a._zod.optin)
                  ? "optional"
                  : void 0,
            ),
            aO(a, "optout", (a) =>
              a.def.options.some((a) => "optional" === a._zod.optout) ? "optional" : void 0,
            ),
            aO(a, "values", (a) => {
              if (a.def.options.every((a) => a._zod.values))
                return new Set(a.def.options.flatMap((a) => Array.from(a._zod.values)));
            }),
            aO(a, "pattern", (a) => {
              if (a.def.options.every((a) => a._zod.pattern)) {
                let b = a.def.options.map((a) => a._zod.pattern);
                return RegExp(`^(${b.map((a) => x(a.source)).join("|")})$`);
              }
            }));
          let c = 1 === b.options.length ? b.options[0]._zod.run : null;
          a._zod.parse = (d, e) => {
            if (c) return c(d, e);
            let f = !1,
              g = [];
            for (let a of b.options) {
              let b = a._zod.run({ value: d.value, issues: [] }, e);
              if (b instanceof Promise) (g.push(b), (f = !0));
              else {
                if (0 === b.issues.length) return b;
                g.push(b);
              }
            }
            return f ? Promise.all(g).then((b) => ds(b, d, a, e)) : ds(g, d, a, e);
          };
        });
        function du(a, b, c, d) {
          let e = [];
          for (let b = 0; b < a.length; b++) 0 === a[b].issues.length && e.push(b);
          return (
            1 === e.length
              ? (b.value = a[e[0]].value)
              : 0 === e.length
                ? b.issues.push({
                    code: "invalid_union",
                    input: b.value,
                    inst: c,
                    errors: a.map((a) => a.issues.map((a) => at(a, d, aY()))),
                  })
                : b.issues.push({
                    code: "invalid_union",
                    input: b.value,
                    inst: c,
                    errors: [],
                    inclusive: !1,
                    matches: e,
                  }),
            b
          );
        }
        ((a, b) => {
          (dt.init(a, b), (b.inclusive = !1));
          let c = 1 === b.options.length ? b.options[0]._zod.run : null;
          a._zod.parse = (d, e) => {
            if (c) return c(d, e);
            let f = !1,
              g = [];
            for (let a of b.options) {
              let b = a._zod.run({ value: d.value, issues: [] }, e);
              b instanceof Promise ? (g.push(b), (f = !0)) : g.push(b);
            }
            return f ? Promise.all(g).then((b) => du(b, d, a, e)) : du(g, d, a, e);
          };
        },
          (a, b) => {
            ((b.inclusive = !1), dt.init(a, b));
            let c = a._zod.parse;
            (aO(a, "propValues", (a) => {
              let b = {},
                c = 0;
              for (let d of a.def.options) {
                let e = d._zod.propValues;
                if (!e || 0 === Object.keys(e).length)
                  throw Error(
                    `Invalid discriminated union option at index "${a.def.options.indexOf(d)}"`,
                  );
                for (let [d, f] of (e[a.def.discriminator]?.has(void 0) && c++, Object.entries(e)))
                  for (let a of (Object.prototype.hasOwnProperty.call(b, d) || C(b, d, new Set()),
                  f))
                    b[d].add(a);
              }
              return (!a.def.unionFallback && c > 1 && b[a.def.discriminator]?.delete(void 0), b);
            }),
              b.options.forEach((a, c) => {
                let d = D(a._zod.def);
                if (d && !Object.prototype.hasOwnProperty.call(d, b.discriminator))
                  throw Error(`Invalid discriminated union option at index "${c}"`);
              }));
            let d = v(() =>
              (function (a) {
                let b = new Map();
                for (let c of a.options) {
                  let d = c._zod.propValues?.[a.discriminator];
                  if (!d || 0 === d.size)
                    throw Error(
                      `Invalid discriminated union option at index "${a.options.indexOf(c)}"`,
                    );
                  for (let a of d)
                    if (b.has(a)) {
                      if (void 0 !== a) throw Error(`Duplicate discriminator value "${String(a)}"`);
                      b.set(a, null);
                    } else b.set(a, c);
                }
                return b;
              })(b),
            );
            a._zod.parse = (e, f) => {
              let g = e.value;
              if (!Q(g))
                return (
                  e.issues.push({ code: "invalid_type", expected: "object", input: g, inst: a }),
                  e
                );
              let h = g?.[b.discriminator],
                i = d.value.get(h);
              return i && (void 0 !== h || "backward" !== f.direction)
                ? i._zod.run(e, f)
                : b.unionFallback || "backward" === f.direction
                  ? c(e, f)
                  : (e.issues.push({
                      code: "invalid_union",
                      errors: [],
                      note: "No matching discriminator",
                      discriminator: b.discriminator,
                      options: Array.from(d.value.keys()).filter((a) => null !== d.value.get(a)),
                      input: g,
                      path: [b.discriminator],
                      inst: a,
                    }),
                    e);
            };
          });
        let dv = aU("$ZodIntersection", (a, b) => {
          (cB.init(a, b),
            (a._zod.parse = (a, c) => {
              let d = a.value,
                e = b.left._zod.run({ value: d, issues: [] }, c),
                f = b.right._zod.run({ value: d, issues: [] }, c);
              return e instanceof Promise || f instanceof Promise
                ? Promise.all([e, f]).then(([b, c]) => dw(a, b, c))
                : dw(a, e, f);
            }));
        });
        function dw(a, b, c) {
          let d,
            e = new Map(),
            f = new Map(),
            g = (a, b) => {
              let c;
              if ("unrecognized_keys" !== a.code || a.path?.length)
                if ("invalid_key" !== a.code || "record" !== a.origin || a.path?.length !== 1)
                  return !1;
                else {
                  let b = String(a.path[0]);
                  (f.has(b) || f.set(b, a), (c = [b]));
                }
              else (d ?? (d = a), (c = a.keys));
              for (let a of c) (e.has(a) || e.set(a, {}), (e.get(a)[b] = !0));
              return !0;
            };
          for (let c of b.issues) g(c, "l") || a.issues.push(c);
          for (let b of c.issues) g(b, "r") || a.issues.push(b);
          let h = [...e].filter(([, a]) => a.l && a.r).map(([a]) => a);
          if (h.length) {
            let b = d ? h.filter((a) => d.keys.includes(a)) : [];
            for (let c of (b.length && a.issues.push({ ...d, keys: b }), h))
              !b.includes(c) && f.has(c) && a.issues.push(f.get(c));
          }
          let i = (function a(b, c) {
            if (b === c || (b instanceof Date && c instanceof Date && +b == +c))
              return { valid: !0, data: b };
            if (S(b) && S(c)) {
              let d = Object.keys(c),
                e = Object.keys(b).filter((a) => -1 !== d.indexOf(a)),
                f = { ...b, ...c };
              for (let d of (Object.prototype.hasOwnProperty.call(f, "__proto__") &&
                delete f.__proto__,
              e)) {
                if ("__proto__" === d) continue;
                let e = a(b[d], c[d]);
                if (!e.valid) return { valid: !1, mergeErrorPath: [d, ...e.mergeErrorPath] };
                f[d] = e.data;
              }
              return { valid: !0, data: f };
            }
            if (Array.isArray(b) && Array.isArray(c)) {
              if (b.length !== c.length) return { valid: !1, mergeErrorPath: [] };
              let d = [];
              for (let e = 0; e < b.length; e++) {
                let f = a(b[e], c[e]);
                if (!f.valid) return { valid: !1, mergeErrorPath: [e, ...f.mergeErrorPath] };
                d.push(f.data);
              }
              return { valid: !0, data: d };
            }
            return { valid: !1, mergeErrorPath: [] };
          })(b.value, c.value);
          if (!i.valid) {
            if (an(a)) return a;
            throw Error(`Unmergable intersection. Error path: ${JSON.stringify(i.mergeErrorPath)}`);
          }
          return ((a.value = i.data), a);
        }
        let dx = aU("$ZodTuple", (a, b) => {
          cB.init(a, b);
          let c = b.items,
            d = aX.memoizer;
          (d?.attach(a),
            (a._zod.parse = (e, f) => {
              let g = e.value;
              if (!Array.isArray(g))
                return (
                  e.issues.push({ input: g, inst: a, expected: "tuple", code: "invalid_type" }),
                  e
                );
              e.value = d ? d.alloc(a, e, [], f) : [];
              let h = [],
                i = dy(c, "optin"),
                j = dy(c, "optout");
              if (!b.rest) {
                if (g.length < i)
                  return (
                    e.issues.push({
                      code: "too_small",
                      minimum: i,
                      inclusive: !0,
                      input: g,
                      inst: a,
                      origin: "array",
                    }),
                    e
                  );
                g.length > c.length &&
                  e.issues.push({
                    code: "too_big",
                    maximum: c.length,
                    inclusive: !0,
                    input: g,
                    inst: a,
                    origin: "array",
                  });
              }
              let k = Array(c.length),
                l = b.rest ? f?.abortEarly : void 0,
                m = !1;
              for (let a = 0; a < c.length; a++) {
                let b = c[a]._zod.run({ value: g[a], issues: [] }, f);
                b instanceof Promise
                  ? h.push(
                      b.then((b) => {
                        k[a] = b;
                      }),
                    )
                  : ((k[a] = b), l && !m && b.issues.length && (m = an(b)));
              }
              if (b.rest && !m) {
                let a = c.length - 1,
                  d = g.slice(c.length),
                  i = e.issues.length;
                for (let c of d) {
                  if (l && e.issues.length !== i) {
                    if (an(e, i)) break;
                    i = e.issues.length;
                  }
                  a++;
                  let d = b.rest._zod.run({ value: c, issues: [] }, f);
                  d instanceof Promise ? h.push(d.then((b) => dz(b, e, a))) : dz(d, e, a);
                }
              }
              return h.length ? Promise.all(h).then(() => dA(k, e, c, g, j)) : dA(k, e, c, g, j);
            }));
        });
        function dy(a, b) {
          for (let c = a.length - 1; c >= 0; c--)
            if (!("optin" === b ? void 0 !== a[c]._zod.optin : "optional" === a[c]._zod.optout))
              return c + 1;
          return 0;
        }
        function dz(a, b, c) {
          (a.issues.length && b.issues.push(...ap(c, a.issues)), (b.value[c] = a.value));
        }
        function dA(a, b, c, d, e) {
          for (let f = 0; f < c.length; f++) {
            let g = a[f],
              h = f < d.length;
            if (!h && f >= e && "optional" === c[f]._zod.optin) {
              b.value.length = f;
              break;
            }
            if (g.issues.length) {
              if (!h && f >= e) {
                b.value.length = f;
                break;
              }
              b.issues.push(...ap(f, g.issues));
            }
            b.value[f] = g.value;
          }
          for (
            let a = b.value.length - 1;
            a >= d.length && "optional" === c[a]._zod.optout && void 0 === b.value[a];
            a--
          )
            b.value.length = a;
          return b;
        }
        function dB(a, b, c, d, e, f, g) {
          (a.issues.length &&
            (W.has(typeof d)
              ? c.issues.push(...ap(d, a.issues))
              : c.issues.push({
                  code: "invalid_key",
                  origin: "map",
                  input: e,
                  inst: f,
                  issues: a.issues.map((a) => at(a, g, aY())),
                })),
            b.issues.length &&
              (W.has(typeof d)
                ? c.issues.push(...ap(d, b.issues))
                : c.issues.push({
                    origin: "map",
                    code: "invalid_element",
                    input: e,
                    inst: f,
                    key: d,
                    issues: b.issues.map((a) => at(a, g, aY())),
                  })),
            c.value.set(a.value, b.value));
        }
        function dC(a, b) {
          (a.issues.length && b.issues.push(...a.issues), b.value.add(a.value));
        }
        ((a, b) => {
          cB.init(a, b);
          let c = aX.memoizer;
          (c?.attach(a),
            (a._zod.parse = (d, e) => {
              let f = d.value;
              if (!S(f))
                return (
                  d.issues.push({ expected: "record", code: "invalid_type", input: f, inst: a }),
                  d
                );
              let g = [],
                h = b.keyType._zod.values;
              if (h && !b.partial) {
                let i;
                d.value = c ? c.alloc(a, d, {}, e) : {};
                let j = new Set();
                for (let c of h)
                  if ("string" == typeof c || "number" == typeof c || "symbol" == typeof c) {
                    if ((j.add("number" == typeof c ? c.toString() : c), "__proto__" === c))
                      continue;
                    let h = b.keyType._zod.run({ value: c, issues: [] }, e);
                    if (h instanceof Promise)
                      throw Error("Async schemas not supported in object keys currently");
                    if (h.issues.length) {
                      d.issues.push({
                        code: "invalid_key",
                        origin: "record",
                        issues: h.issues.map((a) => at(a, e, aY())),
                        input: c,
                        path: [c],
                        inst: a,
                      });
                      continue;
                    }
                    let i = h.value;
                    if ("__proto__" === i) continue;
                    let k = b.valueType._zod.run({ value: f[c], issues: [] }, e);
                    k instanceof Promise
                      ? g.push(
                          k.then((a) => {
                            (a.issues.length && d.issues.push(...ap(c, a.issues)),
                              (d.value[i] = a.value));
                          }),
                        )
                      : (k.issues.length && d.issues.push(...ap(c, k.issues)),
                        (d.value[i] = k.value));
                  }
                for (let a in f)
                  if (!j.has(a))
                    if ("loose" === b.mode) {
                      if ("__proto__" === a) continue;
                      d.value[a] = f[a];
                    } else (i = i ?? []).push(a);
                i &&
                  i.length > 0 &&
                  d.issues.push({
                    code: "unrecognized_keys",
                    input: f,
                    inst: a,
                    keys: i,
                    continue: !0,
                  });
              } else {
                let i;
                for (let j of ((d.value = c ? c.alloc(a, d, {}, e) : {}), Reflect.ownKeys(f))) {
                  if ("__proto__" === j || !Object.prototype.propertyIsEnumerable.call(f, j))
                    continue;
                  let c = b.keyType._zod.run({ value: j, issues: [] }, e);
                  if (c instanceof Promise)
                    throw Error("Async schemas not supported in object keys currently");
                  if ("string" == typeof j && bF.test(j) && c.issues.length) {
                    let a = b.keyType._zod.run({ value: Number(j), issues: [] }, e);
                    if (a instanceof Promise)
                      throw Error("Async schemas not supported in object keys currently");
                    0 === a.issues.length && (c = a);
                  }
                  if (c.issues.length) {
                    "loose" === b.mode
                      ? (d.value[j] = f[j])
                      : h
                        ? (i = i ?? []).push(j)
                        : d.issues.push({
                            code: "invalid_key",
                            origin: "record",
                            issues: c.issues.map((a) => at(a, e, aY())),
                            input: j,
                            path: [j],
                            inst: a,
                          });
                    continue;
                  }
                  let k = c.value;
                  if ("__proto__" === k) continue;
                  let l = b.valueType._zod.run({ value: f[j], issues: [] }, e);
                  l instanceof Promise
                    ? g.push(
                        l.then((a) => {
                          (a.issues.length && d.issues.push(...ap(j, a.issues)),
                            (d.value[k] = a.value));
                        }),
                      )
                    : (l.issues.length && d.issues.push(...ap(j, l.issues)),
                      (d.value[k] = l.value));
                }
                i &&
                  i.length > 0 &&
                  d.issues.push({
                    code: "unrecognized_keys",
                    input: f,
                    inst: a,
                    keys: i,
                    continue: !0,
                  });
              }
              return g.length ? Promise.all(g).then(() => d) : d;
            }));
        },
          (a, b) => {
            cB.init(a, b);
            let c = aX.memoizer;
            (c?.attach(a),
              (a._zod.parse = (d, e) => {
                let f = d.value;
                if (!(f instanceof Set))
                  return (
                    d.issues.push({ input: f, inst: a, expected: "set", code: "invalid_type" }),
                    d
                  );
                let g = [];
                d.value = c ? c.alloc(a, d, new Set(), e) : new Set();
                let h = e?.abortEarly,
                  i = d.issues.length;
                for (let a of f) {
                  if (h && d.issues.length !== i) {
                    if (an(d, i)) break;
                    i = d.issues.length;
                  }
                  let c = b.valueType._zod.run({ value: a, issues: [] }, e);
                  c instanceof Promise ? g.push(c.then((a) => dC(a, d))) : dC(c, d);
                }
                return g.length ? Promise.all(g).then(() => d) : d;
              }),
              df(a, di));
          });
        let dD = aU("$ZodEnum", (a, b) => {
            cB.init(a, b);
            let c = r(b.entries),
              d = new Set(c);
            ((a._zod.values = d),
              aO(a, "pattern", (a) => {
                let b = r(a.def.entries).filter((a) => W.has(typeof a));
                return new RegExp(
                  b.length ? `^(${b.map((a) => Y(a.toString())).join("|")})$` : "^[^\\s\\S]$",
                );
              }),
              (a._zod.parse = (b, e) => {
                let f = b.value;
                return (
                  d.has(f) ||
                    b.issues.push({ code: "invalid_value", values: c, input: f, inst: a }),
                  b
                );
              }));
          }),
          dE = aU("$ZodLiteral", (a, b) => {
            cB.init(a, b);
            let c = new Set(b.values);
            ((a._zod.values = c),
              aO(a, "pattern", (a) => {
                let b = a.def.values;
                return new RegExp(
                  b.length
                    ? `^(${b.map((a) => ("string" == typeof a ? Y(a) : a ? Y(a.toString()) : String(a))).join("|")})$`
                    : "^[^\\s\\S]$",
                );
              }),
              (a._zod.parse = (d, e) => {
                let f = d.value;
                return (
                  c.has(f) ||
                    d.issues.push({ code: "invalid_value", values: b.values, input: f, inst: a }),
                  d
                );
              }));
          }),
          dF =
            ((a, b) => {
              (cB.init(a, b),
                (a._zod.parse = (b, c) => {
                  let d = b.value;
                  return (
                    d instanceof File ||
                      b.issues.push({ expected: "file", code: "invalid_type", input: d, inst: a }),
                    b
                  );
                }));
            },
            aU("$ZodTransform", (a, b) => {
              (cB.init(a, b),
                (a._zod.optin = "optional"),
                aX.memoizer?.guard(a),
                (a._zod.parse = (c, d) => {
                  if ("backward" === d.direction) throw new aW(a.constructor.name);
                  let e = b.transform(c.value, c);
                  if (d.async)
                    return (e instanceof Promise ? e : Promise.resolve(e)).then(
                      (a) => ((c.value = a), c),
                    );
                  if (e instanceof Promise) throw new aV();
                  return ((c.value = e), c);
                }));
            }));
        function dG(a, b) {
          return ((a.value = b.issues.length ? void 0 : b.value), a);
        }
        let dH = aU("$ZodOptional", (a, b) => {
            (cB.init(a, b),
              aO(a, "optin", (a) =>
                "defaulted" === a.def.innerType._zod.optin ? "defaulted" : "optional",
              ),
              (a._zod.optout = "optional"),
              aO(a, "values", (a) => {
                let b = a.def.innerType._zod.values;
                return b ? new Set([...b, void 0]) : void 0;
              }),
              aO(a, "pattern", (a) => {
                let b = a.def.innerType._zod.pattern;
                return b ? RegExp(`^(${x(b.source)})?$`) : void 0;
              }),
              (a._zod.parse = (a, c) => {
                if (void 0 === a.value) {
                  if ("defaulted" !== b.innerType._zod.optin) return a;
                  let d = b.innerType._zod.run({ value: a.value, issues: [] }, c);
                  return d instanceof Promise ? d.then((b) => dG(a, b)) : dG(a, d);
                }
                return b.innerType._zod.run(a, c);
              }));
          }),
          dI = aU("$ZodExactOptional", (a, b) => {
            (dH.init(a, b),
              aO(a, "values", (a) => a.def.innerType._zod.values),
              aO(a, "pattern", (a) => a.def.innerType._zod.pattern),
              (a._zod.parse = (a, c) => b.innerType._zod.run(a, c)));
          }),
          dJ = aU("$ZodNullable", (a, b) => {
            (cB.init(a, b),
              aO(a, "optin", (a) => a.def.innerType._zod.optin),
              aO(a, "optout", (a) => a.def.innerType._zod.optout),
              aO(a, "pattern", (a) => {
                let b = a.def.innerType._zod.pattern;
                return b ? RegExp(`^(${x(b.source)}|null)$`) : void 0;
              }),
              aO(a, "values", (a) =>
                a.def.innerType._zod.values
                  ? new Set([...a.def.innerType._zod.values, null])
                  : void 0,
              ),
              (a._zod.parse = (a, c) => (null === a.value ? a : b.innerType._zod.run(a, c))));
          }),
          dK = aU("$ZodDefault", (a, b) => {
            (cB.init(a, b),
              (a._zod.optin = "defaulted"),
              aO(a, "values", (a) => a.def.innerType._zod.values),
              (a._zod.parse = (a, c) => {
                if ("backward" === c.direction) return b.innerType._zod.run(a, c);
                if (void 0 === a.value) return ((a.value = b.defaultValue), a);
                let d = b.innerType._zod.run(a, c);
                return d instanceof Promise ? d.then((a) => dL(a, b)) : dL(d, b);
              }));
          });
        function dL(a, b) {
          return (void 0 === a.value && (a.value = b.defaultValue), a);
        }
        let dM = aU("$ZodPrefault", (a, b) => {
            (cB.init(a, b),
              (a._zod.optin = "defaulted"),
              aO(a, "values", (a) => a.def.innerType._zod.values),
              (a._zod.parse = (a, c) => (
                "backward" === c.direction || (void 0 === a.value && (a.value = b.defaultValue)),
                b.innerType._zod.run(a, c)
              )));
          }),
          dN = aU("$ZodNonOptional", (a, b) => {
            (cB.init(a, b),
              aO(a, "values", (a) => {
                let b = a.def.innerType._zod.values;
                return b ? new Set([...b].filter((a) => void 0 !== a)) : void 0;
              }),
              (a._zod.parse = (c, d) => {
                let e = b.innerType._zod.run(c, d);
                return e instanceof Promise ? e.then((b) => dO(b, a)) : dO(e, a);
              }));
          });
        function dO(a, b) {
          return (
            a.issues.length ||
              void 0 !== a.value ||
              a.issues.push({
                code: "invalid_type",
                expected: "nonoptional",
                input: a.value,
                inst: b,
              }),
            a
          );
        }
        function dP(a, b, c, d) {
          return (
            b.issues.length
              ? (a.value = c.catchValue({
                  ...b,
                  value: a.value,
                  error: { issues: b.issues.map((a) => at(a, d, aY())) },
                  input: a.value,
                }))
              : ((a.value = b.value), b.memo && (a.memo = !0)),
            a
          );
        }
        (a, b) => {
          (cB.init(a, b),
            (a._zod.parse = (a, c) => {
              if ("backward" === c.direction) throw new aW("ZodSuccess");
              let d = b.innerType._zod.run(a, c);
              return d instanceof Promise
                ? d.then((b) => ((a.value = 0 === b.issues.length), a))
                : ((a.value = 0 === d.issues.length), a);
            }));
        };
        let dQ = aU("$ZodCatch", (a, b) => {
            (cB.init(a, b),
              aO(a, "optin", (a) =>
                "defaulted" === a.def.innerType._zod.optin ? "defaulted" : "optional",
              ),
              aO(a, "optout", (a) => a.def.innerType._zod.optout),
              aO(a, "values", (a) => a.def.innerType._zod.values),
              (a._zod.parse = (a, c) => {
                if ("backward" === c.direction) return b.innerType._zod.run(a, c);
                let d = b.innerType._zod.run({ value: a.value, issues: [] }, c);
                return d instanceof Promise ? d.then((d) => dP(a, d, b, c)) : dP(a, d, b, c);
              }));
          }),
          dR =
            ((a, b) => {
              (cB.init(a, b),
                (a._zod.parse = (b, c) => (
                  ("number" == typeof b.value && Number.isNaN(b.value)) ||
                    b.issues.push({
                      input: b.value,
                      inst: a,
                      expected: "nan",
                      code: "invalid_type",
                    }),
                  b
                )));
            },
            aU("$ZodPipe", (a, b) => {
              (cB.init(a, b),
                aO(a, "values", (a) => a.def.in._zod.values),
                aO(a, "optin", (a) => a.def.in._zod.optin),
                aO(a, "optout", (a) => a.def.out._zod.optout),
                aO(a, "propValues", (a) => a.def.in._zod.propValues),
                (a._zod.parse = (a, c) => {
                  if ("backward" === c.direction) {
                    let d = b.out._zod.run(a, c);
                    return d instanceof Promise ? d.then((a) => dS(a, b.in, c)) : dS(d, b.in, c);
                  }
                  let d = b.in._zod.run(a, c);
                  return d instanceof Promise ? d.then((a) => dS(a, b.out, c)) : dS(d, b.out, c);
                }));
            }));
        function dS(a, b, c) {
          return a.issues.some((a) => "unrecognized_keys" !== a.code)
            ? ((a.aborted = !0), a)
            : b._zod.run({ value: a.value, issues: a.issues }, c);
        }
        function dT(a, b, c) {
          if (a.issues.length) return ((a.aborted = !0), a);
          if ("forward" === (c.direction || "forward")) {
            let d = b.transform(a.value, a);
            return d instanceof Promise ? d.then((d) => dU(a, d, b.out, c)) : dU(a, d, b.out, c);
          }
          {
            let d = b.reverseTransform(a.value, a);
            return d instanceof Promise ? d.then((d) => dU(a, d, b.in, c)) : dU(a, d, b.in, c);
          }
        }
        function dU(a, b, c, d) {
          return a.issues.length
            ? ((a.aborted = !0), a)
            : c._zod.run({ value: b, issues: a.issues }, d);
        }
        ((a, b) => {
          (cB.init(a, b),
            aO(a, "values", (a) => a.def.in._zod.values),
            aO(a, "optin", (a) => a.def.in._zod.optin),
            aO(a, "optout", (a) => a.def.out._zod.optout),
            aO(a, "propValues", (a) => a.def.in._zod.propValues),
            (a._zod.parse = (a, c) => {
              if ("forward" === (c.direction || "forward")) {
                let d = b.in._zod.run(a, c);
                return d instanceof Promise ? d.then((a) => dT(a, b, c)) : dT(d, b, c);
              }
              {
                let d = b.out._zod.run(a, c);
                return d instanceof Promise ? d.then((a) => dT(a, b, c)) : dT(d, b, c);
              }
            }));
        },
          (a, b) => {
            dR.init(a, b);
          });
        let dV = aU("$ZodReadonly", (a, b) => {
          (cB.init(a, b),
            aO(a, "propValues", (a) => a.def.innerType._zod.propValues),
            aO(a, "values", (a) => a.def.innerType._zod.values),
            aO(a, "optin", (a) => a.def.innerType?._zod?.optin),
            aO(a, "optout", (a) => a.def.innerType?._zod?.optout),
            (a._zod.parse = (a, c) => {
              if ("backward" === c.direction) return b.innerType._zod.run(a, c);
              let d = b.innerType._zod.run(a, c);
              return d instanceof Promise ? d.then(dW) : dW(d);
            }));
        });
        function dW(a) {
          return (a.memo || (a.value = Object.freeze(a.value)), a);
        }
        ((a, b) => {
          cB.init(a, b);
          let c = [];
          for (let a of b.parts)
            if ("object" == typeof a && null !== a) {
              let b = (function a(b) {
                let c = b._zod.def,
                  d = b._zod.pattern?.source,
                  e = c.innerType ?? b._zod.innerType;
                if (e) {
                  let b = e._zod.pattern?.source,
                    c = a(e);
                  return d && b && c && c !== b ? d.replace(x(b), () => x(c)) : d;
                }
                if (c.options) {
                  let b = c.options.map(a);
                  if (b.every(Boolean)) return `^(${b.map((a) => x(a)).join("|")})$`;
                }
                return (function (a) {
                  let b,
                    c,
                    d = a._zod.def,
                    e = d.pattern,
                    f = !!d.format?.includes("int");
                  for (let a of d.checks ?? []) {
                    let d = a._zod.def;
                    (d.pattern && (e = d.pattern), f || (f = !!d.format?.includes("int")));
                    let g = d.minimum ?? d.length,
                      h = d.maximum ?? d.length;
                    (void 0 !== g && (void 0 === b || g > b) && (b = g),
                      void 0 !== h && (void 0 === c || h < c) && (c = h));
                  }
                  if (e) return e.source;
                  if (void 0 !== b && void 0 !== c && b > c) return "(?!)";
                  if (void 0 !== b || void 0 !== c) return bC({ minimum: b, maximum: c }).source;
                  let g = a._zod.pattern;
                  return (f && g === bF ? bE : g)?.source;
                })(b);
              })(a);
              if (!b)
                throw Error(
                  `Invalid template literal part, no pattern found: ${[...a._zod.traits].shift()}`,
                );
              c.push(x(b));
            } else if (null === a || X.has(typeof a)) c.push(Y(`${a}`));
            else throw Error(`Invalid template literal part: ${a}`);
          ((a._zod.pattern = RegExp(`^${c.join("")}$`)),
            (a._zod.parse = (c, d) => (
              "string" != typeof c.value
                ? c.issues.push({
                    input: c.value,
                    inst: a,
                    expected: "string",
                    code: "invalid_type",
                  })
                : ((a._zod.pattern.lastIndex = 0),
                  a._zod.pattern.test(c.value) ||
                    c.issues.push({
                      input: c.value,
                      inst: a,
                      code: "invalid_format",
                      format: b.format ?? "template_literal",
                      pattern: a._zod.pattern.source,
                    })),
              c
            )));
        },
          (a, b) => {
            (cB.init(a, b),
              A(
                a._zod,
                "innerType",
                () => (b._cachedInner || (b._cachedInner = b.getter()), b._cachedInner),
              ),
              aO(a, "pattern", (a) => a.innerType?._zod?.pattern),
              aO(a, "propValues", (a) => a.innerType?._zod?.propValues),
              aO(a, "optin", (a) => a.innerType?._zod?.optin ?? void 0),
              aO(a, "optout", (a) => a.innerType?._zod?.optout ?? void 0),
              (a._zod.parse = (b, c) => a._zod.innerType._zod.run(b, c)));
          });
        let dX = aU("$ZodCustom", (a, b) => {
          (bX.init(a, b),
            cB.init(a, b),
            (a._zod.parse = (a, b) => a),
            (a._zod.check = (c) => {
              let d = c.value,
                e = b.fn(d);
              if (e instanceof Promise) return e.then((b) => dY(b, c, d, a));
              dY(e, c, d, a);
            }));
        });
        function dY(a, b, c, d) {
          if (!a) {
            let a = {
              code: "custom",
              input: c,
              inst: d,
              path: [...(d._zod.def.path ?? [])],
              continue: !d._zod.def.abort,
            };
            (d._zod.def.params && (a.params = d._zod.def.params), b.issues.push(az(a)));
          }
        }
        (d8 = globalThis).__zod_globalRegistry ??
          (d8.__zod_globalRegistry = new (class a {
            constructor() {
              ((this._map = new WeakMap()), (this._idmap = new Map()));
            }
            add(a, ...b) {
              let c = b[0];
              return (
                this._map.set(a, c),
                c && "object" == typeof c && "id" in c && this._idmap.set(c.id, a),
                this
              );
            }
            clear() {
              return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
            }
            remove(a) {
              let b = this._map.get(a);
              return (
                b && "object" == typeof b && "id" in b && this._idmap.delete(b.id),
                this._map.delete(a),
                this
              );
            }
            get(a) {
              let b = a._zod.parent;
              if (b) {
                let c = { ...(this.get(b) ?? {}) };
                delete c.id;
                let d = { ...c, ...this._map.get(a) };
                return Object.keys(d).length ? d : void 0;
              }
              return this._map.get(a);
            }
            has(a) {
              return this._map.has(a);
            }
          })());
        let dZ = globalThis.__zod_globalRegistry;
        function d$(a, b) {
          return new b_({ check: "less_than", ...$(b), value: a, inclusive: !1 });
        }
        function d_(a, b) {
          return new b_({ check: "less_than", ...$(b), value: a, inclusive: !0 });
        }
        function d0(a, b) {
          return new b0({ check: "greater_than", ...$(b), value: a, inclusive: !1 });
        }
        function d1(a, b) {
          return new b0({ check: "greater_than", ...$(b), value: a, inclusive: !0 });
        }
        function d2(a, b) {
          return new b1({ check: "multiple_of", ...$(b), value: a });
        }
        function d3(a, b) {
          return new b7({ check: "max_length", ...$(b), maximum: a });
        }
        function d4(a, b) {
          return new b8({ check: "min_length", ...$(b), minimum: a });
        }
        function d5(a, b) {
          return new b9({ check: "length_equals", ...$(b), length: a });
        }
        function d6(a) {
          return new ci({ check: "overwrite", tx: a });
        }
        a.i(21131);
        var d7,
          d8,
          d9 = a.i(86618),
          d9 = d9,
          ea = d9,
          eb = d9,
          ec = d9,
          ed = d9,
          ee = d9,
          ef = d9,
          eg = d9,
          eh = d9,
          ei = d9,
          ej = d9,
          ek = d9,
          el = d9,
          em = d9,
          en = d9,
          eo = d9;
        function ep(a, ...b) {
          for (let c of b)
            for (let b of Reflect.ownKeys(c))
              Object.prototype.propertyIsEnumerable.call(c, b) && C(a, b, c[b]);
          return a;
        }
        function eq(a) {
          let b = a?.target ?? "draft-2020-12";
          return (
            "draft-4" === b && (b = "draft-04"),
            "draft-7" === b && (b = "draft-07"),
            {
              processors: a.processors ?? {},
              metadataRegistry: a?.metadata ?? dZ,
              target: b,
              unrepresentable: a?.unrepresentable ?? "throw",
              override: a?.override ?? (() => {}),
              io: a?.io ?? "output",
              counter: 0,
              seen: new Map(),
              sharedDefsExtractedFor: void 0,
              sharedEmitDoneFor: void 0,
              cycles: a?.cycles ?? "ref",
              reused: a?.reused ?? "inline",
              intersections: [],
              deferred: [],
              external: a?.external ?? void 0,
            }
          );
        }
        function er(a, b, c, d, e) {
          let f =
            "function" == typeof b.unrepresentable
              ? b.unrepresentable({ zodSchema: a, path: d.path, message: e })
              : b.unrepresentable;
          if ("any" === f) return !1;
          if (void 0 === f || "throw" === f) throw Error(e);
          return (Object.assign(c, f), !0);
        }
        function es(a, b, c = { path: [], schemaPath: [] }) {
          var d;
          let e = a._zod.def,
            f = b.seen.get(a);
          if (f) return (f.count++, c.schemaPath.includes(a) && (f.cycle = c.path), f.schema);
          let g = { schema: {}, count: 1, cycle: void 0, path: c.path };
          (b.seen.set(a, g), (b.sharedDefsExtractedFor = void 0), (b.sharedEmitDoneFor = void 0));
          let h = a._zod.toJSONSchema?.();
          if (h) g.schema = h;
          else {
            let d = { ...c, schemaPath: [...c.schemaPath, a], path: c.path };
            if (a._zod.processJSONSchema) a._zod.processJSONSchema(b, g.schema, d);
            else {
              let c = g.schema,
                f = b.processors[e.type];
              if (!f) throw Error(`[toJSONSchema]: Non-representable type encountered: ${e.type}`);
              f(a, b, c, d);
            }
            let f = a._zod.parent;
            f && (g.ref || (g.ref = f), es(f, b, d), (b.seen.get(f).isParent = !0));
          }
          let i = b.metadataRegistry.get(a);
          return (
            i && ep(g.schema, i),
            "input" === b.io &&
              (function a(b, c) {
                let d = c ?? { seen: new Set() };
                if (d.seen.has(b)) return !1;
                d.seen.add(b);
                let e = b._zod.def;
                if ("transform" === e.type) return !0;
                if ("array" === e.type) return a(e.element, d);
                if ("set" === e.type) return a(e.valueType, d);
                if ("lazy" === e.type) return a(e.getter(), d);
                if (
                  "promise" === e.type ||
                  "optional" === e.type ||
                  "nonoptional" === e.type ||
                  "nullable" === e.type ||
                  "readonly" === e.type ||
                  "default" === e.type ||
                  "prefault" === e.type ||
                  "catch" === e.type
                )
                  return a(e.innerType, d);
                if ("intersection" === e.type) return a(e.left, d) || a(e.right, d);
                if ("record" === e.type || "map" === e.type)
                  return a(e.keyType, d) || a(e.valueType, d);
                if ("pipe" === e.type)
                  return !!b._zod.traits.has("$ZodCodec") || a(e.in, d) || a(e.out, d);
                if ("object" === e.type) {
                  for (let b in e.shape) if (a(e.shape[b], d)) return !0;
                  return !1;
                }
                if ("union" === e.type) {
                  for (let b of e.options) if (a(b, d)) return !0;
                  return !1;
                }
                if ("tuple" === e.type) {
                  for (let b of e.items) if (a(b, d)) return !0;
                  if (e.rest && a(e.rest, d)) return !0;
                }
                return !1;
              })(a) &&
              (delete g.schema.examples, delete g.schema.default),
            "input" === b.io &&
              "_prefault" in g.schema &&
              ((d = g.schema).default ?? (d.default = g.schema._prefault)),
            delete g.schema._prefault,
            b.seen.get(a).schema
          );
        }
        function et(a) {
          return a.replace(/~/g, "~0").replace(/\//g, "~1");
        }
        function eu(a, b) {
          let c = a.seen.get(b);
          if (!c) throw Error("Unprocessed schema. This is a bug in Zod.");
          if (a.external && a.sharedDefsExtractedFor === a.external) return;
          let d = new Map();
          for (let b of a.seen.entries()) {
            let c = a.metadataRegistry.get(b[0])?.id;
            if (c) {
              let a = d.get(c);
              if (a && a !== b[0])
                throw Error(
                  `Duplicate schema id "${c}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
                );
              d.set(c, b[0]);
            }
          }
          let e = (b) => {
            if (b[1].schema.$ref) return;
            let d = b[1],
              { ref: e, defId: f } = ((b) => {
                let d = "draft-2020-12" === a.target ? "$defs" : "definitions";
                if (a.external) {
                  let c = a.external.registry.get(b[0])?.id,
                    e = a.external.uri ?? ((a) => a);
                  if (c) return { ref: e(c) };
                  let f = b[1].defId ?? b[1].schema.id ?? `schema${a.counter++}`;
                  return ((b[1].defId = f), { defId: f, ref: `${e("__shared")}#/${d}/${et(f)}` });
                }
                let e = `#/${d}/`;
                if (b[1] === c && !b[1].schema.id) return { ref: "#" };
                let f = b[1].schema.id ?? `__schema${a.counter++}`;
                return { defId: f, ref: e + et(f) };
              })(b);
            ((d.def = { ...d.schema }), f && (d.defId = f));
            let g = d.schema;
            for (let a in g) delete g[a];
            g.$ref = e;
          };
          if ("throw" === a.cycles)
            for (let b of a.seen.entries()) {
              let a = b[1];
              if (a.cycle)
                throw Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
            }
          for (let c of a.seen.entries()) {
            let d = c[1];
            if (b === c[0]) {
              e(c);
              continue;
            }
            if (a.external) {
              let d = a.external.registry.get(c[0])?.id;
              if (b !== c[0] && d) {
                e(c);
                continue;
              }
            }
            if (a.metadataRegistry.get(c[0])?.id || d.cycle) {
              e(c);
              continue;
            }
            d.count > 1 && "ref" === a.reused && e(c);
          }
          a.external && (a.sharedDefsExtractedFor = a.external);
        }
        let ev = new Set(["type", "properties", "required", "additionalProperties"]),
          ew = ["oneOf", "anyOf"];
        function ex(a) {
          let b = a.additionalProperties;
          return void 0 === b || !1 === b || "object" != typeof b || null === b
            ? null
            : Object.keys(b).length
              ? b
              : null;
        }
        function ey(a) {
          let b = [];
          for (let c of a) {
            if ("object" != typeof c || "object" !== c.type) return null;
            for (let a in c) if (!ev.has(a)) return null;
            b.push(c);
          }
          let c = {},
            d = new Set();
          for (let a of b) {
            for (let d in a.properties) {
              if (Object.prototype.hasOwnProperty.call(c, d)) continue;
              let a = [];
              for (let c of b) {
                let b = c.properties?.[d] ?? ex(c);
                null != b && (a.some((a) => JSON.stringify(a) === JSON.stringify(b)) || a.push(b));
              }
              C(c, d, 1 === a.length ? a[0] : (ey(a) ?? { allOf: a }));
            }
            for (let b of a.required ?? []) d.add(b);
          }
          let e = { type: "object", properties: c };
          if ((d.size && (e.required = [...d]), b.every((a) => !1 === a.additionalProperties)))
            e.additionalProperties = !1;
          else {
            let a = [];
            for (let c of b) {
              let b = ex(c);
              b && !a.some((a) => JSON.stringify(a) === JSON.stringify(b)) && a.push(b);
            }
            1 === a.length
              ? (e.additionalProperties = a[0])
              : a.length > 1 && (e.additionalProperties = { allOf: a });
          }
          return e;
        }
        function ez(a, b) {
          let c = a.seen.get(b);
          if (!c) throw Error("Unprocessed schema. This is a bug in Zod.");
          let d = (b) => {
            let c = a.seen.get(b);
            if (null === c.ref) return;
            let e = c.def ?? c.schema,
              f = { ...e },
              g = c.ref;
            if (((c.ref = null), g)) {
              d(g);
              let c = a.seen.get(g),
                h = c.schema;
              if (
                (h.$ref &&
                ("draft-07" === a.target || "draft-04" === a.target || "openapi-3.0" === a.target)
                  ? ((e.allOf = e.allOf ?? []), e.allOf.push(h))
                  : ep(e, h),
                ep(e, f),
                b._zod.parent === g)
              )
                for (let a in e) "$ref" !== a && "allOf" !== a && (a in f || delete e[a]);
              if (h.$ref && c.def)
                for (let a in e)
                  "$ref" !== a &&
                    "allOf" !== a &&
                    a in c.def &&
                    JSON.stringify(e[a]) === JSON.stringify(c.def[a]) &&
                    delete e[a];
            }
            let h = b._zod.parent;
            if (h && h !== g) {
              d(h);
              let b = a.seen.get(h);
              if (b?.schema.$ref && ((e.$ref = b.schema.$ref), b.def))
                for (let a in e)
                  "$ref" !== a &&
                    "allOf" !== a &&
                    a in b.def &&
                    JSON.stringify(e[a]) === JSON.stringify(b.def[a]) &&
                    delete e[a];
            }
            a.override({ zodSchema: b, jsonSchema: e, path: c.path ?? [] });
          };
          if (!a.external || a.sharedEmitDoneFor !== a.external) {
            for (let b of [...a.seen.entries()].reverse()) d(b[0]);
            if ("openapi-3.0" !== a.target)
              for (let b of a.seen.entries())
                !(function a(b) {
                  let c = b.anyOf;
                  if (!Array.isArray(c) || 0 === c.length || void 0 !== b.type) return;
                  let d = [];
                  for (let b of c) {
                    if (!b || "object" != typeof b) return;
                    a(b);
                    let c = Object.keys(b);
                    if (1 !== c.length || "type" !== c[0]) return;
                    let e = b.type;
                    for (let a of Array.isArray(e) ? e : [e]) {
                      if ("string" != typeof a) return;
                      d.includes(a) || d.push(a);
                    }
                  }
                  (delete b.anyOf, (b.type = 1 === d.length ? d[0] : d));
                })(b[1].def ?? b[1].schema);
            for (let b of a.deferred) b();
            if (a.intersections.length) {
              let b = new Map();
              for (let c of a.seen.values())
                for (let a of [c.schema, c.def]) {
                  let c = a?.allOf;
                  if (!Array.isArray(c)) continue;
                  let d = b.get(c);
                  d ? d.push(a) : b.set(c, [a]);
                }
              for (let c of a.intersections)
                for (let a of b.get(c) ?? [])
                  !(function (a) {
                    let b = a.allOf;
                    if (!Array.isArray(b) || b.length < 2) return;
                    for (let b of ev) if (b in a) return;
                    let c = b.filter((a) => ew.some((b) => Array.isArray(a[b]))),
                      d = null;
                    if (c.length) {
                      let a = c[0],
                        e = ew.find((b) => Array.isArray(a[b]));
                      if (1 !== Object.keys(a).length) return;
                      let f = b.filter((b) => b !== a),
                        g = a[e].map((a) => ey([...f, a]));
                      if (g.some((a) => !a)) return;
                      d = { [e]: g };
                    } else d = ey(b);
                    d && (delete a.allOf, ep(a, d));
                  })(a);
            }
          }
          let e = {};
          if (
            ("draft-2020-12" === a.target
              ? (e.$schema = "https://json-schema.org/draft/2020-12/schema")
              : "draft-07" === a.target
                ? (e.$schema = "http://json-schema.org/draft-07/schema#")
                : "draft-04" === a.target
                  ? (e.$schema = "http://json-schema.org/draft-04/schema#")
                  : a.target,
            a.external?.uri)
          ) {
            let c = a.external.registry.get(b)?.id;
            if (!c) throw Error("Schema is missing an `id` property");
            e.$id = a.external.uri(c);
          }
          ep(e, c.defId ? c.schema : (c.def ?? c.schema));
          let f = a.metadataRegistry.get(b)?.id;
          void 0 !== f && e.id === f && delete e.id;
          let g = a.external?.defs ?? {};
          if (!a.external || a.sharedEmitDoneFor !== a.external)
            for (let b of a.seen.entries()) {
              let a = b[1];
              a.def && a.defId && (a.def.id === a.defId && delete a.def.id, C(g, a.defId, a.def));
            }
          (a.external && (a.sharedEmitDoneFor = a.external),
            a.external ||
              (Object.keys(g).length > 0 &&
                ("draft-2020-12" === a.target ? (e.$defs = g) : (e.definitions = g))));
          try {
            let c = JSON.parse(JSON.stringify(e));
            return (
              Object.defineProperty(c, "~standard", {
                value: {
                  ...b["~standard"],
                  jsonSchema: {
                    input: eA(b, "input", a.processors),
                    output: eA(b, "output", a.processors),
                  },
                },
                enumerable: !1,
                writable: !1,
              }),
              c
            );
          } catch (a) {
            throw Error("Error converting schema to JSON.");
          }
        }
        let eA =
            (a, b, c = {}) =>
            (d) => {
              let { libraryOptions: e, target: f } = d ?? {},
                g = eq({ ...(e ?? {}), target: f, io: b, processors: c });
              return (es(a, g), eu(g, a), ez(g, a));
            },
          eB = (a, b, c) => {
            (void 0 === a[b] || c > a[b]) && (a[b] = c);
          },
          eC = (a, b, c) => {
            (void 0 === a[b] || c < a[b]) && (a[b] = c);
          },
          eD = (a, b) => {
            (eB(a, "minimum", b), eC(a, "maximum", b));
          },
          eE = (a, b) => {
            (a.multipleOf ?? (a.multipleOf = []), a.multipleOf.includes(b) || a.multipleOf.push(b));
          },
          eF = (a, b) => {
            (a.patterns ?? (a.patterns = new Set()), a.patterns.add(b));
          },
          eG = (a, b) => {
            a.mime = a.mime ? a.mime.filter((a) => b.includes(a)) : [...b];
          },
          eH = (a, b) => {
            ((a.format = b), b.includes("int") && (a.isInt = !0));
          },
          eI = (a, b) => eB(a, "minimum", b.minimum),
          eJ = (a, b) => eC(a, "maximum", b.maximum),
          eK = (a) => (b, c) => {
            eH(b, c.format);
            let [d, e] = a[c.format];
            (eB(b, "minimum", d), eC(b, "maximum", e));
          },
          eL = {
            greater_than: (a, b) => eB(a, b.inclusive ? "minimum" : "exclusiveMinimum", b.value),
            less_than: (a, b) => eC(a, b.inclusive ? "maximum" : "exclusiveMaximum", b.value),
            multiple_of: (a, b) => eE(a, b.value),
            number_format: eK(ac),
            bigint_format: eK(ad),
            min_length: eI,
            max_length: eJ,
            length_equals: (a, b) => eD(a, b.length),
            min_size: eI,
            max_size: eJ,
            size_equals: (a, b) => eD(a, b.size),
            string_format: (a, b) => {
              (eH(a, b.format),
                b.pattern && eF(a, b.pattern),
                ("base64" === b.format || "base64url" === b.format) &&
                  (a.contentEncoding = b.format),
                (b.local || -1 === b.precision) && (a.laxFormat = !0));
            },
            mime_type: (a, b) => eG(a, b.mime),
          };
        function eM(a) {
          let b = {},
            c = a._zod.def;
          for (let d of a._zod.traits.has("$ZodCheck")
            ? [a, ...(c.checks ?? [])]
            : (c.checks ?? []))
            eL[d._zod.def.check]?.(b, d._zod.def);
          let d = a._zod.bag;
          for (let a of (void 0 !== d.minimum && eB(b, "minimum", d.minimum),
          void 0 !== d.exclusiveMinimum && eB(b, "exclusiveMinimum", d.exclusiveMinimum),
          void 0 !== d.maximum && eC(b, "maximum", d.maximum),
          void 0 !== d.exclusiveMaximum && eC(b, "exclusiveMaximum", d.exclusiveMaximum),
          void 0 !== d.multipleOf && eE(b, d.multipleOf),
          void 0 !== d.format &&
            (b.format ?? (b.format = d.format), d.format.includes("int") && (b.isInt = !0)),
          d.mime && eG(b, d.mime),
          d.patterns ?? []))
            eF(b, a);
          return b;
        }
        let eN = {
            guid: "uuid",
            url: "uri",
            datetime: "date-time",
            json_string: "json-string",
            regex: "",
          },
          eO = new Map([
            [c3, bq],
            [c5, br],
          ]),
          eP = (a) => eO.get(a) ?? a;
        new WeakMap();
        let eQ = Symbol();
        function eR(a, b, c, d, e) {
          let f = !1,
            g = JSON.stringify(a, (a, b) => ("bigint" != typeof b ? b : ((f = !0), null)));
          return f
            ? (er(b, c, d, e, "BigInt defaults cannot be represented in JSON Schema"), eQ)
            : JSON.parse(g);
        }
        let eS = (a, b, c, d) => {
            let e = a._zod.def;
            (es(e.innerType, b, d), (b.seen.get(a).ref = e.innerType));
          },
          eT = new WeakSet([Object.prototype, Error.prototype]);
        function eU(a, b, c) {
          Object.defineProperty(a, b, {
            configurable: !0,
            enumerable: !1,
            get() {
              let a = c(this);
              return (
                Object.defineProperty(this, b, { value: a, configurable: !0, writable: !0 }),
                a
              );
            },
            set(a) {
              Object.defineProperty(this, b, { value: a, configurable: !0, writable: !0 });
            },
          });
        }
        let eV = aU(
          "ZodError",
          (a, b) => {
            (co.init(a, b), (a.name = "ZodError"));
            let c = Object.getPrototypeOf(a);
            eT.has(c) ||
              (eT.add(c),
              eU(
                c,
                "format",
                (a) => (b) =>
                  (function (a, b = (a) => a.message) {
                    let c = { _errors: [] },
                      d = (a, e = []) => {
                        for (let f of a.issues)
                          if ("invalid_union" === f.code && f.errors.length)
                            f.errors.map((a) => d({ issues: a }, [...e, ...f.path]));
                          else if ("invalid_key" === f.code)
                            d({ issues: f.issues }, [...e, ...f.path]);
                          else if ("invalid_element" === f.code)
                            d({ issues: f.issues }, [...e, ...f.path]);
                          else {
                            let a = [...e, ...f.path];
                            if (0 === a.length) c._errors.push(b(f));
                            else {
                              let d = c,
                                e = 0;
                              for (; e < a.length;) {
                                let c = a[e],
                                  g = e === a.length - 1;
                                if ("_errors" === c) {
                                  (g && d._errors.push(b(f)), e++);
                                  continue;
                                }
                                Object.prototype.hasOwnProperty.call(d, c) ||
                                  Object.defineProperty(d, c, {
                                    value: { _errors: [] },
                                    enumerable: !0,
                                    writable: !0,
                                    configurable: !0,
                                  });
                                let h = d[c];
                                (g && h._errors.push(b(f)), (d = h), e++);
                              }
                            }
                          }
                      };
                    return (d(a), c);
                  })(a, b),
              ),
              eU(
                c,
                "flatten",
                (a) => (b) =>
                  (function (a, b = (a) => a.message) {
                    let c = {},
                      d = [];
                    for (let g of a.issues)
                      if (g.path.length > 0) {
                        var e, f;
                        ((e = g.path[0]),
                        (f = () => []),
                        !Object.prototype.hasOwnProperty.call(c, e) &&
                          ("__proto__" === e
                            ? Object.defineProperty(c, e, {
                                value: f(),
                                writable: !0,
                                enumerable: !0,
                                configurable: !0,
                              })
                            : (c[e] = f())),
                        c[e]).push(b(g));
                      } else d.push(b(g));
                    return { formErrors: d, fieldErrors: c };
                  })(a, b),
              ),
              eU(c, "addIssue", (a) => (b) => {
                (a.issues.push(b), (a.message = JSON.stringify(a.issues, t, 2)));
              }),
              eU(c, "addIssues", (a) => (b) => {
                (a.issues.push(...b), (a.message = JSON.stringify(a.issues, t, 2)));
              }),
              Object.defineProperty(c, "isEmpty", {
                configurable: !0,
                enumerable: !1,
                get() {
                  return 0 === this.issues.length;
                },
              }));
          },
          void 0,
          { Parent: Error },
        );
        a.s(["ZodRealError", 0, eV], 15874);
        let eW = cr(eV),
          eX = ct(eV),
          eY = cv(eV),
          eZ = cx(eV),
          e$ =
            ((d = cr(eV)),
            (e = (a, b, c, f) =>
              d(a, b, c ? { ...c, direction: "backward" } : { direction: "backward" }, cq(e, f)))),
          e_ = ((f = cr(eV)), (g = (a, b, c, d) => f(a, b, c, cq(g, d)))),
          e0 =
            ((h = ct(eV)),
            (i = async (a, b, c, d) => {
              let e = c ? { ...c, direction: "backward" } : { direction: "backward" };
              return await h(a, b, e, cq(i, d));
            })),
          e1 = ((j = ct(eV)), (k = async (a, b, c, d) => await j(a, b, c, cq(k, d)))),
          e2 = (a, b, c) => {
            let d = c ? { ...c, direction: "backward" } : { direction: "backward" };
            return cv(eV)(a, b, d);
          },
          e3 = (a, b, c) => cv(eV)(a, b, c),
          e4 = async (a, b, c) => {
            let d = c ? { ...c, direction: "backward" } : { direction: "backward" };
            return cx(eV)(a, b, d);
          },
          e5 = async (a, b, c) => cx(eV)(a, b, c);
        function e6() {
          aX.memoizer || aY({ memoizer: a4 });
        }
        let e7 = aU(
            "ZodType",
            (a, b) => (
              aX.localeError ||
                aY({
                  localeError: (() => {
                    let a = {
                        string: { unit: "characters", verb: "to have" },
                        file: { unit: "bytes", verb: "to have" },
                        array: { unit: "items", verb: "to have" },
                        set: { unit: "items", verb: "to have" },
                        map: { unit: "entries", verb: "to have" },
                      },
                      b = {
                        regex: "input",
                        email: "email address",
                        url: "URL",
                        emoji: "emoji",
                        uuid: "UUID",
                        uuidv4: "UUIDv4",
                        uuidv6: "UUIDv6",
                        nanoid: "nanoid",
                        guid: "GUID",
                        cuid: "cuid",
                        cuid2: "cuid2",
                        ulid: "ULID",
                        xid: "XID",
                        ksuid: "KSUID",
                        datetime: "ISO datetime",
                        date: "ISO date",
                        time: "ISO time",
                        duration: "ISO duration",
                        ipv4: "IPv4 address",
                        ipv6: "IPv6 address",
                        mac: "MAC address",
                        cidrv4: "IPv4 range",
                        cidrv6: "IPv6 range",
                        base64: "base64-encoded string",
                        base64url: "base64url-encoded string",
                        json_string: "JSON string",
                        e164: "E.164 number",
                        currency_code: "currency code",
                        credit_card: "credit card number",
                        iban: "IBAN",
                        jwt: "JWT",
                        template_literal: "input",
                      },
                      c = { nan: "NaN" };
                    function d(a, b) {
                      return "number" !== a || "number" != typeof b || Number.isFinite(b)
                        ? (c[a] ?? a)
                        : String(b);
                    }
                    return (c) => {
                      switch (c.code) {
                        case "invalid_type": {
                          let a = d(c.expected),
                            b = d(ay(c.input), c.input);
                          return `Invalid input: expected ${a}, received ${b}`;
                        }
                        case "invalid_value":
                          if (1 === c.values.length)
                            return `Invalid input: expected ${aa(c.values[0])}`;
                          return `Invalid option: expected one of ${s(c.values, "|")}`;
                        case "too_big": {
                          let b = c.exact ? "exactly " : c.inclusive ? "<=" : "<",
                            d = a[c.origin] ?? null;
                          if (d)
                            return `Too big: expected ${c.origin ?? "value"} to have ${b}${c.maximum.toString()} ${d.unit ?? "elements"}`;
                          return `Too big: expected ${c.origin ?? "value"} to be ${b}${c.maximum.toString()}`;
                        }
                        case "too_small": {
                          let b = c.exact ? "exactly " : c.inclusive ? ">=" : ">",
                            d = a[c.origin] ?? null;
                          if (d)
                            return `Too small: expected ${c.origin} to have ${b}${c.minimum.toString()} ${d.unit}`;
                          return `Too small: expected ${c.origin} to be ${b}${c.minimum.toString()}`;
                        }
                        case "invalid_format":
                          if ("starts_with" === c.format)
                            return `Invalid string: must start with "${c.prefix}"`;
                          if ("ends_with" === c.format)
                            return `Invalid string: must end with "${c.suffix}"`;
                          if ("includes" === c.format)
                            return `Invalid string: must include "${c.includes}"`;
                          if ("regex" === c.format)
                            return `Invalid string: must match pattern ${c.pattern}`;
                          return `Invalid ${b[c.format] ?? c.format}`;
                        case "not_multiple_of":
                          return `Invalid number: must be a multiple of ${c.divisor}`;
                        case "unrecognized_keys":
                          return `Unrecognized key${c.keys.length > 1 ? "s" : ""}: ${s(c.keys, ", ")}`;
                        case "invalid_key":
                          return `Invalid key in ${c.origin}`;
                        case "invalid_union":
                          if (c.options && Array.isArray(c.options) && c.options.length > 0) {
                            let a = c.options.map((a) => `'${a}'`).join(" | ");
                            return `Invalid discriminator value. Expected ${a}`;
                          }
                          if (!1 === c.inclusive)
                            return "Invalid input: more than one option matched";
                          return "Invalid input";
                        case "invalid_element":
                          return `Invalid value in ${c.origin}`;
                        default:
                          return "Invalid input";
                      }
                    };
                  })(),
                }),
              cB.init(a, b),
              (a.def = b),
              (a.type = b.type),
              a
            ),
            {
              check(...a) {
                let b = this.def;
                return this.clone(
                  ea.mergeDefs(b, {
                    checks: [
                      ...(b.checks ?? []),
                      ...a.map((a) =>
                        "function" == typeof a
                          ? { _zod: { check: a, def: { check: "custom" }, onattach: [] } }
                          : a,
                      ),
                    ],
                  }),
                  { parent: !0 },
                );
              },
              with(...a) {
                return this.check(...a);
              },
              clone(a, b) {
                return Z(this, a, b);
              },
              brand() {
                return this;
              },
              register(a, b) {
                return (a.add(this, b), this);
              },
              refine(a, b) {
                return this.check(
                  (function (a, b = {}) {
                    return new f0({ type: "custom", check: "custom", fn: a, ...$(b) });
                  })(a, b),
                );
              },
              superRefine(a, b) {
                return this.check(
                  (function (a, b) {
                    var c;
                    let d, e;
                    return (
                      (c = (b) => (
                        (b.addIssue = (a) => {
                          "string" == typeof a
                            ? b.issues.push(az(a, b.value, d._zod.def))
                            : (a.fatal && (a.continue = !1),
                              a.code ?? (a.code = "custom"),
                              "input" in a || (a.input = b.value),
                              a.inst ?? (a.inst = d),
                              a.continue ?? (a.continue = !d._zod.def.abort),
                              b.issues.push(az(a)));
                        }),
                        a(b.value, b)
                      )),
                      ((e = new bX({ check: "custom", ...$(b) }))._zod.check = c),
                      (d = e)
                    );
                  })(a, b),
                );
              },
              overwrite(a) {
                return this.check(d6(a));
              },
              optional() {
                return fR(this);
              },
              exactOptional() {
                var a;
                return ((a = this), new fS({ type: "optional", innerType: a }));
              },
              nullable() {
                return fU(this);
              },
              nullish() {
                return fR(fU(this));
              },
              nonoptional(a) {
                var b, c;
                return (
                  (b = this),
                  (c = a),
                  new fX({ type: "nonoptional", innerType: b, ...ee.normalizeParams(c) })
                );
              },
              array() {
                return fG(this);
              },
              or(a) {
                return new fJ({ type: "union", options: [this, a], ...ee.normalizeParams(void 0) });
              },
              and(a) {
                var b;
                return ((b = this), new fK({ type: "intersection", left: b, right: a }));
              },
              transform(a) {
                return f$(this, new fP({ type: "transform", transform: a }));
              },
              default(a) {
                var b, c;
                return (
                  (b = this),
                  (c = a),
                  new fV({
                    type: "default",
                    innerType: b,
                    get defaultValue() {
                      return "function" == typeof c ? c() : eo.shallowClone(c);
                    },
                  })
                );
              },
              prefault(a) {
                var b, c;
                return (
                  (b = this),
                  (c = a),
                  new fW({
                    type: "prefault",
                    innerType: b,
                    get defaultValue() {
                      return "function" == typeof c ? c() : eo.shallowClone(c);
                    },
                  })
                );
              },
              catch(a) {
                var b, c;
                return (
                  (b = this),
                  new fY({
                    type: "catch",
                    innerType: b,
                    catchValue: "function" == typeof (c = a) ? c : d9.constantCatch(c),
                  })
                );
              },
              pipe(a) {
                return f$(this, a);
              },
              readonly() {
                var a;
                return ((a = this), new f_({ type: "readonly", innerType: a }));
              },
              describe(a) {
                let b = this.clone();
                return (dZ.add(b, { description: a }), b);
              },
              meta(...a) {
                if (0 === a.length) return dZ.get(this);
                let b = this.clone();
                return (dZ.add(b, a[0]), b);
              },
              isOptional() {
                return this.safeParse(void 0).success;
              },
              isNullable() {
                return this.safeParse(null).success;
              },
              apply(a, ...b) {
                return 0 === b.length ? a(this) : a(this, ...b);
              },
              get "~standard"() {
                return eb.hide(this, "~standard", {
                  ...cD(this),
                  jsonSchema: { input: eA(this, "input"), output: eA(this, "output") },
                });
              },
              set "~standard"(a) {
                ec.own(this, "~standard", a);
              },
              parse: function a(b, c) {
                return eW(this, b, c, { callee: a });
              },
              parseAsync: async function a(b, c) {
                return await eX(this, b, c, { callee: a });
              },
              safeParse(a, b) {
                return eY(this, a, b);
              },
              async safeParseAsync(a, b) {
                return eZ(this, a, b);
              },
              get spa() {
                return this?.safeParseAsync;
              },
              set spa(a) {
                ec.own(this, "spa", a);
              },
              validate(a, b) {
                let c = this._zod.bag.validator;
                if (void 0 !== c) {
                  if (c(a) !== cy) return !0;
                  if (!0 === c.definite && void 0 === b) return !1;
                }
                return (function (a, b, c) {
                  let d,
                    e = c ? { ...c, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 },
                    f = a._zod.bag.fallbackRun;
                  if (
                    (f
                      ? ((e[cz] = !0), (d = f({ value: b, issues: [] }, e)))
                      : (d = a._zod.run({ value: b, issues: [] }, e)),
                    d instanceof Promise)
                  )
                    throw new aV();
                  return 0 === d.issues.length;
                })(this, a, b);
              },
              validateAsync(a, b) {
                return (async (a, b, c) => {
                  let d = c ? { ...c, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 },
                    e = a._zod.run({ value: b, issues: [] }, d);
                  return (e instanceof Promise && (e = await e), 0 === e.issues.length);
                })(this, a, b);
              },
              encode: function a(b, c) {
                return e$(this, b, c, { callee: a });
              },
              decode: function a(b, c) {
                return e_(this, b, c, { callee: a });
              },
              encodeAsync: async function a(b, c) {
                return await e0(this, b, c, { callee: a });
              },
              decodeAsync: async function a(b, c) {
                return await e1(this, b, c, { callee: a });
              },
              safeEncode(a, b) {
                return e2(this, a, b);
              },
              safeDecode(a, b) {
                return e3(this, a, b);
              },
              async safeEncodeAsync(a, b) {
                return e4(this, a, b);
              },
              async safeDecodeAsync(a, b) {
                return e5(this, a, b);
              },
              toJSONSchema(a) {
                return (
                  (a, b = {}) =>
                  (c) => {
                    let d = eq({ ...c, processors: b });
                    return (es(a, d), eu(d, a), ez(d, a));
                  }
                )(
                  this,
                  {},
                )(a);
              },
              get description() {
                return dZ.get(this)?.description;
              },
              get _def() {
                return this._zod.def;
              },
            },
          ),
          e8 = aU(
            "_ZodString",
            (a, b) => {
              (cE.init(a, b),
                e7.init(a, b),
                (a._zod.processJSONSchema = (b, c, d) =>
                  ((a, b, c) => {
                    c.type = "string";
                    let {
                      minimum: d,
                      maximum: e,
                      format: f,
                      patterns: g,
                      contentEncoding: h,
                      laxFormat: i,
                    } = eM(a);
                    if (
                      ("number" == typeof d && (c.minLength = d),
                      "number" == typeof e && (c.maxLength = e),
                      f &&
                        ((c.format = eN[f] ?? f),
                        "" === c.format && delete c.format,
                        ("time" === f || i) && delete c.format),
                      h && (c.contentEncoding = h),
                      g && g.size > 0)
                    ) {
                      let a = [...g].map(eP);
                      1 === a.length
                        ? (c.pattern = a[0].source)
                        : a.length > 1 &&
                          (c.allOf = [
                            ...a.map((a) => ({
                              ...("draft-07" === b.target ||
                              "draft-04" === b.target ||
                              "openapi-3.0" === b.target
                                ? { type: "string" }
                                : {}),
                              pattern: a.source,
                            })),
                          ]);
                    }
                  })(a, b, c)));
            },
            ed.derived(
              {
                format: (a) => eM(a).format ?? null,
                minLength: (a) => eM(a).minimum ?? null,
                maxLength: (a) => eM(a).maximum ?? null,
              },
              {
                regex(...a) {
                  return this.check(
                    (function (a, b) {
                      return new cb({
                        check: "string_format",
                        format: "regex",
                        ...$(b),
                        pattern: a,
                      });
                    })(...a),
                  );
                },
                includes(...a) {
                  return this.check(
                    (function (a, b) {
                      return new ce({
                        check: "string_format",
                        format: "includes",
                        ...$(b),
                        includes: a,
                      });
                    })(...a),
                  );
                },
                startsWith(...a) {
                  return this.check(
                    (function (a, b) {
                      return new cf({
                        check: "string_format",
                        format: "starts_with",
                        ...$(b),
                        prefix: a,
                      });
                    })(...a),
                  );
                },
                endsWith(...a) {
                  return this.check(
                    (function (a, b) {
                      return new cg({
                        check: "string_format",
                        format: "ends_with",
                        ...$(b),
                        suffix: a,
                      });
                    })(...a),
                  );
                },
                min(...a) {
                  return this.check(d4(...a));
                },
                max(...a) {
                  return this.check(d3(...a));
                },
                length(...a) {
                  return this.check(d5(...a));
                },
                nonempty(...a) {
                  return this.check(d4(1, ...a));
                },
                lowercase(a) {
                  return this.check(
                    new cc({ check: "string_format", format: "lowercase", ...$(a) }),
                  );
                },
                uppercase(a) {
                  return this.check(
                    new cd({ check: "string_format", format: "uppercase", ...$(a) }),
                  );
                },
                trim() {
                  return this.check(d6((a) => a.trim()));
                },
                normalize(...a) {
                  return this.check(
                    (function (a) {
                      return d6((b) => b.normalize(a));
                    })(...a),
                  );
                },
                toLowerCase() {
                  return this.check(d6((a) => a.toLowerCase()));
                },
                toUpperCase() {
                  return this.check(d6((a) => a.toUpperCase()));
                },
                slugify() {
                  return this.check(d6((a) => O(a)));
                },
              },
            ),
          ),
          e9 = aU(
            "ZodString",
            (a, b) => {
              (cE.init(a, b), e8.init(a, b));
            },
            {
              email(a) {
                return this.check(
                  new fg({
                    type: "string",
                    format: "email",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              url(a) {
                return this.check(
                  new fj({
                    type: "string",
                    format: "url",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              jwt(a) {
                return this.check(
                  new fy({
                    type: "string",
                    format: "jwt",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              emoji(a) {
                return this.check(
                  new fk({
                    type: "string",
                    format: "emoji",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              guid(a) {
                return this.check(
                  new fh({
                    type: "string",
                    format: "guid",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              uuid(a) {
                return this.check(
                  new fi({
                    type: "string",
                    format: "uuid",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              uuidv4(a) {
                return this.check(
                  new fi({
                    type: "string",
                    format: "uuid",
                    check: "string_format",
                    abort: !1,
                    version: "v4",
                    ...$(a),
                  }),
                );
              },
              uuidv6(a) {
                return this.check(
                  new fi({
                    type: "string",
                    format: "uuid",
                    check: "string_format",
                    abort: !1,
                    version: "v6",
                    ...$(a),
                  }),
                );
              },
              uuidv7(a) {
                return this.check(
                  new fi({
                    type: "string",
                    format: "uuid",
                    check: "string_format",
                    abort: !1,
                    version: "v7",
                    ...$(a),
                  }),
                );
              },
              nanoid(a) {
                return this.check(
                  new fl({
                    type: "string",
                    format: "nanoid",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              cuid(a) {
                return this.check(
                  new fm({
                    type: "string",
                    format: "cuid",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              cuid2(a) {
                return this.check(
                  new fn({
                    type: "string",
                    format: "cuid2",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              ulid(a) {
                return this.check(
                  new fo({
                    type: "string",
                    format: "ulid",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              base64(a) {
                return this.check(
                  new fv({
                    type: "string",
                    format: "base64",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              base64url(a) {
                return this.check(
                  new fw({
                    type: "string",
                    format: "base64url",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              xid(a) {
                return this.check(
                  new fp({
                    type: "string",
                    format: "xid",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              ksuid(a) {
                return this.check(
                  new fq({
                    type: "string",
                    format: "ksuid",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              ipv4(a) {
                return this.check(
                  new fr({
                    type: "string",
                    format: "ipv4",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              ipv6(a) {
                return this.check(
                  new fs({
                    type: "string",
                    format: "ipv6",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              cidrv4(a) {
                return this.check(
                  new ft({
                    type: "string",
                    format: "cidrv4",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              cidrv6(a) {
                return this.check(
                  new fu({
                    type: "string",
                    format: "cidrv6",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              e164(a) {
                return this.check(
                  new fx({
                    type: "string",
                    format: "e164",
                    check: "string_format",
                    abort: !1,
                    ...$(a),
                  }),
                );
              },
              datetime(a) {
                return this.check(
                  new fc({
                    type: "string",
                    format: "datetime",
                    check: "string_format",
                    offset: !1,
                    local: !1,
                    precision: null,
                    ...$(a),
                  }),
                );
              },
              date(a) {
                return this.check(
                  new fd({ type: "string", format: "date", check: "string_format", ...$(a) }),
                );
              },
              time(a) {
                return this.check(
                  new fe({
                    type: "string",
                    format: "time",
                    check: "string_format",
                    precision: null,
                    ...$(a),
                  }),
                );
              },
              duration(a) {
                return this.check(
                  new ff({ type: "string", format: "duration", check: "string_format", ...$(a) }),
                );
              },
            },
          );
        function fa(a) {
          var b;
          return new e9(
            ((b = { type: "string", ...$(a) }).checks && (b.checks = [...b.checks]), b),
          );
        }
        let fb = aU("ZodStringFormat", (a, b) => {
            (cF.init(a, b), e8.init(a, b));
          }),
          fc = aU("ZodISODateTime", (a, b) => {
            (cU.init(a, b), fb.init(a, b));
          }),
          fd = aU("ZodISODate", (a, b) => {
            (cV.init(a, b), fb.init(a, b));
          }),
          fe = aU("ZodISOTime", (a, b) => {
            (cW.init(a, b), fb.init(a, b));
          }),
          ff = aU("ZodISODuration", (a, b) => {
            (cX.init(a, b), fb.init(a, b));
          }),
          fg = aU("ZodEmail", (a, b) => {
            (cI.init(a, b), fb.init(a, b));
          }),
          fh = aU("ZodGUID", (a, b) => {
            (cG.init(a, b), fb.init(a, b));
          }),
          fi = aU("ZodUUID", (a, b) => {
            (cH.init(a, b), fb.init(a, b));
          }),
          fj = aU("ZodURL", (a, b) => {
            (cM.init(a, b), fb.init(a, b));
          }),
          fk = aU("ZodEmoji", (a, b) => {
            (cN.init(a, b), fb.init(a, b));
          }),
          fl = aU("ZodNanoID", (a, b) => {
            (cO.init(a, b), fb.init(a, b));
          }),
          fm = aU("ZodCUID", (a, b) => {
            (cP.init(a, b), fb.init(a, b));
          }),
          fn = aU("ZodCUID2", (a, b) => {
            (cQ.init(a, b), fb.init(a, b));
          }),
          fo = aU("ZodULID", (a, b) => {
            (cR.init(a, b), fb.init(a, b));
          }),
          fp = aU("ZodXID", (a, b) => {
            (cS.init(a, b), fb.init(a, b));
          }),
          fq = aU("ZodKSUID", (a, b) => {
            (cT.init(a, b), fb.init(a, b));
          }),
          fr = aU("ZodIPv4", (a, b) => {
            (cY.init(a, b), fb.init(a, b));
          }),
          fs = aU("ZodIPv6", (a, b) => {
            (c_.init(a, b), fb.init(a, b));
          }),
          ft = aU("ZodCIDRv4", (a, b) => {
            (c0.init(a, b), fb.init(a, b));
          }),
          fu = aU("ZodCIDRv6", (a, b) => {
            (c1.init(a, b), fb.init(a, b));
          }),
          fv = aU("ZodBase64", (a, b) => {
            (c4.init(a, b), fb.init(a, b));
          }),
          fw = aU("ZodBase64URL", (a, b) => {
            (c6.init(a, b), fb.init(a, b));
          }),
          fx = aU("ZodE164", (a, b) => {
            (c7.init(a, b), fb.init(a, b));
          }),
          fy = aU("ZodJWT", (a, b) => {
            (c9.init(a, b), fb.init(a, b));
          }),
          fz = aU(
            "ZodNumber",
            (a, b) => {
              (da.init(a, b),
                e7.init(a, b),
                (a._zod.processJSONSchema = (b, c, d) =>
                  ((a, b, c, d) => {
                    let {
                      minimum: e,
                      maximum: f,
                      multipleOf: g,
                      exclusiveMaximum: h,
                      exclusiveMinimum: i,
                      isInt: j,
                    } = eM(a);
                    c.type = j ? "integer" : "number";
                    let k = "number" == typeof i && i >= (e ?? -1 / 0),
                      l = "number" == typeof h && h <= (f ?? 1 / 0),
                      m = "draft-04" === b.target || "openapi-3.0" === b.target;
                    if (
                      (k
                        ? m
                          ? ((c.minimum = i), (c.exclusiveMinimum = !0))
                          : (c.exclusiveMinimum = i)
                        : "number" == typeof e && (c.minimum = e),
                      l
                        ? m
                          ? ((c.maximum = h), (c.exclusiveMaximum = !0))
                          : (c.exclusiveMaximum = h)
                        : "number" == typeof f && (c.maximum = f),
                      g)
                    ) {
                      let e = new Set();
                      for (let f of g)
                        Number.isFinite(f) && 0 !== f
                          ? e.add(Math.abs(f))
                          : er(
                              a,
                              b,
                              c,
                              d,
                              `A multipleOf divisor of ${f} cannot be represented in JSON Schema`,
                            );
                      let [f, ...h] = e;
                      (void 0 !== f && (c.multipleOf = f),
                        h.length &&
                          (c.allOf = [...(c.allOf ?? []), ...h.map((a) => ({ multipleOf: a }))]));
                    }
                  })(a, b, c, d)),
                (a.isFinite = !0));
            },
            ed.derived(
              {
                minValue: (a) => {
                  let { minimum: b, exclusiveMinimum: c } = eM(a);
                  return Math.max(b ?? -1 / 0, c ?? -1 / 0);
                },
                maxValue: (a) => {
                  let { maximum: b, exclusiveMaximum: c } = eM(a);
                  return Math.min(b ?? 1 / 0, c ?? 1 / 0);
                },
                isInt: (a) => {
                  let { isInt: b, multipleOf: c } = eM(a);
                  return !!b || !!c?.some(Number.isSafeInteger);
                },
                format: (a) => eM(a).format ?? null,
              },
              {
                gt(a, b) {
                  return this.check(d0(a, b));
                },
                gte(a, b) {
                  return this.check(d1(a, b));
                },
                min(a, b) {
                  return this.check(d1(a, b));
                },
                lt(a, b) {
                  return this.check(d$(a, b));
                },
                lte(a, b) {
                  return this.check(d_(a, b));
                },
                max(a, b) {
                  return this.check(d_(a, b));
                },
                int(a) {
                  return this.check(fB(a));
                },
                safe(a) {
                  return this.check(fB(a));
                },
                positive(a) {
                  return this.check(d0(0, a));
                },
                nonnegative(a) {
                  return this.check(d1(0, a));
                },
                negative(a) {
                  return this.check(d$(0, a));
                },
                nonpositive(a) {
                  return this.check(d_(0, a));
                },
                multipleOf(a, b) {
                  return this.check(d2(a, b));
                },
                step(a, b) {
                  return this.check(d2(a, b));
                },
                finite() {
                  return this;
                },
              },
            ),
          ),
          fA = aU("ZodNumberFormat", (a, b) => {
            (db.init(a, b), fz.init(a, b));
          });
        function fB(a) {
          return new fA({
            type: "number",
            check: "number_format",
            abort: !1,
            format: "safeint",
            ...$(a),
          });
        }
        (a, b) => {
          (dc.init(a, b),
            e7.init(a, b),
            (a._zod.processJSONSchema = (b, c, d) => {
              er(a, b, c, d, "BigInt cannot be represented in JSON Schema");
            }));
        };
        let fC = aU("ZodUnknown", (a, b) => {
          (dd.init(a, b), e7.init(a, b), (a._zod.processJSONSchema = (a, b, c) => void 0));
        });
        function fD() {
          return new fC({ type: "unknown" });
        }
        let fE = aU("ZodNever", (a, b) => {
            (de.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (a, b, c) => {
                b.not = {};
              }));
          }),
          fF = aU(
            "ZodArray",
            (a, b) => {
              (e6(),
                dk.init(a, b),
                e7.init(a, b),
                (a._zod.processJSONSchema = (b, c, d) =>
                  ((a, b, c, d) => {
                    let e = a._zod.def,
                      { minimum: f, maximum: g } = eM(a);
                    ("number" == typeof f && (c.minItems = f),
                      "number" == typeof g && (c.maxItems = g),
                      (c.type = "array"),
                      (c.items = es(e.element, b, { ...d, path: [...d.path, "items"] })));
                  })(a, b, c, d)),
                (a.element = b.element));
            },
            {
              min(a, b) {
                return this.check(d4(a, b));
              },
              nonempty(a) {
                return this.check(d4(1, a));
              },
              max(a, b) {
                return this.check(d3(a, b));
              },
              length(a, b) {
                return this.check(d5(a, b));
              },
              unwrap() {
                return this.element;
              },
            },
          );
        function fG(a, b) {
          return new fF({ type: "array", element: a, ...$(b) });
        }
        let fH = aU(
          "ZodObject",
          (a, b) => {
            (e6(),
              dr.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) =>
                ((a, b, c, d) => {
                  let e = a._zod.def,
                    f = e.shape;
                  if (
                    Object.getOwnPropertySymbols(f).length &&
                    er(a, b, c, d, "Symbol keys cannot be represented in JSON Schema")
                  )
                    return;
                  for (let a in ((c.type = "object"), (c.properties = {}), f))
                    C(c.properties, a, es(f[a], b, { ...d, path: [...d.path, "properties", a] }));
                  let g = [];
                  for (let a of Object.keys(f)) {
                    let c = e.shape[a];
                    ("input" === b.io
                      ? void 0 ===
                        (function a(b) {
                          let c = b._zod.def;
                          return "pipe" === c.type && c.in._zod.traits.has("$ZodTransform")
                            ? a(c.out)
                            : "catch" === c.type
                              ? a(c.innerType)
                              : b._zod.optin;
                        })(c)
                      : void 0 === c._zod.optout) && g.push(a);
                  }
                  (g.length > 0 && (c.required = g),
                    e.catchall?._zod.def.type === "never"
                      ? (c.additionalProperties = !1)
                      : e.catchall
                        ? e.catchall &&
                          (c.additionalProperties = es(e.catchall, b, {
                            ...d,
                            path: [...d.path, "additionalProperties"],
                          }))
                        : "output" === b.io && (c.additionalProperties = !1));
                })(a, b, c, d)),
              ef.installLazyProp(a, "shape", (a) => a._zod.def.shape, !1));
          },
          {
            keyof() {
              return fM(Object.keys(this._zod.def.shape));
            },
            catchall(a) {
              return this.clone(ea.mergeDefs(this._zod.def, { catchall: a }));
            },
            passthrough() {
              return this.clone(ea.mergeDefs(this._zod.def, { catchall: fD() }));
            },
            loose() {
              return this.clone(ea.mergeDefs(this._zod.def, { catchall: fD() }));
            },
            strict() {
              return this.clone(
                ea.mergeDefs(this._zod.def, { catchall: new fE({ type: "never", ...$(void 0) }) }),
              );
            },
            strip() {
              return this.clone(ea.mergeDefs(this._zod.def, { catchall: void 0 }));
            },
            extend(a) {
              return eg.extend(this, a);
            },
            safeExtend(a) {
              return eh.safeExtend(this, a);
            },
            merge(a) {
              return ei.merge(this, a);
            },
            pick(a) {
              return ej.pick(this, a);
            },
            omit(a) {
              return ek.omit(this, a);
            },
            partial(...a) {
              return el.partial(fQ, this, a[0]);
            },
            exactPartial(...a) {
              return el.partial(fS, this, a[0], "exactPartial");
            },
            required(...a) {
              return em.required(fX, this, a[0]);
            },
          },
        );
        function fI(a, b) {
          return new fH({ type: "object", shape: a ?? {}, ...ee.normalizeParams(b) });
        }
        let fJ = aU("ZodUnion", (a, b) => {
            (dt.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                var e, f, g, h;
                let i, j, k;
                ((e = a),
                  (f = b),
                  (g = c),
                  (h = d),
                  (j = !1 === (i = e._zod.def).inclusive),
                  (k = i.options.map((a, b) =>
                    es(a, f, { ...h, path: [...h.path, j ? "oneOf" : "anyOf", b] }),
                  )),
                  void (j ? (g.oneOf = k) : (g.anyOf = k)));
              }),
              (a.options = b.options));
          }),
          fK = aU("ZodIntersection", (a, b) => {
            (dv.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                let e, f, g, h, i;
                ((f = es((e = a._zod.def).left, b, { ...d, path: [...d.path, "allOf", 0] })),
                  (g = es(e.right, b, { ...d, path: [...d.path, "allOf", 1] })),
                  (c.allOf = i =
                    [
                      ...((h = (a) => "allOf" in a && 1 === Object.keys(a).length)(f)
                        ? f.allOf
                        : [f]),
                      ...(h(g) ? g.allOf : [g]),
                    ]),
                  b.intersections.push(i));
              }));
          }),
          fL = aU("ZodEnum", (a, b) => {
            (dD.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) =>
                ((a, b) => {
                  let c = r(a._zod.def.entries);
                  if (0 === c.length) {
                    b.not = {};
                    return;
                  }
                  (c.every((a) => "number" == typeof a) && (b.type = "number"),
                    c.every((a) => "string" == typeof a) && (b.type = "string"),
                    (b.enum = c));
                })(a, c)),
              (a.enum = b.entries),
              (a.options = [...a._zod.values]));
            let c = new Set(Object.keys(b.entries));
            ((a.extract = (a, d) => {
              let e = {};
              for (let d of a)
                if (c.has(d)) e[d] = b.entries[d];
                else throw Error(`Key ${d} not found in enum`);
              return new fL({ ...b, checks: [], ...ee.normalizeParams(d), entries: e });
            }),
              (a.exclude = (a, d) => {
                let e = { ...b.entries };
                for (let b of a)
                  if (c.has(b)) delete e[b];
                  else throw Error(`Key ${b} not found in enum`);
                return new fL({ ...b, checks: [], ...ee.normalizeParams(d), entries: e });
              }));
          });
        function fM(a, b) {
          return new fL({
            type: "enum",
            entries: Array.isArray(a) ? Object.fromEntries(a.map((a) => [a, a])) : a,
            ...ee.normalizeParams(b),
          });
        }
        let fN = aU("ZodLiteral", (a, b) => {
          (dE.init(a, b),
            e7.init(a, b),
            (a._zod.processJSONSchema = (b, c, d) =>
              ((a, b, c, d) => {
                let e = a._zod.def;
                if (0 === e.values.length) {
                  c.not = {};
                  return;
                }
                let f = [];
                for (let g of e.values)
                  if (void 0 === g) {
                    if (er(a, b, c, d, "Literal `undefined` cannot be represented in JSON Schema"))
                      return;
                  } else if ("bigint" == typeof g) {
                    if (er(a, b, c, d, "BigInt literals cannot be represented in JSON Schema"))
                      return;
                    f.push(Number(g));
                  } else f.push(g);
                if (0 === f.length);
                else if (1 === f.length) {
                  let a = f[0];
                  ((c.type = null === a ? "null" : typeof a),
                    "draft-04" === b.target || "openapi-3.0" === b.target
                      ? (c.enum = [a])
                      : (c.const = a));
                } else
                  (f.every((a) => "number" == typeof a) && (c.type = "number"),
                    f.every((a) => "string" == typeof a) && (c.type = "string"),
                    f.every((a) => "boolean" == typeof a) && (c.type = "boolean"),
                    f.every((a) => null === a) && (c.type = "null"),
                    (c.enum = f));
              })(a, b, c, d)),
            (a.values = new Set(b.values)),
            Object.defineProperty(a, "value", {
              get() {
                if (b.values.length > 1)
                  throw Error(
                    "This schema contains multiple valid literal values. Use `.values` instead.",
                  );
                return b.values[0];
              },
            }));
        });
        function fO(a, b) {
          return new fN({
            type: "literal",
            values: Array.isArray(a) ? a : [a],
            ...ee.normalizeParams(b),
          });
        }
        let fP = aU("ZodTransform", (a, b) => {
            (e6(),
              dF.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                er(a, b, c, d, "Transforms cannot be represented in JSON Schema");
              }),
              (a._zod.parse = (c, d) => {
                if ("backward" === d.direction) throw new aW(a.constructor.name);
                c.addIssue = (d) => {
                  "string" == typeof d
                    ? c.issues.push(en.issue(d, c.value, b))
                    : (d.fatal && (d.continue = !1),
                      d.code ?? (d.code = "custom"),
                      "input" in d || (d.input = c.value),
                      d.inst ?? (d.inst = a),
                      c.issues.push(en.issue(d)));
                };
                let e = b.transform(c.value, c);
                return e instanceof Promise
                  ? e.then((a) => ((c.value = a), c))
                  : ((c.value = e), c);
              }));
          }),
          fQ = aU("ZodOptional", (a, b) => {
            (dH.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => eS(a, b, c, d)),
              (a.unwrap = () => a._zod.def.innerType));
          });
        function fR(a) {
          return new fQ({ type: "optional", innerType: a });
        }
        let fS = aU("ZodExactOptional", (a, b) => {
            (dI.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => eS(a, b, c, d)),
              (a.unwrap = () => a._zod.def.innerType));
          }),
          fT = aU("ZodNullable", (a, b) => {
            (dJ.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                let e, f, g;
                ((f = es((e = a._zod.def).innerType, b, d)),
                  (g = b.seen.get(a)),
                  "openapi-3.0" === b.target
                    ? ((g.ref = e.innerType), (c.nullable = !0))
                    : (c.anyOf = [f, { type: "null" }]));
              }),
              (a.unwrap = () => a._zod.def.innerType));
          });
        function fU(a) {
          return new fT({ type: "nullable", innerType: a });
        }
        let fV = aU("ZodDefault", (a, b) => {
            (dK.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                let e, f;
                (es((e = a._zod.def).innerType, b, d),
                  (b.seen.get(a).ref = e.innerType),
                  (f = eR(e.defaultValue, a, b, c, d)) !== eQ && (c.default = f));
              }),
              (a.unwrap = () => a._zod.def.innerType),
              (a.removeDefault = a.unwrap));
          }),
          fW = aU("ZodPrefault", (a, b) => {
            (dM.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) =>
                ((a, b, c, d) => {
                  let e = a._zod.def;
                  if ((es(e.innerType, b, d), (b.seen.get(a).ref = e.innerType), "input" !== b.io))
                    return;
                  let f = eR(e.defaultValue, a, b, c, d);
                  f !== eQ && (c._prefault = f);
                })(a, b, c, d)),
              (a.unwrap = () => a._zod.def.innerType));
          }),
          fX = aU("ZodNonOptional", (a, b) => {
            (dN.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                let e;
                (es((e = a._zod.def).innerType, b, d), (b.seen.get(a).ref = e.innerType));
              }),
              (a.unwrap = () => a._zod.def.innerType));
          }),
          fY = aU("ZodCatch", (a, b) => {
            (dQ.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) =>
                ((a, b, c, d) => {
                  let e,
                    f = a._zod.def;
                  (es(f.innerType, b, d), (b.seen.get(a).ref = f.innerType));
                  try {
                    e = f.catchValue(void 0);
                  } catch {
                    er(a, b, c, d, "Dynamic catch values are not supported in JSON Schema");
                    return;
                  }
                  c.default = e;
                })(a, b, c, d)),
              (a.unwrap = () => a._zod.def.innerType),
              (a.removeCatch = a.unwrap));
          }),
          fZ = aU("ZodPipe", (a, b) => {
            (dR.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                let e, f, g;
                ((f = (e = a._zod.def).in._zod.traits.has("$ZodTransform")),
                  es((g = "input" === b.io ? (f ? e.out : e.in) : e.out), b, d),
                  (b.seen.get(a).ref = g));
              }),
              (a.in = b.in),
              (a.out = b.out));
          });
        function f$(a, b) {
          return new fZ({ type: "pipe", in: a, out: b });
        }
        let f_ = aU("ZodReadonly", (a, b) => {
            (dV.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                let e;
                (es((e = a._zod.def).innerType, b, d),
                  (b.seen.get(a).ref = e.innerType),
                  (c.readOnly = !0));
              }),
              (a.unwrap = () => a._zod.def.innerType));
          }),
          f0 = aU("ZodCustom", (a, b) => {
            (dX.init(a, b),
              e7.init(a, b),
              (a._zod.processJSONSchema = (b, c, d) => {
                er(a, b, c, d, "Custom types cannot be represented in JSON Schema");
              }));
          });
        (a.s(
          ["array", 0, fG, "enum", 0, fM, "literal", 0, fO, "object", 0, fI, "string", 0, fa],
          7855,
        ),
          a.i(7855),
          a.s([], 85648),
          a.i(85648),
          a.i(15874),
          a.s([], 48804),
          a.i(48804),
          a.s([], 63203),
          a.i(63203),
          a.s(
            ["array", 0, fG, "enum", 0, fM, "literal", 0, fO, "object", 0, fI, "string", 0, fa],
            62810,
          ));
        var f1 = a.i(62810);
        a.s(["z", 0, f1], 71724);
      },
      5954,
      (a) => {
        var b = a.i(62810);
        a.s(["z", 0, b]);
      },
    ];
  })(),
  66680,
  (a, b, c) => {
    b.exports = a.x("node:crypto", () => require("node:crypto"));
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1yw1g6_f59lna._.js.map
