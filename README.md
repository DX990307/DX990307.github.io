# dx990307.github.io

Personal homepage, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Edit content

| What | Where |
| --- | --- |
| Name, email, links, navigation, analytics | `src/data/site.ts` |
| Publications page | `src/data/publications.ts`, figures in `src/assets/papers/`, animated drawings in `src/components/art/papers/` |
| Highlights | `src/data/news.ts` |
| Research areas | `src/data/topics.ts`, drawings in `src/components/art/` |
| Education, talks, service | `src/data/cv.ts` |
| Intro paragraph | `src/pages/index.astro` |
| Notes | one Markdown file each in `src/content/notes/` |

Page colors and spacing are variables at the top of `src/styles/global.css`, figure colors in
`src/styles/art.css`. The circuit traces are drawn in `src/components/Hero.astro` and `Bus.astro`.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type check
npm run build    # output in dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. The repository's Pages source
(Settings → Pages → Build and deployment) must be set to **GitHub Actions**.
