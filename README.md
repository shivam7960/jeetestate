# JEET ESTATE CONSULTANT

Real estate advisory website for Gurgaon, Delhi NCR.
Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Hosted on Vercel.

Flow: **Category → Builders → Builder details → Builder projects → Project details → Enquiry**

## Run on your computer

    npm install
    npm run dev      # development, http://localhost:3000
    npm run lint
    npm run build    # production build (run this before every push)

Copy `.env.example` to `.env.local` and fill in your real values.

## Where the content lives

All builders, projects, locations and articles are plain files in `src/data/`. To change content, edit the file and push to GitHub; Vercel redeploys automatically.

| What | File |
|---|---|
| Builders (text, logo, cover photo) | `src/data/builders.ts` |
| Projects (price label, status, configuration, specs) | `src/data/projects.ts` |
| Project photos | `public/images/projects/<project-slug>/` and the `IMAGE_PROJECTS` list in `src/data/projects.ts` |
| Locations (text and photo) | `src/data/locations.ts`, photos in `public/images/locations/` |
| Categories, services, menu | `src/data/site.ts` |
| Insights (articles) | `src/data/insights.ts` |
| Testimonials (hidden while empty) | `src/data/testimonials.ts` |
| Amenities | `src/data/amenities.ts` |

Projects without photos show a simple illustration. Any value that says "to be verified" or "to be confirmed" is hidden from visitors automatically.

## Enquiries (leads)

The enquiry popup and forms send to `/api/lead` (`src/app/api/lead/route.ts`). It checks the details, blocks simple spam and then delivers the lead to **at least one** of:

1. a Google Sheet or CRM webhook: `LEAD_WEBHOOK_URL` (+ `LEAD_WEBHOOK_SECRET`)
2. email through Resend: `RESEND_API_KEY` + `LEAD_TO_EMAIL` (+ `LEAD_FROM_EMAIL`)

If neither is set, visitors see an error with call and WhatsApp buttons instead. Leads are **not** stored on the website itself.

## Environment variables

See `.env.example`. Add the same variables in Vercel > Settings > Environment Variables, then redeploy.

## Before launch checklist

- Real phone, WhatsApp and email set (otherwise placeholders are shown)
- `NEXT_PUBLIC_SITE_URL` set to the live domain
- Lead delivery set up and tested with a real submission
- Prices, RERA numbers and status of each project checked on https://haryanarera.gov.in/ and the builder's website
- Hero video and photos are ones you have the right to use
- Privacy Policy and Terms reviewed by your lawyer
