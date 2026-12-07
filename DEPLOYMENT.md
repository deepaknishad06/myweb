# Vercel deployment

## Deploy the frontend

The Vercel project must use the Vite frontend in `client/`, not the repository root. The root scripts build both the frontend and API and are intended for local development and checks.

1. Import the repository in Vercel.
2. In **Project Settings → Build and Deployment**, set:
   - **Root Directory:** `client`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
3. Set `VITE_API_BASE_URL` to the public URL of the deployed Express API. Leave it unset only if the frontend should use same-origin `/api` requests.
4. Deploy the production branch. For pull requests, connect the Git repository and Vercel will create a Preview Deployment for each PR.

Vercel installs dependencies from `client/package-lock.json`. Do not use the repository-root `npm run build` as the Vercel build command; it invokes both package builds and will not install the frontend's dependencies when the project root is configured incorrectly.

`client/vercel.json` configures SPA route fallback and security headers. Adjust its Content Security Policy `connect-src` to allow the exact API hostname used by `VITE_API_BASE_URL`.

## Deploy the API

Deploy `server/` separately to Render, Railway, or another Node.js host:

1. Set the service root directory to `server`.
2. Build with `npm install && npm run build`; start with `npm start`.
3. Set `MONGODB_URI`, `CLIENT_ORIGIN`, `JWT_SECRET`, admin credentials, and any SMTP settings in the host's secret manager. Set `CLIENT_ORIGIN` to the deployed frontend origin.
4. Run `npm run seed` and `npm run create-admin` after deployment if needed.
5. Verify `GET /api/health`, contact submission, sign-in, project editing, and message review.

Use a managed MongoDB Atlas database with network access limited to the deployed service. Use HTTPS for both the frontend and API, rotate the initial admin password, and never publish `.env` files.
