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

export const MOTION = {
  pause: "Pause animation",
  play: "Play animation",
} as const;

export const WORK = {
  title: "Selected projects",
  role: "Role",
  result: "Result",
  technology: "Technology",
} as const;

export const PROCESS = {
  title: "How I work",
  design: {
    title: "Design",
    body: "[How you turn a problem into a plan: research, sketches, prototypes. One or two sentences.]",
  },
  build: {
    title: "Build",
    body: "[How you build it: the tools you use and what you care about most. One or two sentences.]",
  },
  launch: {
    title: "Launch",
    body: "[How you ship it and what happens afterwards: testing, measuring, improving. One or two sentences.]",
  },
} as const;

export const ABOUT = {
  title: "About me",
  statement:
    "[Two or three sentences about what you do now and how you got here. Keep it personal and specific, the way you would explain it to someone you just met.]",
  skillsTitle: "Skills",
  skills: [
    { group: "Use regularly", items: ["[Skill]", "[Skill]", "[Skill]", "[Skill]"] },
    { group: "Have worked with", items: ["[Skill]", "[Skill]", "[Skill]"] },
  ],
  experienceTitle: "Experience",
  experience: [
    { dates: "[Dates]", role: "[Role, organisation]", note: "[One thing you achieved]" },
    { dates: "[Dates]", role: "[Role or course, organisation]", note: "[One thing you achieved]" },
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
  dates: "Dates",
  technology: "Technology",
  links: "Links",
  problem: "Problem and constraints",
  decision: "Key decision",
  result: "Result",
  lookingBack: "Looking back",
  next: "Next project",
} as const;

export const NOT_FOUND = {
  title: "Page not found",
  message: "This page doesn’t exist, or it has moved.",
  homeLink: "Go to the home page",
} as const;
