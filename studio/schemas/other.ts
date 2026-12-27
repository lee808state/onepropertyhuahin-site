import { defineType, defineField } from 'sanity';

export const area = defineType({
  name: 'area', type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' }, validation: (r) => r.required() }),
    defineField({ name: 'tagline', type: 'string', description: 'Short line on the area tile, e.g. "Villas and hillside views".' }),
    defineField({ name: 'intro', title: 'Short intro for listing pages', type: 'text', rows: 3, description: 'About 60 words, for "Properties for sale in [area]".' }),
    defineField({ name: 'guide', title: 'Area guide text', type: 'array', of: [{ type: 'block' }, { type: 'image' }] }),
    defineField({ name: 'heroImage', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text', description: 'Names the area, e.g. "Hin Lek Fai area, Hua Hin".' }] }),
    defineField({ name: 'nearbyAreas', type: 'array', of: [{ type: 'reference', to: [{ type: 'area' }] }] }),
    defineField({ name: 'location', title: 'Map position', type: 'geopoint' }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
});

export const development = defineType({
  name: 'development', type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' }, validation: (r) => r.required() }),
    defineField({ name: 'refId', title: 'Project reference', type: 'string', description: 'Short code people quote, e.g. SVH.' }),
    defineField({ name: 'area', type: 'reference', to: [{ type: 'area' }], validation: (r) => r.required() }),
    defineField({ name: 'homeType', title: 'Type of homes', type: 'string', options: { list: [{ title: 'Villas', value: 'villas' }, { title: 'Condos', value: 'condos' }, { title: 'Townhouses', value: 'townhouses' }, { title: 'Land plots', value: 'land' }] }, initialValue: 'villas', validation: (r) => r.required() }),
    defineField({ name: 'plots', title: 'Plots or units in the project', type: 'number' }),
    defineField({ name: 'status', type: 'string', options: { list: ['Off-plan', 'Under construction', 'Completed'] } }),
    defineField({ name: 'completion', title: 'Completion date', type: 'string', description: 'e.g. June 2027' }),
    defineField({ name: 'buildTime', title: 'Build time', type: 'string', description: 'e.g. About 12 months from contract' }),
    defineField({ name: 'ownership', type: 'string', options: { list: ['Freehold', 'Leasehold', 'Freehold or leasehold'] } }),
    defineField({ name: 'priceFrom', title: 'Price from (THB)', type: 'number', description: 'Only needed until the first home type in this project is listed. After that the website uses the lowest listed price.' }),
    defineField({ name: 'priceTo', title: 'Price to (THB)', type: 'number', description: 'Optional, and only needed until the first home type is listed. After that the website uses the highest listed price.', validation: (r) => r.min(r.valueOfField('priceFrom')) }),
    defineField({ name: 'featured', title: 'Recommended', type: 'boolean', description: 'Shows first when people sort by Recommended.', initialValue: false }),
    defineField({ name: 'developer', type: 'string' }),
    defineField({ name: 'location', title: 'Map pin', type: 'geopoint' }),
    defineField({ name: 'description', title: 'About the development', type: 'array', of: [{ type: 'block' }], description: 'All the text for the project, including the developer.' }),
    defineField({ name: 'features', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'images', type: 'array', of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }] }),
    defineField({ name: 'masterPlan', title: 'Master plan', type: 'image', description: 'Optional. Adds a Master plan button and section to the project page.', fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
});

export const guide = defineType({
  name: 'guide', type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, description: 'Old guides keep their old slug (redirect map).', validation: (r) => r.required() }),
    defineField({ name: 'topic', type: 'string', options: { list: ['Buying', 'Areas', 'Costs', 'Ownership', 'Retirement', 'Living'] } }),
    defineField({ name: 'showOnHomepage', title: 'Show on homepage', type: 'boolean', initialValue: false }),
    defineField({ name: 'author', type: 'reference', to: [{ type: 'agent' }] }),
    defineField({ name: 'publishedAt', title: 'Date', type: 'date' }),
    defineField({ name: 'image', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
    defineField({ name: 'excerpt', type: 'text', rows: 2 }),
    defineField({ name: 'body', type: 'array', of: [{ type: 'block' }, { type: 'image', fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }] }),
    defineField({ name: 'relatedAreas', type: 'array', of: [{ type: 'reference', to: [{ type: 'area' }] }] }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
});

export const review = defineType({
  name: 'review', type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Reviewer name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'rating', type: 'number', options: { list: [5, 4, 3, 2, 1] }, initialValue: 5 }),
    defineField({ name: 'text', type: 'text', rows: 5, validation: (r) => r.required() }),
    defineField({ name: 'date', type: 'date' }),
    defineField({ name: 'source', type: 'string', initialValue: 'Google review' }),
    defineField({ name: 'link', type: 'url' }),
  ],
});

export const agent = defineType({
  name: 'agent', type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'languages', type: 'array', of: [{ type: 'string' }] }),
  ],
});
