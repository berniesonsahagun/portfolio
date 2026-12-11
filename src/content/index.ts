/**
 * Typed site content. Components import from here, never from the JSON files.
 *
 * The JSON is checked against src/content/schema.ts when Vite starts, on every
 * edit in dev, and before a build (see vite.config.ts), so the casts below are
 * backed by a real check without shipping zod to the browser.
 */
import type {
  About,
  Contact,
  MenuItem,
  Profile,
  Projects,
  Site,
  Social,
} from "./schema";

import aboutJson from "./about.json";
import contactJson from "./contact.json";
import menuJson from "./menu.json";
import profileJson from "./profile.json";
import projectsJson from "./projects.json";
import siteJson from "./site.json";
import socialsJson from "./socials.json";

export const site = siteJson as Site;
export const profile = profileJson as Profile;
export const menu = menuJson as MenuItem[];
export const about = aboutJson as About;
export const projects = projectsJson as Projects;
export const socials = socialsJson as Social[];
export const contact = contactJson as Contact;

export type * from "./schema";
