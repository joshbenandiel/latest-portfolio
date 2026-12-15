import { ArtObject } from "@/constants/objects";
import { ART } from "@/constants/routes";

/** Color of the panel behind a project's artwork. Matches the --clay tokens. */
export enum Panel {
  Violet = "violet",
  Blue = "blue",
  Teal = "teal",
}

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  dates: string;
  technology: string[];
  links: string;
  result: string;
  problem: string;
  decision: string;
  lookingBack: string;
  /** Image path, and what it shows. Replace with a real screenshot. */
  cover: string;
  coverAlt: string;
  /** Live 3D version of the cover. Remove it when the cover is a screenshot. */
  coverObject?: ArtObject;
  panel: Panel;
};

/* Text in [brackets] is a placeholder, shared until each project has its own. */
const PLACEHOLDER = {
  summary: "[What this project is and who it is for, in one sentence.]",
  role: "[Your role]",
  dates: "[Dates]",
  technology: ["[Tool]", "[Tool]", "[Tool]"],
  links: "[Live site, source code]",
  result: "[What changed because of it]",
  problem:
    "[Who had the problem, and what was it costing them? Then the limits you worked within: time, budget, existing systems, team size.]",
  decision:
    "[The most important choice you made. What did you choose, what did you reject, and why? This is the part hiring managers read most closely.]",
  lookingBack: "[What you would do differently if you started again today.]",
};

export const projects: Project[] = [
  {
    ...PLACEHOLDER,
    slug: "project-one",
    title: "Project One",
    cover: ART.laptop,
    coverAlt: "Placeholder artwork: a 3D laptop",
    coverObject: ArtObject.Laptop,
    panel: Panel.Violet,
  },
  {
    ...PLACEHOLDER,
    slug: "project-two",
    title: "Project Two",
    cover: ART.phone,
    coverAlt: "Placeholder artwork: a 3D phone with a chat bubble",
    coverObject: ArtObject.Phone,
    panel: Panel.Blue,
  },
  {
    ...PLACEHOLDER,
    slug: "project-three",
    title: "Project Three",
    cover: ART.chart,
    coverAlt: "Placeholder artwork: a 3D bar chart",
    coverObject: ArtObject.Chart,
    panel: Panel.Teal,
  },
];
