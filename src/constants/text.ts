/*
 * All interface text. Project content lives in src/content instead.
 * Anything in [brackets] is a placeholder to replace with real information.
 */

import type { Home } from "@/content/demos";

export const SITE = {
  title: "Josh Jacinto | Frontend developer for web and mobile apps",
  /** Search results cut this off after about 155 characters. */
  description:
    "Josh Jacinto is a frontend developer building web and mobile apps with React, Next.js and React Native. See selected projects, skills and experience.",
  ownerName: "Josh Jacinto",
  jobTitle: "Frontend developer",
  employer: "Sovrun",
  language: "en",
  locale: "en_US",
  firstName: "Josh",
} as const;

/** Describes the picture shown when the site is shared. */
export const SHARE =
  "Josh Jacinto, frontend developer for web and mobile apps, drawn as an anime character typing on a glowing keyboard";

export const NAV = {
  skipLink: "Skip to content",
  mainLabel: "Main",
  projects: "Projects",
  about: "About",
  contact: "Contact",
} as const;

export const INTRO = {
  label: "Introduction",
  greeting: "Hi, I’m",
  statement: "Frontend developer building web and mobile apps.",
  availability: "Open to new web and mobile work.",
  contactButton: "Contact me",
} as const;

export const CHARACTER = {
  description: "Anime-style developer with short black hair, glasses and a hoodie, typing on a glowing keyboard",
} as const;

/** What the character says. One line at a time, short enough for one row on a phone. */
export const SPEECH = {
  lines: ["Hi, I’m Josh!", "I build web and mobile apps.", "Scroll down for my projects."],
  contact: "Let’s talk!",
  blueprint: "This is how I built it.",
} as const;

/** Blueprint mode. The keys of `parts` are the values of BlueprintPart. */
export const BLUEPRINT = {
  switch: "Blueprint",
  hintMouse: "Click a blue tag to see how it’s made",
  hintTouch: "Tap a blue tag to see how it’s made",
  close: "Close details",
  tools: "Built with",
  source: "Open the file on GitHub",
  size: (width: number, height: number) => `${width} × ${height}`,
  pixels: (value: number) => `${value}px`,
  measures: { size: "Size", padding: "Padding", gap: "Gap", radius: "Radius", title: "Title text" },
  parts: {
    Intro: {
      about: "The greeting splits apart as you scroll. A small script writes the scroll progress to one CSS variable, and CSS does the rest.",
      tools: ["React", "CSS"],
    },
    Character: {
      about: "One flat illustration, brought to life by a shader. It moves parts of the picture to blink, talk, type and look at your cursor.",
      tools: ["WebGL 2", "GLSL", "TypeScript"],
    },
    ProjectCard: {
      about: "Each project is a sticky screen. One number, how far the visitor has scrolled, puts the app together in 3D, takes it apart and tilts the screen. The movement itself is CSS.",
      tools: ["React", "CSS"],
    },
    DrinkStore: {
      about: "The cart is a list of drinks. Each one added to the list flies along a curve from the shelf to the next free place in the crate.",
      tools: ["React", "Three.js", "React Three Fiber", "TypeScript"],
    },
    VoiceRoom: {
      about: "The guests follow a script. Two sine waves move the mouth and the ring of whoever is talking, so it looks like speech.",
      tools: ["React", "Three.js", "React Three Fiber", "TypeScript"],
    },
    HomeFinder: {
      about: "The filters give every home a yes or no. The 3D map only gets that list, and each home eases up or down to match it.",
      tools: ["React", "Three.js", "React Three Fiber", "TypeScript"],
    },
    HorseRace: {
      about: "The result is drawn at the start. After that, one formula turns the time into a place on the track, so the 3D scene and the progress bars always agree.",
      tools: ["React", "Three.js", "React Three Fiber", "TypeScript"],
    },
    Process: {
      about: "Eight blocks fly between three layouts: the design, the code and the finished app. Each block knows its place in all of them.",
      tools: ["Three.js", "React Three Fiber", "TypeScript"],
    },
    About: {
      about: "Words light up as you read. Each one knows its place in the paragraph, and CSS works out the color.",
      tools: ["React", "CSS"],
    },
    LetterStory: {
      about: "On larger screens, the envelope follows your answers in the form. Every movement eases toward a target, so it can change direction halfway.",
      tools: ["Three.js", "React Three Fiber", "TypeScript"],
    },
    ContactForm: {
      about: "Two taps write an email for you. The site stores and sends nothing, so it needs no server.",
      tools: ["React", "TypeScript"],
    },
  },
} as const;

export const WORK = {
  title: "Selected projects",
  note: "The pictures are illustrations of each kind of app, not screenshots.",
  role: "Role",
  platforms: "Platforms",
  stack: "Stack",
  /** The keys are the values of Demo. */
  play: {
    drinkStore: "Fill a crate",
    voiceRoom: "Join the room",
    horseRace: "Play a quick race",
    homeFinder: "Find a home",
  },
  loading: "Loading the demo",
} as const;

/** Shared by the demos. Each demo also has a note, which must keep saying what is not real. */
export const DEMO = {
  close: "Close the demo",
} as const;

export const STORE = {
  ask: "Pick your drinks",
  added: (name: string) => `${name} added`,
  full: "That’s a full crate!",
  ordered: (count: number) => (count === 1 ? "1 drink on its way!" : `${count} drinks on their way!`),
  price: (price: number, count: number) => (count > 0 ? `$${price} × ${count}` : `$${price}`),
  add: "+",
  order: (total: number) => `Order $${total}`,
  note: "A demo made for this site. Nothing is really ordered.",
} as const;

/** `guests` and `seat` follow SEATS in src/content/demos.ts. */
export const ROOM = {
  joined: "You joined the room",
  guests: ["Pixel", "You", "Nova", "Byte"],
  talk: [
    { seat: 0, says: "Welcome in! Can you hear us?" },
    { seat: 3, says: "Loud and clear." },
    { seat: 2, says: "Send a reaction, don’t be shy." },
    { seat: 0, says: "My cat just joined the call." },
    { seat: 3, says: "Is your cat muted?" },
    { seat: 2, says: "The cat is never muted." },
  ],
  reactions: { heart: "Heart", star: "Star", note: "Music", spark: "Sparkle" },
  sent: {
    heart: "You sent a heart",
    star: "You sent a star",
    note: "You sent some music",
    spark: "You sent a sparkle",
  },
  count: (count: number) => `Reactions: ${count}`,
  note: "A demo made for this site. The guests follow a script.",
} as const;

export const FINDER = {
  found: (count: number, total: number) =>
    count === 0 ? "No homes match. Try a higher price." : `${count} of ${total} homes ${count === 1 ? "matches" : "match"}`,
  home: ({ kind, bedrooms, price }: Home) =>
    `${bedrooms}-bedroom ${kind}, $${price}k`,
  upTo: (price: number) => `Up to $${price}k`,
  bedrooms: "Bedrooms",
  any: "Any",
  orMore: (bedrooms: number) => `${bedrooms}+`,
  show: "Show me one",
  next: "Next home",
  note: "A demo made for this site. The homes are made up.",
} as const;

/** The points have no value, and the note must keep saying that no money is involved. */
export const RACE = {
  ask: "Which horse will win?",
  cheer: (name: string) => `Go, ${name}!`,
  won: (name: string, points: number) => `${name} wins! +${points} points`,
  lost: (name: string) => `${name} wins. Try again!`,
  places: ["1st", "2nd", "3rd", "4th"],
  prize: (points: number) => `${points} points`,
  points: (points: number) => `Points: ${points}`,
  note: "A demo made for this site. Free to play, no real money.",
  again: "Race again",
} as const;

export const PROCESS = {
  title: "How I work",
  design: {
    title: "Design",
    body: "I start from your Figma design and follow its layout, colors, type and spacing.",
  },
  build: {
    title: "Build",
    body: "I build in TypeScript with React and Next.js for the web, and React Native for iOS and Android. Layouts are made for phones as well as desktops.",
  },
  launch: {
    title: "Launch",
    body: "I’ve used Vitest to test key flows before release, then Sentry and Firebase to track errors and usage afterwards.",
  },
} as const;

export const ABOUT = {
  title: "About me",
  statement:
    "I build web and mobile apps with React, Next.js and React Native. So far that includes online stores, property listings, live voice and video rooms, and real-time betting. I often build both the app customers use and the admin tools behind it.",
  skillsTitle: "Skills",
  skills: [
    {
      group: "Use regularly",
      items: [
        "React",
        "Next.js",
        "React Native",
        "Expo",
        "TypeScript",
        "Redux Toolkit",
        "TanStack Query",
        "Tailwind CSS",
        "Radix UI",
        "React Hook Form",
        "Firebase",
      ],
    },
    {
      group: "Have worked with",
      items: [
        "Zustand",
        "Redux-Saga",
        "Server-Sent Events",
        "Agora",
        "AG Grid",
        "Material UI",
        "Sass",
        "Vitest",
        "Sentry",
        "AppsFlyer",
        "Stripe",
        "PayPal",
        "wagmi",
      ],
    },
  ],
  experienceTitle: "Experience",
  experience: [
    {
      dates: "January 2026 – Present",
      role: "Frontend engineer, Sovrun",
      note: "Build betting games that run inside partner casino sites, and marketing websites.",
    },
    {
      dates: "October 2023 – January 2026",
      role: "Mobile and frontend developer, Playfriends",
      note: "Built the web app, the iOS and Android app, and a Telegram mini app for live voice and video rooms.",
    },
    {
      dates: "February 2024 – November 2025",
      role: "React Native and frontend developer, Thirst (part-time)",
      note: "Built the online store, the iOS and Android app, and the admin and store portals.",
    },
    {
      dates: "November 2024 – October 2025",
      role: "React Native and frontend developer, Asia Manila Prime Properties (part-time)",
      note: "Built the property listings website, the iOS and Android app, and chat for clients and brokers.",
    },
    {
      dates: "July 2022 – October 2023",
      role: "React web developer, MetaverseGo",
      note: "Built login, wallet, marketplace, game pass and rewards screens for a web3 gaming app.",
    },
  ],
} as const;

export const CONTACT = {
  title: "Let’s talk",
  body: "Looking for a frontend developer? Tell me what you need.",
  email: "joshjacinto22@gmail.com",
  github: "GitHub",
  linkedin: "LinkedIn",
} as const;

/** Two questions to tap through. Each answer adds one sentence, and the visitor can edit the result. */
export const CONTACT_FORM = {
  steps: [
    {
      text: "What do you need a frontend developer for?",
      choices: [
        { label: "Full-time role", says: "I’m looking for a frontend developer for a full-time role." },
        { label: "Part-time role", says: "I’m looking for a frontend developer for a part-time role." },
        { label: "Freelance project", says: "I’m looking for a frontend developer for a freelance project." },
        { label: "Something else", says: "I’d like to talk about working together." },
      ],
    },
    {
      text: "Web or mobile?",
      choices: [
        { label: "Web", says: "It’s for the web." },
        { label: "Mobile", says: "It’s for a mobile app." },
        { label: "Both", says: "It’s for web and mobile." },
        { label: "Not sure yet", says: "We can talk about whether it’s web or mobile." },
      ],
    },
  ],
  progress: (step: number, total: number) => `${step} of ${total}`,
  ready: "Your message is ready.",
  hint: "Send it as it is, or make it your own.",
  /** Email links break when they are too long. */
  longest: 1000,
  subject: "Looking for a frontend developer",
  greeting: "Hi Josh,",
  send: "Open email",
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Copying didn’t work. Please use Open email.",
  back: "Back",
} as const;
export const NOT_FOUND = {
  title: "Page not found",
  message: "This page doesn’t exist, or it has moved.",
  homeLink: "Go to the home page",
} as const;
