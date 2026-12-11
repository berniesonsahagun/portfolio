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

Images and files are **storage keys**, such as `about/bernie-me.jpg`, never
full URLs. They resolve against the asset base URL (issue #4).

## Still placeholder

- `socials.json`: Behance, Dribbble and Instagram have `url: null` and made-up
  handles. Fill them in, or delete the entries if you don't use them.
- `projects.json`: every `image` is `null` and every `year` is `null` until
  cover art and dates exist.
- Copy written for the new design rather than taken from the old site:
  `site.json` tagline and kicker, `about.json` headline/intro/cta,
  `contact.json` headline and body, project `summary` one-liners, and
  `category` labels.
- `profile.json` photo and resume keys point at files that are still in
  `src/assets/` until the bucket is set up (#4/#5).
