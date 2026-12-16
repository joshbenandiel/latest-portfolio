/*
 * All interface text. Project content lives in src/content instead.
 * Anything in [brackets] is a placeholder to replace with real information.
 */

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

/** Describes the pictures shown when a page is shared. */
export const SHARE = {
  home: "Josh Jacinto, frontend developer for web and mobile apps, drawn as an anime character typing on a glowing keyboard",
  project: (title: string, platforms: string) => `${title} by Josh Jacinto. ${platforms}.`,
} as const;

export const NAV = {
  skipLink: "Skip to content",
  mainLabel: "Main",
  projects: "Projects",
  about: "About",
  contact: "Contact",
  resume: "Resume",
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
} as const;

export const WORK = {
  title: "Selected projects",
  role: "Role",
  platforms: "Platforms",
  stack: "Stack",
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
export const PROJECT_PAGE = {
  role: "Role",
  platforms: "Platforms",
  coverNote: "An illustration of this kind of app, not a screenshot.",
  built: "What I built",
  stack: "Stack, and what I used it for",
  next: "Next project",
} as const;

export const NOT_FOUND = {
  title: "Page not found",
  message: "This page doesn’t exist, or it has moved.",
  homeLink: "Go to the home page",
} as const;
