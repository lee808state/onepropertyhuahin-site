import { defineCliConfig } from 'sanity/cli';
export default defineCliConfig({
  api: { projectId: 'bj36w7zc', dataset: 'production' },
  project: { basePath: '/studio' }, // files are served from /studio/ on the website
});
