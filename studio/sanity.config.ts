import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemas';

export default defineConfig({
  name: 'default',
  title: 'One Property Hua Hin',
  projectId: 'bj36w7zc',
  dataset: 'production',
  basePath: '/studio', // served by the website at /studio/
  plugins: [
    structureTool({
      structure: (S) =>
        S.list().title('Content').items([
          S.documentTypeListItem('listing').title('Listings'),
          S.documentTypeListItem('area').title('Areas'),
          S.documentTypeListItem('development').title('Developments'),
          S.documentTypeListItem('guide').title('Guides'),
          S.documentTypeListItem('review').title('Reviews'),
          S.documentTypeListItem('agent').title('Agents'),
        ]),
    }),
  ],
  schema: { types: schemaTypes },
});
