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
npx tsc --noEmit
```

## Content and configuration

- Swap copy, service data, projects, testimonials, contact details and image URLs in `src/data/siteData.ts`.
- SEO structured data is generated from typed site data in `src/data/seoData.ts`.
- Replace the placeholder social URLs in `src/components/layout/Footer.tsx`.
- Replace the UI-only form submissions in `src/hooks/useFormValidation.ts` with a backend integration when available.
- Brand assets live in `public/brand-mark.svg` and `public/site.webmanifest`.

Forms intentionally simulate submission in the browser and do not send data to a backend.
