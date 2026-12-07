# Responsive portfolio audit

## Result

The Playwright responsive audit passed on December 6, 2026: **56 route/viewport checks, zero findings**. Run it from the project root with:

```powershell
npm.cmd run responsive:audit
```

The audit visits `/`, `/work`, `/admin`, and a not-found route at 14 viewport sizes, checks horizontal overflow and browser errors, and captures the home page. It also tests the mobile menu's focus trap, Escape handling and focus return, anchor navigation, backdrop dismissal, and closing when the viewport crosses the menu breakpoint. Only the expected unauthenticated `401` responses from `/api/admin/` are excluded from console-error reporting; page errors and all other console errors remain findings.

At widths from 320 to 430 pixels and in 844×390 landscape, the hero heading, supporting copy, and all three actions fit in the viewport. The compact header contact action is visible through the phone and tablet menu range (up to 1023 pixels). The audit confirms no horizontal overflow across the tested routes.

## Responsive changes

- The compact menu now covers widths through 1023 pixels, including 768- and 820-pixel tablets.
- The compact header keeps a contact action visible down to 320 pixels; the narrowest header simplifies its brand lockup to avoid wrapping.
- Phone and tablet layouts use fluid type, safe-area-aware spacing, minimum 44-pixel controls, and responsive form, dialog, footer, and project layouts.
- Floating sound and terminal controls are hidden in short landscape viewports to prevent them covering hero actions. Decorative hero-bottom labels are omitted in compact (up to 1023-pixel) layouts.
- Reduced-motion and low-capacity rendering continue to favor readable DOM content and a lightweight fallback.

## Captures

The screenshot folders contain the before/after viewport captures and their machine-readable matrices:

- Phone: [before 320×640](./responsive-screenshots/before/320x640.png), [after 320×640](./responsive-screenshots/after/320x640.png), [after 360×640](./responsive-screenshots/after/compact-360x640.png), [after 390×844](./responsive-screenshots/after/390x844.png).
- Short landscape: [before 844×390](./responsive-screenshots/before/landscape-844x390.png), [after 844×390](./responsive-screenshots/after/landscape-844x390.png).
- Desktop: [before 1366×768](./responsive-screenshots/before/1366x768.png), [after 1366×768](./responsive-screenshots/after/1366x768.png), [before 1920×1080](./responsive-screenshots/before/1920x1080.png), [after 1920×1080](./responsive-screenshots/after/1920x1080.png).
- Results: [before matrix](./responsive-screenshots/before/matrix-results.json), [after matrix](./responsive-screenshots/after/matrix-results.json).

The saved headless after-captures show the lightweight CSS fallback rather than the WebGL scene, so they validate DOM layout and should not be used to compare 3D rendering quality. The existing 1366×768 desktop hero actions also remain below the initial viewport, as they did in the before-capture; this desktop first-fold behavior was left unchanged to preserve the approved desktop composition.

The production build succeeds, but Vite reports large chunks: the entry chunk is 558 KB uncompressed (186 KB gzip), `experience-runtime` is 996 KB, and `experience-canvas` is 2.40 MB. The 3D chunks are separate from the entry chunk; their transfer and execution cost still needs profiling and optimization before making performance claims.

## Limits

This is a Chromium responsive and interaction audit, not a Lighthouse run or a physical-device certification. No Lighthouse scores, Core Web Vitals, GPU frame rates, screen-reader results, or Safari-specific behavior are claimed. Complete the open release checks in [PERFORMANCE.md](../PERFORMANCE.md) on representative devices and the deployed production build.
