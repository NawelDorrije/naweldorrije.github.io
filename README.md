# Nawel Dorrije — Cloud & DevOps Portfolio

[![CI / Deploy](https://github.com/NawelDorrije/naweldorrije.github.io/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/NawelDorrije/naweldorrije.github.io/actions/workflows/deploy.yml)

Personal portfolio of **Nawel Dorrije**, final-year Cloud Computing (ARCTIC) engineering student at ESPRIT, open to a six-month PFE internship from January 2027.

🌐 **https://naweldorrije.github.io** · bilingual EN / FR · light & dark themes

---

## Contents

- [Tech stack](#tech-stack)
- [Run locally](#run-locally)
- [Project structure](#project-structure)
- [Editing the content](#editing-the-content)
- [Contact form (Formspree)](#contact-form-formspree)
- [Visitor analytics (GoatCounter)](#visitor-analytics-goatcounter)
- [CI/CD pipeline](#cicd-pipeline)
- [Deployment, redeploy and rollback](#deployment-redeploy-and-rollback)
- [SEO and Google Search Console](#seo-and-google-search-console)
- [Security and privacy](#security-and-privacy)

## Tech stack

| Area | Choice | Why |
| --- | --- | --- |
| Build | Vite 7 | Fast dev server, small static output for GitHub Pages |
| UI | React 19 + TypeScript (strict) | Typed content and components |
| Styles | Plain CSS with design tokens | No runtime, full control, small bundle |
| Icons | `simple-icons` (official brand logos, CC0) + `lucide-react` | Named imports, tree-shaken |
| Fonts | Self-hosted with Fontsource (Inter, Space Grotesk, IBM Plex Mono) | No third-party font requests |
| Tests | Vitest + Testing Library + happy-dom | Unit and integration tests |
| Quality | ESLint 9 (typescript-eslint, react-hooks) | Lint in CI |
| Hosting | GitHub Pages via GitHub Actions | Free, HTTPS |

## Run locally

Requires **Node.js ≥ 20.19** (see `.nvmrc`).

```bash
npm ci              # install exact dependency versions
npm run dev         # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Unit tests (`npm run test:watch` for watch mode) |
| `npm run check` | Lint + typecheck + tests + build — run before every commit |
| `npm run assets` | Regenerate portrait variants, favicons and credential badges |
| `npm run render` | Regenerate the public CV PDF and the Open Graph image |
| `npm run sync:github` | Refresh public repository metadata (last push date) |

## Project structure

```
├── .github/workflows/deploy.yml   CI (lint, typecheck, test, build) + gated Pages deploy
├── public/                        Static files copied as-is (images, CV, favicons, robots, sitemap, 404)
├── scripts/
│   ├── build-assets.mjs           Photo → WebP variants, favicons, badges (sharp)
│   ├── render-documents.mjs       CV PDF + OG image from HTML (local Chromium)
│   ├── sync-github.mjs            Public repo metadata → src/content/github.generated.json
│   └── documents/                 HTML sources of the CV and the OG image
├── src/
│   ├── config/site.ts             Links, e-mail, Formspree ID, GoatCounter code (all public)
│   ├── content/                   All texts, EN + FR — edit here, not in components
│   ├── components/                Sections (Hero, Skills, Projects, …) and diagrams
│   ├── i18n/                      Language context (preference stored in localStorage)
│   ├── lib/                       Theme, analytics, contact validation, helpers
│   ├── styles/                    tokens.css (palette, fonts) + main.css
│   └── test/                      Vitest suites
└── resources/                     PRIVATE originals (raw photo, original CV) — git-ignored
```

## Editing the content

All visible text lives in `src/content/`. Every text has an English (`en`) and a French (`fr`) value; the tests fail if one is missing.

| To change… | Edit |
| --- | --- |
| About text, quick facts, technologies around the photo | `src/content/profile.ts` |
| Interface labels (menu, buttons, form, messages) | `src/content/ui.ts` |
| Skills by domain | `src/content/skills.ts` — technologies come from `src/content/tech.ts` |
| Projects / case studies | `src/content/projects.ts` |
| Experience | `src/content/experience.ts` |
| Education | `src/content/education.ts` |
| Certifications and training | `src/content/credentials.ts` |
| E-mail, GitHub, LinkedIn, CV path | `src/config/site.ts` |

**Skills ↔ projects:** the "Used in" links under each skill are computed from the `stack` of projects and experiences (`src/lib/usage.ts`). To link a technology to a project, add it to that project's `stack` — never edit the links by hand.

**Add a project:** append an entry to `projects` in `src/content/projects.ts` (id, categories, title, summary, context, solution, stack, outcomes…). Set `repo` to `{ status: 'public', url, slug }` only for repositories that are safe to share, otherwise `{ status: 'private' }` or `{ status: 'pending' }`. A diagram is optional (`src/components/diagrams/`) and must use generic names only.

**Add a technology:** add it to `src/content/tech.ts` with a `simple-icons` slug (see [simpleicons.org](https://simpleicons.org)) or a Lucide fallback, then reference its id. If it uses a new brand icon, import it in `src/components/TechLogo.tsx`.

**Replace the photo:** put the new picture (PNG with transparent background, portrait) at `resources/profile.png`, then run `npm run assets`. Metadata is stripped and three WebP sizes are written to `public/images/`.

**Update the CV:** edit `scripts/documents/cv-public.html`, then run `npm run render -- cv`. The PDF is written to `public/cv/Nawel-Dorrije-CV.pdf`. Keep it public-safe: no phone number, no private address.

## Contact form (Formspree)

The form sends real messages through [Formspree](https://formspree.io) (free plan) to **dorrijenawel@gmail.com**. It is configured with the form ID `xaejvaar` (`src/config/site.ts` → `formspreeId`). If that value is emptied, the form says it is not active and only offers the direct e-mail link — it never pretends to send.

One-time checks in the Formspree dashboard (form `xaejvaar`):

1. **Account e-mail confirmed** — the account must be verified with dorrijenawel@gmail.com, otherwise submissions are held.
2. **Target e-mail** = dorrijenawel@gmail.com (*Settings → Email*).
3. **reCAPTCHA off** for this form (*Settings → Spam*): the form submits with JavaScript (AJAX), which Formspree's built-in reCAPTCHA does not support. Formspree's automatic spam filtering stays active.
4. *(Optional, if available on your plan)* restrict allowed domains to `naweldorrije.github.io`.
5. The very first submission triggers a Formspree confirmation e-mail: click the link in it to activate the form, then send a test message from the site.

The form has four fields (name, email, opportunity type, message). Each message arrives with a generated subject such as `[Portfolio] PFE Internship — Ada Recruiter` and its **Reply-To** set to the visitor's address, so *Reply* in Gmail answers them directly. The free plan accepts 50 submissions per month.

Behaviour: field validation (required fields, e-mail format, minimum and maximum length), a loading state that blocks double submission, a 15 s network timeout, a success message with field reset, an error message with the direct e-mail as fallback, all in English and French.

Spam protection: a hidden honeypot field (`_gotcha`), a minimum fill time (bots that submit instantly are dropped), length limits, and Formspree's own spam filtering. The form ID is public by design — it is not a secret.

## Visitor analytics (GoatCounter)

[GoatCounter](https://www.goatcounter.com) gives private, cookie-free statistics (no banner needed, no personal data stored).

1. Sign up at goatcounter.com and choose a code, e.g. `naweldorrije` → dashboard at `https://naweldorrije.goatcounter.com` (private, login required).
2. Set `goatcounterCode: 'naweldorrije'` in `src/config/site.ts`, commit and push.
3. In GoatCounter settings, keep the dashboard private.

Besides page views, these events are recorded: `cv-download`, `click-github`, `click-linkedin`, `click-email`, `project-open-<id>`, `repo-<id>`, `verify-<id>`, `contact-submit-success`, `contact-submit-error`. If the code is empty, no analytics script is loaded at all.

## CI/CD pipeline

`.github/workflows/deploy.yml` runs on every push to `main`, on pull requests and on manual runs:

```
checkout → setup-node (from .nvmrc, npm cache) → npm ci → lint → typecheck → test
        → sync public GitHub metadata (non-blocking) → build → upload Pages artifact → deploy
```

- **Least privilege:** `contents: read` globally; only the deploy job gets `pages: write` and `id-token: write`.
- **No secrets** are needed: the built-in `GITHUB_TOKEN` is used only to read public repository data.
- **Concurrency:** a new run cancels an older one on the same branch.
- **Deploy gate:** the upload and deploy steps run only when the repository variable `PAGES_DEPLOY_ENABLED` is `true`. Until then, every push is checked and built, but nothing is published.

## Deployment, redeploy and rollback

**First publication** (only after final approval of the site):

1. The repository must be **public** (required for GitHub Pages on a free account).
2. *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.
3. *Settings → Secrets and variables → Actions → Variables:* add `PAGES_DEPLOY_ENABLED` = `true`.
4. *Actions → CI / Deploy → Run workflow* (or push to `main`). The site goes live at https://naweldorrije.github.io.

**Redeploy:** any push to `main` deploys automatically, or run the workflow manually.

**Rollback:**

- *Quick:* Actions → **CI / Deploy** → **Run workflow** → set `ref` to a previous good commit SHA or tag. That version is rebuilt and redeployed; `main` is untouched.
- *Permanent:* `git revert <bad-commit>` then push to `main`.
- *Emergency stop:* set `PAGES_DEPLOY_ENABLED` to `false` (stops new deploys), or unpublish in *Settings → Pages*.

## SEO and Google Search Console

Included: title and description per language, canonical URL, Open Graph / Twitter card (`public/og-image.png`), `Person` JSON-LD, `robots.txt`, `sitemap.xml`, favicons and web manifest.

To verify the site in [Google Search Console](https://search.google.com/search-console):

1. Add the property `https://naweldorrije.github.io/` (URL prefix) and choose the **HTML tag** method.
2. Paste the `<meta name="google-site-verification" …>` tag in `index.html` where the comment indicates, commit and push.
3. Click **Verify**, then submit `https://naweldorrije.github.io/sitemap.xml`.

Update `<lastmod>` in `public/sitemap.xml` after significant content changes. To regenerate the sharing image: `npm run render -- og`.

## Security and privacy

- No secrets in the frontend or in the repository; `.env` files, `resources/` and root PDFs are git-ignored.
- A Content-Security-Policy is injected into the production build (`vite.config.ts`), allowing only this site, Formspree and GoatCounter.
- Public case studies are qualitative: no internal IP addresses, hostnames, metrics or confidential diagrams. Diagrams use generic names.
- Team work is labelled as such; only verified personal contributions are attributed to me.
- The contact form only collects what the visitor types and sends it to Formspree; analytics are cookie-free.

---

© Nawel Dorrije. Code may be reused for learning; texts, photo and CV may not be reused without permission.
