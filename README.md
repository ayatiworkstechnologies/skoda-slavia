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
- `components/SlaviaLanding.tsx` — editable page sections, feature tabs, gallery, and test-drive form
- `app/api/test-drive/route.ts` — validated server-side SMTP email delivery
- `app/thank-you/page.tsx` — confirmation page shown after successful delivery
- `public/images/` — local PNG assets for the hero, overview, reasons, gallery, and feature cards

## Notes before production

- Some local images are screenshot-derived and may look soft on large screens. Replace with licensed original high-resolution images. The wordmark is a text approximation.
- The gallery uses the supplied PNGs for six exterior colours, with three views per colour.
- Pricing and specifications are taken from the provided design; they have not been independently verified. The duplicate reason labels in the reference were expanded into distinct demo categories.
- Test-drive details are emailed through SMTP and are not stored by the application. Contact links open the phone app for Škoda’s toll-free number.

# Test-drive email configuration

The booking form sends a notification to `balaji@ayatiworks.com` through SMTP. Add these server-only values to `.env.local` (never prefix them with `NEXT_PUBLIC_`):

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
SMTP_FROM="Skoda Slavia Website <website@example.com>"
```

`SMTP_USERNAME`/`SMTP_PASSWORD` and `SMTP_FROM_NAME`/`SMTP_FROM_EMAIL` are also supported. Use `SMTP_SECURE=true` for port 465; secure mode is selected automatically when the port is 465. Restart the development server after changing environment variables.
