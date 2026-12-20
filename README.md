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

## Sanity (content)
- Project bj36w7zc, dataset production. The editing screen (Studio) is built into the site at /studio/.
- The site reads listings from Sanity at build time. Until at least one listing is published, it shows the sample listings.
- If the dataset is private, a read-only token goes in the Cloudflare build settings as SANITY_READ_TOKEN.
  It is used only during the build and never reaches the browser.
- The listing query names each public field it needs. Owner, commission, source, partner reference and notes are never asked for.
- At launch, robots.txt should also block /studio/.
