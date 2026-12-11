# Site content

All copy, links and image keys live in these JSON files. Edit them here; no
component should need to change for a content edit.

| File | What it holds |
| --- | --- |
| `site.json` | Brand, status labels and the main menu window text |
| `profile.json` | Name, role, email, photo and resume keys |
| `menu.json` | The three menu items, in order |
| `about.json` | About window, bio, CV (experience, education), skills, interests |
| `projects.json` | Projects window and the project list |
| `socials.json` | Edge links: `edge` is `top`, `bottom`, `left` or `right`; `url: null` hides one |
| `contact.json` | Contact window text |

Shapes are defined with zod in `schema.ts`. Vite checks every file against its
schema on start-up, on save in dev, and before `npm run build`, so a typo fails
loudly instead of breaking a window. Import the typed data from
`@/content` (`src/content/index.ts`).

Images and files are **storage keys**, such as `about/bernie-me.webp`, never
full URLs. Give images `width` and `height` (the file's pixel size) so the
layout doesn't jump while they load.

## Images and files

Keys resolve with `assetUrl(key)` from `src/lib/assets.ts`; render images with
`<AssetImage image={...} />` from `src/components/AssetImage`, which adds alt
text, size and `loading="lazy"`.

- **`VITE_ASSET_BASE_URL` set** (e.g. `https://assets.example.com/portfolio`):
  `about/bernie-me.webp` loads from
  `https://assets.example.com/portfolio/about/bernie-me.webp`. Changing the
  variable and rebuilding moves every image to the new host.
- **Unset** (local dev): keys load from `public/assets/`, so
  `about/bernie-me.webp` is `public/assets/about/bernie-me.webp`.

To set it locally, copy `.env.example` to `.env.local`. In production, set it
in the hosting provider's environment settings.

## Still placeholder

- `socials.json`: Behance, Dribbble and Instagram have `url: null` and made-up
  handles. Fill them in, or delete the entries if you don't use them.
- `projects.json`: every `image` is `null` and every `year` is `null` until
  cover art and dates exist.
- Copy written for the new design rather than taken from the old site:
  `site.json` tagline and kicker, `about.json` headline/intro/cta,
  `contact.json` headline and body, project `summary` one-liners, and
  `category` labels.
- `profile.json` photo and resume are served from `public/assets/` until the
  bucket is set up (#5).
