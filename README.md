# Shrinika Fragrances: Essential Oils & Attars

Website for a manufacturer of traditional Indian essential oils and attars: **Nagarmotha, Mehendi, Kewra, Oud, Gulab and Ruh Gulab**.
It's a fast static site with no framework, served by Cloudflare Workers (static assets).

## Pages

| URL | What's on it |
| --- | --- |
| `/` | Hero, the four oils, distillation craft, sourcing regions, why us, who we supply |
| `/oils/` | Collection overview and comparison table |
| `/oils/nagarmotha/`, `/oils/mehendi/`, `/oils/kewra/`, `/oils/oud/`, `/oils/gulab/`, `/oils/ruh-gulab/` | One page per oil: story, aroma radar and notes, harvest season, forms available, uses, specifications, sourcing |
| `/sourcing/` | Where each oil comes from, seasons, traceability |
| `/why-us/` | Strengths, 6-step process, manufacturer vs trader comparison, FAQ |
| `/contact/` | Enquiry form (sends via WhatsApp or email), contact details, FAQ |
| `/credits/` | Photo licences |

## Editing content

**All text, oils and contact details live in [`src/data.mjs`](src/data.mjs).** Edit it, then rebuild.

Before launch, replace every `TODO` value in that file:

- `site.url`: your domain (used for SEO tags and the sitemap)
- `site.contact`: email, phone, WhatsApp number, address, hours
- `site.registrations`: e.g. GSTIN / IEC (optional, shown in the footer)
- `pillars`, `purity`, `woodFire`: check each claim matches how you actually operate. In many markets the word "organic" on a label or website needs certification (for example NPOP in India)

Styles are in `src/css/site.css`, behaviour in `src/js/site.js`, and generated illustrations (wood-fired still animation, bottles, aroma charts, icons) in `src/art.mjs`. The logo files are `src/images/logo-*.webp` and `src/static/`.

## Commands

```bash
npm install          # once, installs Wrangler
npm run build        # builds ./dist
npm run check        # builds and checks for broken internal links
npm run dev          # local preview on http://localhost:8787
npm run deploy       # builds and deploys to Cloudflare Workers
```

## Deploying to Cloudflare Workers

1. `npx wrangler login` (once).
2. Optionally change `name` in `wrangler.jsonc`.
3. `npm run deploy`: the site is live at `https://<name>.<your-subdomain>.workers.dev`.
4. Add your own domain in the Cloudflare dashboard (Workers & Pages → your worker → Settings → Domains & Routes).

Or connect the GitHub repo in **Workers & Pages → Create → Import a repository**, with build command `npm run build` and deploy command `npx wrangler deploy`.

If the static-asset upload fails (for example behind a proxy that rewrites auth headers), `npm run deploy:bundle` packs the site into a single Worker and deploys that instead. The live site at `shrinika-fragrances.*.workers.dev` was deployed this way.

There are no secrets, databases or server code to configure. Security and caching headers are generated into `dist/_headers`.

## Images

Botanical photographs come from Wikimedia Commons under Creative Commons licences. They are credited on each oil page and on `/credits/`. Keep those credits if you keep the photos. Replace them with your own farm, distillery and product photography whenever you can: put files in `src/images/` as `<name>-lg.webp` / `<name>-sm.webp` and update the `images` entries in `src/data.mjs`.

## Motion and 3D

- `src/js/still3d.js` is the scroll-driven 3D distillery on the home page (three.js). `build.mjs` bundles it with esbuild into its own file, and `site.js` only downloads it when the section is near, WebGL is available and the visitor has not asked for reduced motion. Otherwise the illustrated still is shown.
- Parallax, pointer tilt, the scroll progress bar and the oil-name band live in `src/js/site.js` and the "Motion" block of `src/css/site.css`.
- The Kannauj section text is `kannauj` in `src/data.mjs`. Confirm it matches how you operate, and add the street address and PIN under `site.contact`.
