# itslucaa.is-a.dev

Personal multi-page portfolio of **Luca Illica Magrini (`LUCAIM08`)**, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Pages

- `/` — Home (hero, bento showcase, featured projects, capabilities, CTA)
- `/work` — All projects with category filtering
- `/work/[slug]` — Dedicated project detail pages (`/work/active-defense-ai-honeypot`, `/work/ftc-robotics-25074`, `/work/web-systems`, `/work/system-network-tools`)
- `/about` — Background, current focus, full technical stack, and engineering principles
- `/contact` — Contact form (with automatic `mailto:` fallback and optional Formspree/Web3Forms support) and one-click copy links
- `/404` — Custom 404 page (automatically used by GitHub Pages)

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell, if `npm` is blocked by execution policy, run `npm.cmd` instead (e.g. `npm.cmd run dev`).

Build for production:

```bash
npm run build
npm run preview
```

## Customization

- **Text, projects, skills, and links:** edit `src/data/portfolio.ts`.
  - Swap each project's `repoUrl` with its individual GitHub repository URL and optionally add `liveUrl`.
  - Paste a [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) endpoint into `contactFormEndpoint` to submit the form directly (leave blank to use the built-in `mailto:` fallback).
- **Images:** replace any file inside `public/images/` keeping the same filename (or update its path in `src/data/portfolio.ts`):
  - `hero-workspace.jpg`
  - `project-honeypot.jpg`
  - `project-robotics.jpg`
  - `project-web.jpg`
  - `project-systems.jpg`
  - `about-hardware.jpg`
- **Theme & colors:** adjust CSS variables in `src/styles/global.css`. Dark mode is the default, with a persistent Light/Dark toggle.

## Deploy to GitHub Pages

1. Push this project to the `main` branch of your GitHub repository (including `package-lock.json`).
2. In your repository settings, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Confirm your custom domain is `itslucaa.is-a.dev` (already configured in `public/CNAME`).
5. Every push to `main` automatically builds and deploys the site via `.github/workflows/deploy.yml`.
