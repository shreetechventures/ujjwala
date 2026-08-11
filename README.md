# Ujjawal Engineering

Premium single-page marketing site for a Pune-based precision engineering and industrial fabrication company.

## Stack

- Vite
- React 18
- TypeScript
- Tailwind CSS v3
- Lucide React (pinned)
- ESLint

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm run format
npm run format:check
npx tsc --noEmit
```

## Content and configuration

- Before launch, swap the production domain in `index.html`, `src/data/seoData.ts`, `public/robots.txt`, and `public/sitemap.xml`.
- Before launch, replace the placeholder social profile paths in `src/data/siteData.ts`.
- Before launch, confirm the phone, email, postal address, GSTIN and WhatsApp number in `src/data/siteData.ts`, `Footer.tsx`, `Contact.tsx`, and `WhatsAppButton.tsx`.
- Before launch, replace the Google Maps links/embed in `src/components/sections/Contact.tsx`.
- Swap copy, service data, projects, testimonials and image URLs in `src/data/siteData.ts`.
- Re-verify every replacement image URL returns HTTP 200 and retain lazy loading below the fold.
- SEO structured data is generated from typed site data in `src/data/seoData.ts`.
- Replace the placeholder social URLs in `src/components/layout/Footer.tsx`.
- Replace the UI-only form submissions in `src/hooks/useFormValidation.ts` with a backend integration when available.
- Brand assets live in `public/brand-mark.svg` and `public/site.webmanifest`.

Forms intentionally simulate submission in the browser and do not send data to a backend.
