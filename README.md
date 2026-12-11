# Perfect web dev — Deepak Nishad

A dark, scroll-driven portfolio for Deepak Nishad, built as a React 19 + Vite frontend and an Express + MongoDB API. The page has a continuously scrolling 3D world, accessible DOM content, reduced-motion and low-GPU fallbacks, a validated contact form, and a cookie-authenticated project/message admin.

## Requirements

- Node.js 22.12 or newer
- npm 10 or newer
- MongoDB locally or a MongoDB Atlas connection string for API persistence

## Install and run

From the project root:

```powershell
npm.cmd run setup
npm.cmd run dev
```

Open `http://127.0.0.1:5173`. The Vite client and Express API start together; Vite proxies `/api` requests to `http://127.0.0.1:4000`. The portfolio and 3D scenes work without MongoDB, but contact submissions and admin data need a connected database.

If PowerShell blocks the `npm` shim, use `npm.cmd` as shown. To install or run either package separately:

```powershell
npm.cmd --prefix client install
npm.cmd --prefix server install
npm.cmd --prefix client run dev
npm.cmd --prefix server run dev
```

## Configure the API

Copy `server/.env.example` to `server/.env`. The local MongoDB URI is configured by default. Configure these values before production:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `CLIENT_ORIGIN` | Exact public frontend origin; used by CORS and admin-origin checks |
| `JWT_SECRET` | Random secret of at least 32 characters for admin sessions |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Initial admin credentials; password must be at least 12 characters |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM` | Optional Nodemailer transport |
| `CONTACT_TO_EMAIL` | Inbox for contact notifications |

Set SMTP fields together. Without SMTP, valid contact requests are still stored in MongoDB and the form reports that email notification is not configured. Do not expose server variables in the browser or commit `server/.env`.

Seed the eight provided projects and create/update the protected admin account:

```powershell
npm.cmd run seed
npm.cmd run create-admin
```

Set `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` in `server/.env` before running the second command. Visit `/admin` to sign in, manage project details, and review contact messages. Admin sessions use an HTTP-only, same-site cookie; there is no public registration endpoint.

## Commands

| Command | Description |
| --- | --- |
| `npm.cmd run dev` | Run Vite and Express together |
| `npm.cmd run build` | Build the Vite site and compile the API |
| `npm.cmd run typecheck` | Strict TypeScript checks for both packages |
| `npm.cmd run lint` | Lint both packages |
| `npm.cmd test` | Run the focused contact-schema tests |
| `npm.cmd run responsive:audit` | Check route, layout, and menu behavior across the viewport matrix |
| `npm.cmd run seed` | Upsert the supplied eight projects into MongoDB |
| `npm.cmd run create-admin` | Hash and upsert the configured admin account |
| `npm.cmd run resume` | Generate `client/public/Deepak-Nishad-Resume.pdf` |

## Customize

- Brand, contact links, SEO copy and color palette: `shared/src/brand.ts`
- Biography, education and skill groups: `shared/src/profile.ts`
- Project content and public URLs: `shared/src/projects.ts`
- Service copy: `shared/src/services.ts`
- DOM sections and project previews: `client/src/components/home-page.tsx`
- Shader particles, camera path and 3D objects: `client/src/canvas/experience-canvas.tsx` and `client/src/shaders/`
- Global styles and theme variants: `client/src/styles.css`

The project gallery textures are procedural representations, not screenshots of client sites. Replace those textures with approved WebP/AVIF project images when you have them. The 3D scene requires WebGL2; reduced-motion preferences and browsers without WebGL receive a lightweight CSS fallback. Low-tier WebGL devices keep a simplified 3D scene while all portfolio content remains in semantic HTML.

## Public routes

- `/` — portfolio homepage
- `/about` — biography and education
- `/services` — offer groups and process
- `/work` — project index
- `/work/:slug` — case-study route
- `/contact` — enquiry form and direct contact actions
- `/resume` — HTML resume with PDF download
- `/privacy` — privacy notice
- `/admin` — private project and message administration

## Deployment

### Frontend: Vercel

1. Import the repository and set the Vercel root directory to `client`.
2. Use `npm run build` as the build command and `dist` as the output directory.
3. Keep npm lifecycle scripts enabled: the client `postinstall` installs Playwright Chromium, which the build uses to prerender routes and generate PNG Open Graph images. `client/vercel.json` installs Chromium's native libraries in Vercel's Amazon Linux build image before npm dependencies.
4. Set `VITE_API_BASE_URL` to the public Express API origin, for example `https://api.example.com`.
5. Confirm the domain and HTTPS, then verify the sitemap, robots file, Open Graph image, and contact form.

`client/vercel.json` adds SPA route fallback and security headers. Adjust `connect-src` in its CSP to the exact API hostname before launch rather than leaving the broad HTTPS source.

### Backend: Render or Railway

1. Create a Node service with root directory `server` and Node.js 22.12 or newer.
2. Build with `npm install && npm run build`; start with `npm start`.
3. Add the production `MONGODB_URI`, `CLIENT_ORIGIN`, `JWT_SECRET`, admin credentials, and SMTP settings in the host's secret manager.
4. Run `npm run seed` and `npm run create-admin` from the server service after deployment.
5. Test `GET /api/health`, a real contact submission, sign-in, project editing, and message review.

Use a managed MongoDB Atlas database with network access limited to the deployed service. Use HTTPS on both frontend and API; set the frontend origin exactly (no trailing slash). Configure SMTP credentials privately, rotate the initial admin password, and never publish `.env` files.

## Release checks

See [PERFORMANCE.md](./PERFORMANCE.md) for the performance, accessibility, production configuration, and deployment verification checklist. Lighthouse targets are goals, not claimed measurements; record the actual production run before launch.
