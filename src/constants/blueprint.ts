/** The parts of the site that blueprint mode explains. The values are the names of the components. */
export enum BlueprintPart {
  Intro = "Intro",
  Character = "Character",
  ProjectCard = "ProjectCard",
  DrinkStore = "DrinkStore",
  VoiceRoom = "VoiceRoom",
  HorseRace = "HorseRace",
  HomeFinder = "HomeFinder",
  Process = "Process",
  About = "About",
  LetterStory = "LetterStory",
  ContactForm = "ContactForm",
}

/** A few real lines of a source file. The build fails if the first line is not there exactly once. */
export type Excerpt = { file: string; from: string; lines: number };

export const BLUEPRINT_SOURCE: Record<BlueprintPart, Excerpt> = {
  [BlueprintPart.Intro]: { file: "src/components/Intro.module.css", from: ".greeting span:first-child {", lines: 10 },
  [BlueprintPart.Character]: { file: "src/components/character/CharacterCanvas.tsx", from: "// Two waves of", lines: 3 },
  [BlueprintPart.ProjectCard]: {
    file: "src/components/Projects.module.css",
    from: "@media (min-width: 768px) and (min-height",
    lines: 11,
  },
  [BlueprintPart.DrinkStore]: { file: "src/components/three/StoreScene.tsx", from: "group.current.position.set(", lines: 5 },
  [BlueprintPart.VoiceRoom]: { file: "src/components/three/RoomScene.tsx", from: "// Two waves of", lines: 3 },
  [BlueprintPart.HomeFinder]: { file: "src/components/demos/HomeFinder.tsx", from: "HOMES.map(", lines: 3 },
  [BlueprintPart.HorseRace]: { file: "src/components/demos/race.ts", from: "if (time < finish) {", lines: 6 },
  [BlueprintPart.Process]: { file: "src/components/three/ScreenStory.tsx", from: "const PARTS: Part[] = [", lines: 10 },
  [BlueprintPart.About]: { file: "src/components/About.module.css", from: "/* Words go from muted", lines: 5 },
  [BlueprintPart.LetterStory]: { file: "src/components/three/LetterStory.tsx", from: "// Open the flap before", lines: 5 },
  [BlueprintPart.ContactForm]: { file: "src/components/ContactForm.tsx", from: "const pick = (choice", lines: 6 },
};
