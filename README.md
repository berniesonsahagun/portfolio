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
npm run assets:upload   # push public/assets/ to R2 (needs .env.local)
```

## Content

All copy and links live in JSON under [`src/content/`](src/content/README.md),
checked against zod schemas when Vite runs.

## Images

Images and files are served from a shared Cloudflare R2 bucket under
`portfolio/`. Setup, uploading and env vars: [docs/image-storage.md](docs/image-storage.md).

## Contact

- Email: berniesonsahagun@gmail.com
- LinkedIn: https://www.linkedin.com/in/bernieson-sahagun/
- GitHub: https://github.com/berniesonsahagun
