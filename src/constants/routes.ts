/** The public address of the site, used in share previews, the sitemap and search results. */
export const SITE_URL = "https://joshjacinto.dev";

/** Ids of page sections, shared by the elements and the links to them. */
export const SECTION_ID = {
  main: "main",
  projects: "projects",
  about: "about",
  contact: "contact",
} as const;

export const ROUTE = {
  home: "/",
  sitemap: "/sitemap.xml",
  blueprintCode: "/blueprint.json",
  projects: `/#${SECTION_ID.projects}`,
  about: `/#${SECTION_ID.about}`,
  contact: `/#${SECTION_ID.contact}`,
} as const;

/** The picture shown when the site is shared, 1200 by 630. Drawn in docs/art/social.html. */
export const SHARE_IMAGE = "/social/home.jpg";

/** Ways to reach the owner. These are public. */
export const CONTACT_LINK = {
  email: "mailto:joshjacinto22@gmail.com",
  github: "https://github.com/joshbenandiel",
  /** The code of this site. Add a file path to open that file. */
  source: "https://github.com/joshbenandiel/latest-portfolio/blob/main",
  linkedin: "https://www.linkedin.com/in/joshua-jacinto-b357541b2/",
} as const;

/** The same picture as a line drawing on a transparent background, for blueprint mode. */
export const lineArt = (src: string) => src.replace("/art/", "/art/lines/");

/** One layer of a project picture, such as its window or phone. */
export const layerArt = (src: string, layer: string) => src.replace(".webp", `/${layer}.webp`);

/** Files in public/. */
export const ART = {
  character: "/art/character.webp",
  logo: "/art/logo.webp",
  /** The person cut out of the artwork, which is animated. */
  developer: "/art/developer.webp",
  design: "/art/design.webp",
  build: "/art/build.webp",
  launch: "/art/launch.webp",
  store: "/art/store.webp",
  social: "/art/social.webp",
  games: "/art/games.webp",
  property: "/art/property.webp",
  envelope: "/art/envelope.webp",
} as const;
