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
- The gallery uses the supplied PNGs for six exterior colours, with three views per colour.
- Pricing and specifications are taken from the provided design; they have not been independently verified. The duplicate reason labels in the reference were expanded into distinct demo categories.
- The test-drive popup is a local demo. No personal information is persisted or sent. Contact links open the phone app for Škoda’s toll-free number.
- No backend, external API or environment variables are required to start the frontend.

## Validation status

The dependency installation could not complete in the creation environment because the npm registry was unreachable (DNS error). A production build and browser-based test were therefore not run. Install dependencies on your machine and run `npm run build` to validate the project.
