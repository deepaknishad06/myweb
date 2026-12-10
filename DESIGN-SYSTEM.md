# Design System

## Neutral scale

The theme exposes neutral tokens `--neutral-0` through `--neutral-10`. Dark and light themes define independent values rather than inverting one palette.

## Accent palette

- Electric blue: `--accent-5`, `--accent-7`
- Violet: `--violet-5`
- Success: `--success`
- Warning: `--warning`
- Danger: `--danger`

Use accent colors for actions and active states sparingly. Neutral surfaces carry most of the interface.

## Typography

- Display: Space Grotesk Variable
- Body: Inter Variable
- Monospace labels: JetBrains Mono

Large headings use tight negative tracking. Body copy uses a 1.65–1.9 line height and a maximum readable measure of about 65 characters.

## Layout

Use a 12-column mental model, the `--gutter` responsive spacing variable, section padding of `clamp(80px,12vw,180px)`, one-pixel hairline borders and `--elevation-low`/`--elevation-high`.

## Motion

- Fast: `--duration-fast` 120 ms
- Base: `--duration-base` 240 ms
- Slow: `--duration-slow` 480 ms
- Standard easing: `--ease-standard`

Animate only transform and opacity. Respect `prefers-reduced-motion` and avoid motion on coarse pointers.
