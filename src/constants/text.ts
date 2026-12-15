/*
 * All interface text. Project content lives in src/content instead.
 * Anything in [brackets] is a placeholder to replace with real information.
 */

export const SITE = {
  title: "Josh Jacinto, frontend developer",
  description: "Josh Jacinto is a frontend developer who builds web and mobile apps.",
  ownerName: "Josh Jacinto",
  firstName: "Josh",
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
  availability: "[Available for: full-time, freelance or remote]",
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
    body: "[How you turn a problem into a plan: research, sketches, prototypes. One or two sentences.]",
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
  body: "[What people should contact you about, and how soon you usually reply.]",
  email: "[your email]",
  github: "[GitHub]",
  linkedin: "[LinkedIn]",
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
