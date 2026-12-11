# Image storage (Cloudflare R2)

Images and files live in **one R2 bucket shared by all personal projects**,
with one top-level folder (prefix) per project:

```
<bucket>/
  portfolio/            <- this repo (R2_PREFIX)
    about/bernie-me.webp
    resume/SAHAGUN_Bernieson-Resume.pdf
  other-project/
    ...
```

The site never talks to R2 directly. Content JSON holds keys such as
`about/bernie-me.webp`, and `assetUrl(key)` joins them onto
`VITE_ASSET_BASE_URL` (see `src/content/README.md`). The bucket is public and
read-only to visitors; only the upload script writes to it.

R2's free tier covers 10 GB of storage, 1M writes and 10M reads a month, with
no egress fees.

## One-time setup (Cloudflare dashboard)

1. **Create the bucket.** R2 Object Storage > Create bucket. Pick a name that
   isn't tied to this project (for example `bernie-assets`), location
   Automatic, storage class Standard.
2. **Make it public.** Open the bucket > Settings > Public access.
   - **Custom domain (recommended):** Custom Domains > Add, e.g.
     `assets.berniesonsahagun.xyz`. This only works when the domain's DNS is
     managed by Cloudflare in the same account. Cloudflare then caches the
     files at its edge.
   - **r2.dev subdomain (quick start):** Public Development URL > Enable. It
     works without moving DNS, but Cloudflare rate-limits it and says it's
     meant for development, so switch to a custom domain before launch.
3. **CORS.** Settings > CORS Policy > Add, and paste `docs/r2-cors.json`. Plain
   `<img>` tags and links don't need CORS; this only matters if the site ever
   `fetch`es an asset or draws one on a canvas.
4. **Upload token.** R2 Object Storage > Manage API tokens > Create API token:
   permission **Object Read & Write**, scoped to this bucket only. Copy the
   **Access Key ID** and **Secret Access Key** (the secret is shown once). The
   **Account ID** is on the R2 overview page.
5. Copy `.env.example` to `.env.local` and fill in the `R2_*` values.

## Uploading

```bash
npm run assets:upload -- --dry-run   # see what would change
npm run assets:upload                # upload new or changed files
```

The script mirrors `public/assets/` to `<bucket>/<R2_PREFIX>/`, sets the
content type, and skips files that are already identical in the bucket. It
never deletes anything.

Cache headers:

- **Images:** `public, max-age=31536000, immutable`. To replace an image,
  give it a new file name and update the key in the JSON, otherwise browsers
  keep the old one for a year.
- **Other files** (the resume PDF): `public, max-age=3600`, so the same file
  name can be overwritten.

Export images as **WebP**, sized for about twice their largest on-screen size
(the About photo is 800 px wide), and put the real pixel `width`/`height` in
the JSON.

## Pointing the site at the bucket

Set `VITE_ASSET_BASE_URL` to the public domain plus the prefix, with no
trailing slash, e.g. `https://assets.berniesonsahagun.xyz/portfolio`.

- **Locally:** in `.env.local`. Leave it empty to load from `public/assets/`.
- **Vercel:** Project "portfolio" > Settings > Environment Variables > add
  `VITE_ASSET_BASE_URL` for Production and Preview, then redeploy. Vite bakes
  it in at build time, so a change needs a new deployment.

Do **not** add the `R2_*` secrets to Vercel: the build doesn't need them.

`public/assets/` stays in the repo as the source of truth and the local
fallback; the bucket is a published copy of it.
