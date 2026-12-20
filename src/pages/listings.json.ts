// Public listing data for the in-page filters and the Saved page.
// Built from public fields only (see publicListingData). Never includes owner or commission data.
import { allListings, publicListingData } from '../lib/content';
export function GET() {
  return new Response(JSON.stringify(allListings().map(publicListingData)), {
    headers: { 'Content-Type': 'application/json' },
  });
}
