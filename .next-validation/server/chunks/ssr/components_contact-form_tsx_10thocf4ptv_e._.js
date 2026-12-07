module.exports = [
  97611,
  (a) => {
    "use strict";
    var b = a.i(87924),
      c = a.i(72131);
    let d = [
      { value: "5-10k", label: "$5–10k" },
      { value: "10-25k", label: "$10–25k" },
      { value: "25-50k", label: "$25–50k" },
      { value: "50k+", label: "$50k+" },
    ];
    a.s([
      "ContactForm",
      0,
      function () {
        let [a, e] = (0, c.useState)(1),
          [f, g] = (0, c.useState)({ kind: "idle", message: "" });
        return (0, b.jsxs)("form", {
          className: "contact-form",
          onSubmit: async function (b) {
            b.preventDefault();
            let c = b.currentTarget,
              f = new FormData(c);
            g({ kind: "sending", message: "Sending your note..." });
            try {
              let b = await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    name: f.get("name"),
                    email: f.get("email"),
                    project: f.get("project"),
                    budget: d[a].value,
                    website: f.get("website"),
                  }),
                }),
                h = await b.json();
              if (!b.ok) throw Error(h.message ?? "We couldn't send that just now.");
              (g({
                kind: "success",
                message: "Lovely. Your note is on its way — we’ll be in touch soon.",
              }),
                c.reset(),
                e(1));
            } catch (a) {
              g({
                kind: "error",
                message:
                  a instanceof Error
                    ? a.message
                    : "Something went wrong. Please email hello@perfectweb.dev.",
              });
            }
          },
          children: [
            (0, b.jsxs)("div", {
              className: "form-row",
              children: [
                (0, b.jsxs)("label", {
                  children: [
                    (0, b.jsx)("span", { children: "Your name" }),
                    (0, b.jsx)("input", {
                      name: "name",
                      autoComplete: "name",
                      required: !0,
                      minLength: 2,
                      maxLength: 100,
                      placeholder: "What should we call you?",
                    }),
                  ],
                }),
                (0, b.jsxs)("label", {
                  children: [
                    (0, b.jsx)("span", { children: "Email address" }),
                    (0, b.jsx)("input", {
                      name: "email",
                      type: "email",
                      autoComplete: "email",
                      required: !0,
                      maxLength: 254,
                      placeholder: "you@somewhere.com",
                    }),
                  ],
                }),
              ],
            }),
            (0, b.jsxs)("label", {
              children: [
                (0, b.jsx)("span", { children: "A little about your project" }),
                (0, b.jsx)("textarea", {
                  name: "project",
                  required: !0,
                  minLength: 10,
                  maxLength: 3e3,
                  rows: 3,
                  placeholder: "The big idea, the tricky bit, the thing you're excited about...",
                }),
              ],
            }),
            (0, b.jsxs)("label", {
              className: "budget-label",
              children: [
                (0, b.jsx)("span", { children: "Where are you thinking for investment?" }),
                (0, b.jsx)("span", {
                  className: "budget-selected",
                  "aria-live": "polite",
                  children: d[a].label,
                }),
              ],
            }),
            (0, b.jsx)("input", {
              className: "budget-range",
              type: "range",
              min: "0",
              max: d.length - 1,
              step: "1",
              value: a,
              "aria-label": "Project budget range",
              "aria-valuetext": d[a].label,
              onChange: (a) => e(Number(a.target.value)),
            }),
            (0, b.jsx)("div", {
              className: "budget-ticks",
              "aria-hidden": "true",
              children: d.map((a) => (0, b.jsx)("span", { children: a.label }, a.value)),
            }),
            (0, b.jsxs)("label", {
              className: "honeypot",
              "aria-hidden": "true",
              tabIndex: -1,
              children: [
                (0, b.jsx)("span", { children: "Website" }),
                (0, b.jsx)("input", { name: "website", tabIndex: -1, autoComplete: "off" }),
              ],
            }),
            (0, b.jsxs)("div", {
              className: "form-submit-row",
              children: [
                (0, b.jsxs)("button", {
                  className: "button button-light",
                  type: "submit",
                  disabled: "sending" === f.kind,
                  children: [
                    "sending" === f.kind ? "Sending..." : "Send your note",
                    " ",
                    (0, b.jsx)("span", { "aria-hidden": "true", children: "↗" }),
                  ],
                }),
                (0, b.jsx)("p", {
                  className: `form-status form-status-${f.kind}`,
                  role: "status",
                  "aria-live": "polite",
                  children: f.message,
                }),
              ],
            }),
            (0, b.jsx)("p", {
              className: "form-privacy",
              children: "Your details stay with us. No spam, no fuss.",
            }),
          ],
        });
      },
    ]);
  },
];

//# sourceMappingURL=components_contact-form_tsx_10thocf4ptv_e._.js.map
