import { defineType, defineField } from 'sanity';
export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: 'metaTitle', title: 'Meta title', type: 'string', description: 'About 60 characters. Left empty, one is made from the title.', validation: (r) => r.max(70).warning('Over 70 characters may be cut off in Google') }),
    defineField({ name: 'metaDescription', title: 'Meta description', type: 'text', rows: 3, description: 'About 155 characters. Left empty, one is made from the details.', validation: (r) => r.max(170).warning('Over 170 characters may be cut off in Google') }),
    defineField({ name: 'noindex', title: 'Hide from Google (noindex)', type: 'boolean', initialValue: false }),
    defineField({ name: 'shareImage', title: 'Share image', type: 'image', description: 'Left empty, the main photo is used.' }),
  ],
});
