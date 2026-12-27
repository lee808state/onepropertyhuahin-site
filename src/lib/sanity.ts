// Reads listings from Sanity when the site is built.
// The query names every field it wants, and the private fields (owner, commission,
// source, notes) are not among them, so they never reach the website.
import { createClient } from '@sanity/client';
import type { Listing } from '../data/sample-listings';
import type { Development } from '../data/sample-developments';

const client = createClient({
  projectId: 'bj36w7zc',
  dataset: 'production',
  apiVersion: '2025-02-19',
  useCdn: false,
  // Build-time only, set in Cloudflare build settings. Never sent to the browser.
  token: import.meta.env.SANITY_READ_TOKEN || process.env.SANITY_READ_TOKEN,
  perspective: 'published',
});

const QUERY = `*[_type == "listing" && status in ["available", "reserved", "under-offer"] && defined(slug.current) && defined(refId)]{
  refId, "slug": slug.current, title, deal, status, propertyType, "area": area->slug.current,
  price, previousPrice, bedrooms, bathrooms, livingArea, landArea, floors, parking, yearBuilt,
  titleDeed, holdType, ownershipStructure, furnished, features, featured, newDevelopment, exclusive,
  "listed": coalesce(listedDate, _createdAt), "description": pt::text(description),
  "development": development->slug.current, unitType, nearby[]{place, minutes}, "photos": count(photos), videoUrl,
  "gallery": photos[0...3]{"url": asset->url, "alt": coalesce(alt, ^.title + ", " + ^.area->name)}
}`;

export async function fetchSanityListings(): Promise<Listing[] | null> {
  try {
    const rows: any[] = await client.fetch(QUERY);
    if (!rows.length) return null;
    return rows.map((r) => ({
      ref: r.refId,
      slug: r.slug,
      title: r.title,
      deal: r.deal === 'rent' ? 'rent' : 'sale',
      status: r.status,
      type: r.propertyType,
      area: r.area,
      price: r.price,
      previousPrice: r.previousPrice ?? undefined,
      beds: r.bedrooms ?? undefined,
      baths: r.bathrooms ?? undefined,
      living: r.livingArea ?? undefined,
      land: r.landArea ?? undefined,
      floors: r.floors ?? undefined,
      parking: r.parking ?? undefined,
      yearBuilt: r.yearBuilt ?? undefined,
      titleDeed: r.titleDeed ?? undefined,
      ownership: [r.holdType, r.ownershipStructure].filter(Boolean).join(', ') || undefined,
      furnished: r.furnished ?? undefined,
      features: r.features ?? [],
      badges: [
        Date.now() - new Date(r.listed).getTime() < 30 * 864e5 ? 'New' : '',
        r.previousPrice ? 'Reduced' : '',
        r.newDevelopment ? 'New development' : '',
      ].filter(Boolean),
      featured: !!r.featured,
      newDevelopment: !!r.newDevelopment,
      listed: String(r.listed).slice(0, 10),
      description: r.description ?? '',
      nearby: r.nearby ?? [],
      development: r.development ?? undefined,
      unitType: r.unitType ?? undefined,
      photos: r.photos ?? 0,
      gallery: (r.gallery ?? []).filter((g: any) => g.url),
    }));
  } catch (e) {
    console.warn('[sanity] could not read listings, using sample listings:', (e as Error).message);
    return null;
  }
}

const DEVELOPMENTS = `*[_type == "development" && defined(slug.current) && defined(area)]{
  "ref": refId, "slug": slug.current, name, "area": area->slug.current, "type": homeType, plots, status, completion, buildTime,
  ownership, priceFrom, priceTo, developer, "description": pt::text(description), features, featured,
  "listed": _createdAt, "photos": count(images),
  "masterPlan": masterPlan{"url": asset->url, "alt": coalesce(alt, ^.name + " master plan")},
  "gallery": images[0...3]{"url": asset->url, "alt": coalesce(alt, ^.name + ", " + ^.area->name)}
}`;

export async function fetchSanityDevelopments(): Promise<Development[]> {
  const rows: any[] = await client.fetch(DEVELOPMENTS);
  return rows.map((r) => ({
    // Empty Sanity fields arrive as null; leave them out.
    ...Object.fromEntries(Object.entries(r).filter(([, v]) => v !== null)),
    ref: r.ref ?? r.name, type: r.type ?? 'villas', features: r.features ?? [], featured: !!r.featured, description: r.description ?? '', photos: r.photos ?? 0,
    gallery: (r.gallery ?? []).filter((g: any) => g.url),
  })) as Development[];
}
