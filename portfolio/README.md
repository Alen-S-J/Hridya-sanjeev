# Hridya Sajeev — Digital Marketing Portfolio

Vite + React + Tailwind CSS v4 + Framer Motion. Single-page portfolio with an image-led intro, resume-driven copy, curated Unsplash imagery, and an Instagram-style works grid (local thumbnails + saved metadata; links open Instagram — no embed).

## Run locally

```bash
cd portfolio
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build & preview

```bash
npm run build
npm run preview
```

## Environment

Copy `.env.example` to `.env` and set `VITE_CONTACT_FORM_URL` if you use a form endpoint (e.g. Formspree). If unset, the contact form uses `mailto:` with a pre-filled message.

## Content

- Copy and messaging: `src/data/profile.js` (aligned with `Hridya_Sajeev_Resume.docx`).
- Section backgrounds: `src/data/unsplash.js` (fixed Unsplash CDN URLs).
- Instagram: URLs in `src/data/instagramWorks.js` (same order as `works_from_instagram.txt`). **`public/instagram-works-metadata.json`** mirrors `work_from_instgram.json` (captions, likes, hashtags, handles, dates). **`public/thumbnails/{shortCode}.jpg`** (or `.png` / `.webp`) supplies the cover image — filenames must match each post’s Instagram short code (same as in the URL). Run **`npm run sync:instagram-assets`** to copy `work_from_instgram.json` and files from the repo **`Thumbnails/`** folder into `public/`.

### Optional: `npm run fetch:instagram`

A **build-time** script can write `public/instagram-feed.json` from `INSTAGRAM_ACCESS_TOKEN` (see `scripts/fetch-instagram.mjs`). The Works section **does not** read that file anymore; it remains useful if you want a JSON snapshot for another tool or future use.

### Instagram: WordPress plugin feed (different stack)

If the portfolio runs on WordPress, use a feed plugin and shortcodes there. This React site uses the link list above instead.

## Lint

```bash
npm run lint
```
