# Vercel deployment

## 1. Prepare the project

1. Review the supplied portfolio copy, project links and development notes in `lib/brand-config.ts` and `lib/content.ts`.
2. Confirm `deepaknishad.com` is connected and matches `app/layout.tsx`, `app/sitemap.ts` and `app/robots.ts`.
3. Confirm the email, phone and WhatsApp links in `lib/brand-config.ts`.
4. Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`.

## 2. Configure Vercel

1. Push the project to GitHub, GitLab or Bitbucket.
2. Import it from the Vercel dashboard. The Next.js framework preset and default build command (`next build`) are detected automatically.
3. Add production environment variables from `.env.example`:
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
   - `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
   - `ANTHROPIC_API_KEY` (optional; enables the AI assistant)
4. Configure the Resend sender domain and verify a contact-form delivery in the production deployment.
5. Add and verify the production domain in Vercel, then redeploy.

The contact and assistant APIs fail closed in production if Upstash rate-limit credentials are absent. Email and assistant functionality return explicit configuration errors until their provider credentials are present.

## 3. Verify after deploy

- `/`, `/work`, `/work/whatsapp-bulk-messaging-saas`, `/services/full-stack-web-development`, `/blog`, `/contact`, `/privacy` and `/terms`.
- Generated `/sitemap.xml`, `/robots.txt` and `/opengraph-image`.
- Contact form invalid input, successful delivery, missing provider setup and rate-limit response.
- Assistant streaming and missing-key behavior.
- Dark and light themes, mobile navigation, keyboard focus and reduced-motion mode.
- Content Security Policy and other security headers.
- Lighthouse and the performance checklist in `PERFORMANCE.md`.

## 4. Optional production services

The portfolio content comes from typed local data in `lib/content.ts`; no CMS account is required to deploy. Add a CMS only if live editorial updates are needed. Add Sentry only after a DSN and a reviewed data-handling policy are available. Analytics and ambient audio are not enabled in this build.
