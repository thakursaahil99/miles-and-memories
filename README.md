# Miles & Memories

*Every mile tells a story, every journey makes a memory.*

Website for a Delhi NCR tour and travel agency. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS 4, Framer Motion and lucide-react. No database: all content lives in `/data`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks and lints)
npm run start      # serve the production build
npm run lint
npm run typecheck
```

The npm scripts call Next.js through `node` directly, because the `&` in this folder's name breaks npm's Windows shortcuts. On Vercel this makes no difference.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, social links | `data/site.ts` |
| Tour packages (prices, itineraries, inclusions, FAQs) | `data/packages.ts` |
| Car list and the Delhi full-day rates (₹1,799 and up) | `data/cars.ts` |
| Services (11 cards, home page and /services) | `data/services.ts` |
| Destinations | `data/destinations.ts` |
| Solo travel options | `data/solo.ts` |
| Home page FAQs | `data/faqs.ts` |
| Reviews (**SAMPLE text, replace before launch**) | `data/testimonials.ts` |
| "Why choose us" points | `data/reasons.ts` |
| Photos | `data/images.ts` |
| Menu | `data/navigation.ts` |
| Colours and fonts | `app/globals.css` (`@theme` block) and `app/layout.tsx` |
| Trip planner choices | `lib/planner-options.ts` |

Adding a package or destination to its data file automatically creates its page and adds it to the filters, the sitemap and the destination pages.

**Before launch:** replace the placeholder prices (all except the Delhi car rates), the sample reviews, the About page story, the social media links and the policy page text.

## Photos

Placeholders come from [Unsplash](https://unsplash.com/license). The licence allows free commercial use with no credit required. Avoid images found through Google search: most are copyrighted even when no notice is shown.

To use your own photos, put them in `public/images/` and change the `src` in `data/images.ts` (for example `src: "/images/taj.jpg"`). Export them about 1600px wide and under 300 KB. Unsplash photos are resized by Unsplash's own CDN (`lib/image-loader.ts`); local photos are served as they are.

## Enquiries

Every form (trip planner, package page, contact page) does two things:

1. Opens WhatsApp with all the answers already typed, ready to send to the number in `data/site.ts`.
2. Sends a copy to `/api/enquiry`. Today the route writes it to the server log (Vercel > your project > Logs).

To also receive each enquiry by email through [Resend](https://resend.com) (free tier): verify your domain in Resend, then add these environment variables in Vercel. No code changes are needed.

```
RESEND_API_KEY=re_...
ENQUIRY_TO_EMAIL=info@milesandmemories.in
ENQUIRY_FROM_EMAIL=Website <enquiries@milesandmemories.in>
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. The defaults work.
3. Under **Settings > Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to your live address (for example `https://www.milesandmemories.in`). The canonical links, sitemap and social previews use it.
4. Connect your domain under **Settings > Domains**.

## What's included

- Pages: home, `/packages` (filters, sort, mobile filter drawer), 16 package pages, `/delhi-local-tours`, `/services`, `/destinations` and 8 destination pages, `/solo-travel`, `/about`, `/contact`, `/privacy`, `/terms`, `/cancellation-policy` and a custom 404.
- Trip planner: 5 steps. It opens automatically after 6 seconds, once per session, and from every "Plan My Trip", "Free Quote" and "Get A Quote" button, pre-filled with the package or car the visitor picked. Any component can open it with `usePlanner()` from `components/planner/PlannerProvider.tsx`.
- Mobile bottom bar (Free Quote, WhatsApp, Call Now) and a floating WhatsApp button on desktop.
- SEO: page titles, descriptions and canonical links on every page, Open Graph images, `sitemap.xml`, `robots.txt`, and JSON-LD (TravelAgency, TouristTrip, TouristDestination, BreadcrumbList).
- Accessibility: keyboard navigation, focus trapping in dialogs, Esc to close, labelled controls, and reduced-motion support (all looping animations stop).
