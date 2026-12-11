# Bernieson Sahagun — Portfolio

My personal portfolio, being rebuilt as **Night Signal**: a neon, no-scroll
"portfolio OS" with a centered main menu and floating windows.

**Live site:** https://berniesonsahagun.xyz

## Built with

- [React](https://react.dev/) 18 + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- CSS Modules + CSS custom properties

## Running locally

```bash
npm install
npm run dev       # start the dev server
npm run build     # typecheck and build to dist/
npm run lint
```

## Content

All copy and links live in JSON under [`src/content/`](src/content/README.md),
checked against zod schemas when Vite runs.

## Contact

- Email: berniesonsahagun@gmail.com
- LinkedIn: https://www.linkedin.com/in/bernieson-sahagun/
- GitHub: https://github.com/berniesonsahagun

## Deploy

The site is hosted on [Vercel](https://vercel.com/) (project `portfolio`) at
https://berniesonsahagun.xyz. Vercel detects Vite and runs `npm run build`,
serving `dist/`. Every pull request gets a preview deploy; merging to `main`
deploys production. No `vercel.json` is needed: the site is a single page and
windows open through a `?view=` query, so there are no routes to rewrite.

Environment variables (Vercel > Project > Settings > Environment Variables):

| Name | Where | Value |
| --- | --- | --- |
| `VITE_ASSET_BASE_URL` | Production and Preview | Public bucket URL plus the project prefix, e.g. `https://assets.berniesonsahagun.xyz/portfolio`. Leave unset to serve `public/assets/`. |

`VITE_` variables are baked in at build time, so redeploy after changing one.
Bucket setup and the upload script are in [docs/image-storage.md](docs/image-storage.md).

### Link previews

Title, description, favicon and the Open Graph / Twitter card live in
[`index.html`](index.html). The card image is `public/og-image.png`
(1200×630) and the icons are `public/favicon.svg`, `favicon-32.png` and
`apple-touch-icon.png`. If the domain changes, update the absolute URLs in
`index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`).

### Release checklist

- [ ] `VITE_ASSET_BASE_URL` set on Vercel and production redeployed
- [ ] Every `?view=` link opens its window (`?view=about`, `?view=projects`, `?view=contact`)
- [ ] Every image and the resume load from the bucket (Network tab shows the bucket domain, no 404s)
- [ ] Link preview looks right (e.g. paste the URL into a Slack or Discord message)
