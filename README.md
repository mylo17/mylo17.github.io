# [Milo's personal website](https://mylo17.github.io)

Built with [Astro](https://astro.build): a single page plus a `/uses` page, dark theme, JetBrains Mono.

## Editing the content

All the text (career, stack, languages, links, uses) is in [`src/data/site.ts`](src/data/site.ts).
The CV that the site links to is [`public/Milo_Restelli_CV.pdf`](public/Milo_Restelli_CV.pdf): replace the file to update it.

## Running it locally

```bash
npm install
npm run dev
```

## Deploy

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and
publishes it to GitHub Pages (Settings → Pages → Source: **GitHub Actions**).
