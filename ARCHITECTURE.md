# Architecture

## Runtime

- `client/`: Vite, React 19, strict TypeScript and Tailwind CSS.
- `shared/`: typed brand, profile, project and service content shared by client code.
- `server/`: Express 5, Zod, MongoDB/Mongoose and HTTP-only JWT cookie authentication.
- `client/src/canvas/`: React Three Fiber scene and GPU tier fallbacks.
- `client/src/components/`: portfolio sections, route shells, forms, dialogs and navigation.

## Routing

The active Vite router in `client/src/app.tsx` serves `/`, `/about`, `/services`, `/work`, `/work/:slug`, `/contact`, `/resume`, `/privacy`, `/admin`, and a branded 404. Vite rewrites unknown paths to `index.html` during deployment.

Public routes use real semantic DOM content. `/admin` is handled separately and uses the protected API.

## Data flow

- Static content comes from `shared/src/`.
- Project cards read the local typed list immediately, then refresh from `/api/projects` using stale-while-revalidate behavior.
- Contact submissions validate in the browser and again on `POST /api/contact`.
- The API stores enquiries in MongoDB, sends optional SMTP notifications and applies a 15-minute rate limit.
- Admin routes require an HTTP-only cookie backed by JWT.

## Motion and rendering

Lenis feeds GSAP ScrollTrigger and R3F through a shared ticker. R3F uses demand-frame rendering. Reduced motion, Save-Data, low memory, low hardware concurrency and unsupported WebGL disable the 3D canvas. GPU tiers reduce DPR and particle count.
