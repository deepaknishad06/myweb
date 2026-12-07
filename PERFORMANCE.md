# Release checklist

## Status

This checklist is a measurement plan, not a Lighthouse report. Run the checks against a production build on a representative mobile device before publishing results or making performance claims.

## Performance and rendering

- [ ] Run `npm.cmd run responsive:audit` after layout changes; see [the latest viewport report](./docs/responsive-audit.md) and saved captures under `docs/responsive-screenshots/`.
- [ ] Record Lighthouse mobile Performance, Accessibility, Best Practices, and SEO scores.
- [ ] Confirm LCP under 2.0 seconds, CLS under 0.05, and INP under 200 ms on the deployed site.
- [ ] Measure compressed initial JS and ensure the lazy 3D route is not required for readable portfolio content.
- [ ] Verify `ExperienceCanvas` and Rapier are loaded only after GPU detection; test WebGL unavailable, low-tier simplified rendering, hidden-tab, and reduced-motion behavior.
- [ ] Confirm the shared GSAP ticker drives Lenis and R3F, with no second animation loop.
- [ ] Profile high, medium, and low tiers; check frame time, memory, and GPU load on a mid-range phone.
- [ ] Confirm device-pixel ratio is capped at 2 and the fallback stays legible without WebGL.
- [ ] Recheck 3D materials, generated canvas textures, and geometries are disposed when the scene unmounts.
- [ ] Check the actual initial payload after every dependency or shader change.

## Accessibility

- [ ] Navigate the entire site using only a keyboard; verify visible focus and that skill tiles can be keyboard-thrown.
- [x] Responsive Playwright audit: menu open/close, focus return, focus containment, backdrop/anchor behavior, and resize dismissal pass in Chromium.
- [ ] Use a screen reader to verify section headings, project dialogs, contact status, menu state, form errors, and terminal labels.
- [ ] Verify the skip link, semantic page content, contrast, dialog focus management, reduced motion, and zoom at 200%.
- [ ] Confirm the custom cursor never replaces the native cursor on touch devices or blocks pointer input.
- [ ] Submit invalid, valid, and rate-limited contact requests and verify announced status messages.

## SEO and content

- [ ] Validate title, description, canonical, Open Graph metadata, JSON-LD, `sitemap.xml`, and `robots.txt`.
- [ ] Confirm the Open Graph image resolves at the production domain.
- [ ] Confirm the eight project links and contact details are current and intentionally public.
- [ ] Check that the generated PDF resume downloads and its contact and experience details are accurate.
- [ ] Check every route, including `/admin` and the client-side 404, after deployment rewrites.

## API and deployment

- [ ] Confirm `GET /api/health`, `/api/projects`, and contact validation on the deployed API.
- [ ] Confirm MongoDB is reachable, project seeds are present, admin sign-in and cookie flags are correct, and invalid origins are rejected.
- [ ] Verify contact rate limits, email notification, stored-message fallback, logout, and admin message review.
- [ ] Keep `.env`, SMTP credentials, JWT secret, and admin password in server-side secret storage.
- [ ] Restrict the production CSP `connect-src` to the actual API origin.
- [ ] Check backend logs for unexpected errors and verify no secrets or contact contents are exposed to browser logs.
