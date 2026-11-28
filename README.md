# Škoda Slavia — Next.js landing page

Responsive implementation of the supplied landing-page screenshot and palette.

## Run locally

Requires Node.js 20.9 or later (Node 22 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build run `npm run build` and `npm start`.

## Structure

- `app/layout.tsx` — metadata and root layout
- `app/page.tsx` — home route
- `app/globals.css` — Tailwind CSS v4 theme and responsive styling
- `components/SlaviaLanding.tsx` — editable page sections, feature tabs, gallery, demo enquiry dialogs
- `public/images/` — local PNG assets for the hero, overview, reasons, gallery, and feature cards

## Notes before production

- Some local images are screenshot-derived and may look soft on large screens. Replace with licensed original high-resolution images. The wordmark is a text approximation.
- Gallery color choices are CSS filter previews, not official vehicle paint renders. Replace with genuine variant images for production.
- Pricing and specifications are taken from the provided design; they have not been independently verified. The duplicate reason labels in the reference were expanded into distinct demo categories. Footer links are internal anchors; no external policy URLs were supplied.
- Test drive/contact dialogs are functional local demos only. No personal information is persisted or sent. Connect an appropriate backend or CRM before enabling live submissions.
- No backend, external API or environment variables are required to start the frontend.

## Validation status

The dependency installation could not complete in the creation environment because the npm registry was unreachable (DNS error). A production build and browser-based test were therefore not run. Install dependencies on your machine and run `npm run build` to validate the project.
