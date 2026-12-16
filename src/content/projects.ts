import { GAMES_PIECES, type Piece, PROPERTY_PIECES, SOCIAL_PIECES, STORE_PIECES } from "@/constants/covers";
import { ART } from "@/constants/routes";

/** Color of a project's screen. Matches the --clay tokens. */
export enum Panel {
  Violet = "violet",
  Blue = "blue",
  Teal = "teal",
  Indigo = "indigo",
}

/** A small game or tool made for this site. It opens in place of the project's picture. */
export enum Demo {
  DrinkStore = "drinkStore",
  VoiceRoom = "voiceRoom",
  HorseRace = "horseRace",
  HomeFinder = "homeFinder",
}

export type Project = {
  /** The kind of product, not the client's name. */
  title: string;
  summary: string;
  role: string;
  platforms: string;
  /** The main tools. */
  stack: string[];
  /** Image path, and what it shows. Drawn in docs/art/covers.html. */
  cover: string;
  coverAlt: string;
  /** The parts of the picture that rise out of the app window. */
  pieces: Piece[];
  panel: Panel;
  demo: Demo;
};

export const projects: Project[] = [
  {
    title: "Online drinks store",
    summary: "A store on web, iOS and Android where people browse shops and brands, order and pay.",
    role: "Frontend and mobile developer",
    platforms: "Web, iOS and Android",
    stack: [
      "Next.js",
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "Firebase",
      "AG Grid",
    ],
    cover: ART.store,
    pieces: STORE_PIECES,
    coverAlt: "Illustration of a drinks store on a website, with a shopping cart on a phone",
    panel: Panel.Violet,
    demo: Demo.DrinkStore,
  },
  {
    title: "Live social app",
    summary: "A social platform where people join live voice and video rooms, message each other and buy in-app items.",
    role: "Frontend and mobile developer",
    platforms: "Web, iOS, Android and Telegram",
    stack: [
      "Next.js",
      "React Native",
      "TypeScript",
      "Agora",
      "Firebase",
      "Redux Toolkit",
      "TanStack Query",
      "Stripe",
      "Vitest",
    ],
    cover: ART.social,
    pieces: SOCIAL_PIECES,
    coverAlt: "Illustration of a live video room on a website, with a voice room on a phone",
    panel: Panel.Blue,
    demo: Demo.VoiceRoom,
  },
  {
    title: "Betting games",
    summary: "Three betting games that run inside partner casino sites: a race game, a tennis game and live horse racing.",
    role: "Frontend engineer, Sovrun",
    platforms: "Web, on phones and desktops",
    stack: [
      "Next.js",
      "TypeScript",
      "Server-Sent Events",
      "Zustand",
      "TanStack Query",
      "Tailwind CSS",
      "Vitest",
    ],
    cover: ART.games,
    pieces: GAMES_PIECES,
    coverAlt: "Illustration of a live horse race on a website, with a tennis prediction game on a phone",
    panel: Panel.Teal,
    demo: Demo.HorseRace,
  },
  {
    title: "Property listings",
    summary: "A website and mobile app where people search for properties, send inquiries and chat with the team.",
    role: "Frontend and mobile developer",
    platforms: "Web, iOS and Android",
    stack: [
      "Next.js",
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "React Hook Form",
      "Tailwind CSS",
      "Firebase",
      "TipTap",
    ],
    cover: ART.property,
    pieces: PROPERTY_PIECES,
    coverAlt: "Illustration of property listings and a map on a website, with one home on a phone",
    panel: Panel.Indigo,
    demo: Demo.HomeFinder,
  },
];
