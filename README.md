# One Property Hua Hin: website code

Plain-language notes.

- Built with Astro. Pages are made ahead of time, so they load fast and need no server.
- Content today comes from sample listings in src/data/sample-listings.ts. When Sanity is connected,
  src/lib/content.ts is switched to read from Sanity, asking only for public fields. Owner and
  commission fields are never requested, so they can never reach the site.
- Staging is never indexable: every page says noindex and robots.txt blocks everything.
  At launch, set PUBLIC_STAGING=false and replace public/robots.txt.
- URLs: lowercase, hyphens, trailing slashes. Listings at /property/[slug]-[ref]/.
  Filters redraw the results on the page and never change the address.
- Type-plus-area pages (for example /for-sale/villas/hin-lek-fai/) only exist with 5 or more listings.

To run on a computer: npm install, then npm run dev. To build the site: npm run build (output in dist/).
