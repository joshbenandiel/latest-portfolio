/** Ids of page sections, shared by the elements and the links to them. */
export const SECTION_ID = {
  main: "main",
  projects: "projects",
  about: "about",
  contact: "contact",
} as const;

export const ROUTE = {
  home: "/",
  projects: `/#${SECTION_ID.projects}`,
  about: `/#${SECTION_ID.about}`,
  contact: `/#${SECTION_ID.contact}`,
  project: (slug: string) => `/projects/${slug}`,
} as const;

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
