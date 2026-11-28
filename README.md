# Academic Portfolio

A fast, static academic portfolio for international scholarship and PhD/MS applications. Built with Next.js (App Router, static export), TypeScript, Tailwind CSS and Framer Motion.

**To change any content, edit `src/data/profile.ts`.** See [HOW_TO_EDIT.md](HOW_TO_EDIT.md) for a plain-language guide and the scholarship-ready checklist.

## Features

- A single typed data file drives the home page, the printable CV, the publications page and the SEO data.
- **Publications:** type filters, search and year sort. Your name is bolded automatically. BibTeX and APA citations are generated and can be copied with one click. A `/publications` page groups papers by year and offers a **Download all as .bib** button.
- **Committee Quick View:** counters (experience, publications, CGPA, test score, certifications, projects) computed from the data.
- **`/cv`:** an ATS-friendly, A4 print-optimised CV with a QR code pointing to the live site.
- **Certifications:** a grid with "Verify ↗" links and category/issuer filters.
- **Navigation:** a command palette (Ctrl/Cmd + K), light/dark mode that remembers the visitor's choice, and a mobile drawer.
- **SEO:** Open Graph and Twitter cards, a generated social image, JSON-LD (`Person` and `ScholarlyArticle`), a sitemap, robots.txt, and favicons generated from your initials.
- **Link checker:** `npm run check-links` tests every DOI, verification, project and profile URL.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local preview at http://localhost:3000 |
| `npm run build` | Static build into `out/` |
| `npm start` | Serve the built `out/` folder locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run check-links` | Report broken links in the data file |

## Deploy to GitHub Pages (free)

1. Install [Git](https://git-scm.com/download/win) and create a new GitHub repository (e.g. `portfolio`).
2. Push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`. It detects the sub-path (`/portfolio`) automatically. Your site will be at `https://<your-username>.github.io/portfolio/`.
5. Set `siteUrl` in `src/data/profile.ts` to that address (no trailing slash), then commit and push again.

> Tip: if you name the repository `<your-username>.github.io`, the site is served at the root `https://<your-username>.github.io`.

## Alternative: one-click Vercel

1. Push the repository to GitHub as above.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository and click **Deploy**. Vercel detects Next.js and the static export, so no settings are needed.
3. Set `siteUrl` to the `https://<project>.vercel.app` address (or your custom domain) and push again.

Netlify works the same way: build command `npm run build`, publish directory `out`.

## Notes

- `scripts/postbuild-segments.mjs` runs automatically after every build. Next.js 16's static export writes route prefetch files in a nested layout, while the client requests them under a flattened name. The script copies them so link prefetching doesn't return 404s on static hosts.
- The command palette (`cmdk`) and the Framer Motion animation features are loaded on demand, keeping the first page load light.
