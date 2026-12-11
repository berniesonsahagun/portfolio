/**
 * Shapes of the JSON files in src/content/.
 *
 * The schemas run at dev/build time only (see the content-check plugin in
 * vite.config.ts), so zod never ships to the browser. Components import the
 * inferred types and the typed data from src/content/index.ts.
 *
 * Image and file fields are storage keys relative to the asset base URL
 * (e.g. "projects/togather/cover.webp"), never full URLs. assetUrl() in
 * src/lib/assets.ts turns a key into a URL.
 */
import { z } from "zod";

/** A storage key such as "about/bernie-me.webp": no scheme, no leading slash. */
const assetKey = z
  .string()
  .regex(/^(?!\/)(?![a-z]+:)[\w\-./]+$/i, "must be a relative asset key, not a URL or absolute path");

/**
 * An image from storage. width/height are the file's intrinsic pixel size:
 * set them so the browser reserves space before the image loads.
 */
const image = z.object({
  key: assetKey,
  alt: z.string(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});

const link = z.object({
  label: z.string(),
  url: z.string().url(),
});

/** Big two-tone heading: `lead` in text colour, `accent` in the accent colour. */
const headline = z.object({
  lead: z.string(),
  accent: z.string(),
});

export const viewIdSchema = z.enum(["about", "projects", "contact"]);

/** Fixed labels around the stage and on the main menu window. */
export const siteSchema = z.object({
  brand: z.object({
    title: headline,
    subtitle: z.string(),
  }),
  statusTop: z.string(),
  statusBottom: z.string(),
  version: z.string(),
  menuWindow: z.object({
    title: z.string(),
    kicker: z.string(),
    headline,
    tagline: z.string(),
    hint: z.string(),
  }),
  closeLabel: z.string(),
});

export const profileSchema = z.object({
  name: z.string(),
  shortName: z.string(),
  role: z.string(),
  email: z.string().email(),
  location: z.string().optional(),
  photo: image,
  resume: z.object({
    label: z.string(),
    file: assetKey,
  }),
});

export const menuSchema = z.array(
  z.object({
    id: viewIdSchema,
    label: z.string(),
    file: z.string(),
  }),
);

const experience = z.object({
  title: z.string(),
  company: z.string(),
  location: z.string(),
  start: z.string().regex(/^\d{4}-\d{2}$/, "use YYYY-MM"),
  /** null means "Present". */
  end: z
    .string()
    .regex(/^\d{4}-\d{2}$/, "use YYYY-MM")
    .nullable(),
  employment: z.string().optional(),
  summary: z.string(),
});

export const aboutSchema = z.object({
  window: z.object({
    footer: z.string(),
  }),
  kicker: z.string(),
  headline,
  intro: z.string(),
  bio: z.array(z.string()).min(1),
  cta: z.object({
    label: z.string(),
    view: viewIdSchema,
    note: z.string(),
  }),
  summary: z.string(),
  experience: z.array(experience).min(1),
  education: z.array(
    z.object({
      degree: z.string(),
      honors: z.string().optional(),
      school: z.string(),
      summary: z.string(),
    }),
  ),
  skills: z.object({
    intro: z.array(z.string()),
    groups: z.array(
      z.object({
        name: z.string(),
        items: z.array(
          z.object({
            name: z.string(),
            /** Self-rated, 0 to 100. */
            level: z.number().int().min(0).max(100),
          }),
        ),
      }),
    ),
    soft: z.array(z.string()),
  }),
  interests: z.array(z.string()),
});

const project = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, "use a lowercase slug"),
  title: z.string(),
  /** Card label, e.g. "SaaS". */
  category: z.string(),
  year: z.number().int().nullable(),
  role: z.string(),
  summary: z.string(),
  /** Longer copy for a detail view, one string per paragraph. */
  details: z.array(
    z.object({
      heading: z.string().optional(),
      text: z.string(),
    }),
  ),
  tags: z.array(z.string()),
  image: image.nullable(),
  links: z.array(link),
});

export const projectsSchema = z.object({
  window: z.object({
    footer: z.string(),
  }),
  headline: z.string(),
  intro: z.string(),
  items: z.array(project).min(1),
});

export const socialsSchema = z.array(
  z.object({
    id: z.string(),
    label: z.string(),
    handle: z.string(),
    /** null hides the link until a real profile exists. */
    url: z.string().url().nullable(),
    edge: z.enum(["top", "bottom", "left", "right"]),
    accent: z.enum(["accent", "magenta", "teal"]),
  }),
);

export const contactSchema = z.object({
  window: z.object({
    footer: z.string(),
  }),
  kicker: z.string(),
  headline,
  body: z.string(),
  copyLabel: z.string(),
  copiedLabel: z.string(),
});

/** Every content file, keyed by file name, for the build-time check. */
export const contentSchemas = {
  "site.json": siteSchema,
  "profile.json": profileSchema,
  "menu.json": menuSchema,
  "about.json": aboutSchema,
  "projects.json": projectsSchema,
  "socials.json": socialsSchema,
  "contact.json": contactSchema,
} as const;

export type Image = z.infer<typeof image>;
export type ViewId = z.infer<typeof viewIdSchema>;
export type Site = z.infer<typeof siteSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type MenuItem = z.infer<typeof menuSchema>[number];
export type About = z.infer<typeof aboutSchema>;
export type Experience = About["experience"][number];
export type Projects = z.infer<typeof projectsSchema>;
export type Project = Projects["items"][number];
export type Social = z.infer<typeof socialsSchema>[number];
export type Contact = z.infer<typeof contactSchema>;
