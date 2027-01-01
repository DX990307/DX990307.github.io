import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dx990307.github.io',
  // URLs from the previous Jekyll site, kept alive for existing links.
  redirects: {
    '/pub': '/publications/',
    '/project': '/notes/',
    '/project/computerArchitectureLearningNote': '/notes/',
    '/project/computerArchitectureLearningNote/Cache': '/notes/cache/',
  },
});
