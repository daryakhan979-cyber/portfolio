# How to edit your portfolio

You only ever need to change **one file** for content: `src/data/profile.ts`.
Every page reads from it: the home page, the printable CV (`/cv`), the publications page, the BibTeX/APA citations, the "Quick View" counters and the search-engine data. If you update it once, everything stays in sync.

---

## 1. Replace the placeholder content

1. Open `src/data/profile.ts` in any text editor (VS Code is easiest).
2. Search for `TODO`. Every placeholder is marked with `// TODO: replace`.
3. Change the text between the quotes. Keep the quotes, commas and brackets as they are.

```ts
// Before
name: "Asfandyar Ahmed", // TODO: replace
// After
name: "Your Real Name",
```

Once a line is real, delete its `// TODO` comment, so a search for "TODO" shows only what is left.

### Things worth knowing

| What | How it works |
|---|---|
| **Dates** | Write `"2023-09"` (year-month) or `"2023"`. Leave out `end` for your current job or degree; it then shows **Present**, and the duration ("2 yrs 4 mos") is calculated automatically. |
| **Your bold name in papers** | Your name is bolded automatically in author lists. Add every spelling used on your papers to `nameVariants`, e.g. `["A. Ahmed", "Ahmed, A."]`. |
| **Publications** | Write authors as full names in paper order. `type` is one of `"journal"`, `"conference"`, `"preprint"`, `"under-review"`. Write `doi` **without** `https://doi.org/`. `id` is the BibTeX key (e.g. `"ahmed2024federated"`) and must be unique. BibTeX and APA are generated for you. |
| **Hide a section** | Make its list empty, e.g. `export const awards: Award[] = [];`. The heading, navbar link and search entry all disappear. |
| **Hide one social icon** | Delete that line in `socialLinks`. |
| **Quick View numbers** | Never typed by hand. Years of experience, publication count, CGPA, test score, certifications and projects are counted from your data. Mark the test score you want highlighted with `showInQuickView: true`. |
| **Referee emails** | Hidden behind a "Show contact details" button. Leave `email` out to show "Available on request". |
| **Contact form** | Without a Formspree ID the form opens the visitor's email app. For a real form: create a free form at [formspree.io](https://formspree.io), copy the ID (the part after `/f/`), and paste it into `formspreeId`. |

## 2. Swap your photo and CV

- **Photo:** replace `public/images/profile.jpg` with your own. Use a square, well-lit, professional headshot, at least 800 × 800 px and under 300 KB. Keep the same file name.
- **CV PDF:** replace `public/cv.pdf`, keeping the same name. Tip: open the `/cv` page on your site, click **Print / Save as PDF**, and save it. Your PDF then always matches the website.
- **Certificate logos (optional):** put images in `public/images/` and set `logo: "/images/aws.png"` on that certification.

## 3. Preview on your computer

You need [Node.js](https://nodejs.org) 20 or newer (the LTS version is recommended).

```bash
npm install        # first time only
npm run dev        # open http://localhost:3000 — changes appear as you save
```

Before publishing, run these three commands. They should finish without errors:

```bash
npm run lint       # code-quality check
npm run build      # builds the final site into the "out" folder
npm run check-links  # tests every DOI, certificate, project and profile link
```

`check-links` marks some sites (often LinkedIn and ResearchGate) as **"check manually"**, because they block automated checkers. Also, some sites such as Google Scholar answer "OK" even for a wrong profile ID. A ✔ means the page exists, not that it is *yours*, so click each profile link once yourself.

## 4. Redeploy

- **GitHub Pages (already set up):** commit and push to the `main` branch. The site rebuilds and goes live in about 2 minutes. See `README.md` for the one-time setup.
- **Vercel:** pushing to GitHub redeploys automatically.

After deploying, set `siteUrl` in `profile.ts` to your real address (e.g. `https://yourname.github.io/portfolio`, with no slash at the end). The QR code on the CV, the sitemap and the social-share previews all use it.

---

## Scholarship-ready checklist

Go through this before you send the link to a committee or supervisor.

**Identity & consistency**
- [ ] Your name is spelled **exactly** the same on the site, CV PDF, passport, papers and application forms.
- [ ] `nameVariants` includes every spelling used in your author lists, and your name shows in **bold** on every paper.
- [ ] Your email is professional and the same one used in your applications.
- [ ] No `TODO` is left in `src/data/profile.ts`, and no placeholder text ("Example", "REPLACE-ME", "Supervisor Name") remains.

**Photo & CV**
- [ ] The photo is a recent, clear, professional headshot (plain background, good lighting, at least 800 × 800 px).
- [ ] `public/cv.pdf` is your latest CV and matches the website (dates, CGPA, publication count).
- [ ] The `/cv` page prints cleanly on A4 (Print → Save as PDF → check every page).
- [ ] The QR code on the printed CV opens your live site (scan it with your phone).

**Publications & credentials**
- [ ] Every DOI opens the correct paper (`npm run check-links`).
- [ ] Papers that are "under review" are not described as published anywhere.
- [ ] Indexing (Scopus/WoS), HEC category and impact factor are correct for the publication year.
- [ ] Every certificate "Verify" link opens the issuer's own verification page and shows your name.
- [ ] Credential IDs match the certificates.

**Profiles**
- [ ] Your Google Scholar profile is **public** and lists all your papers.
- [ ] ORCID, LinkedIn, ResearchGate and GitHub are filled in, public and consistent with the CV.
- [ ] GitHub repositories you link to have a README and are public.

**Test scores & referees**
- [ ] Test scores and dates match the official score reports, and the scores are still valid (IELTS/TOEFL usually last 2 years).
- [ ] Every referee has agreed to be listed, and their titles and institutions are current.

**Final check**
- [ ] Open the site on your phone: everything is readable and the menu works.
- [ ] Try dark mode, the publication search and **Copy BibTeX**.
- [ ] Share the link with a friend and ask what they remember after 30 seconds.
