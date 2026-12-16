# Content

Replace each `TODO`. Write the way you would explain it to a colleague. Rough notes are enough to start; we edit afterwards.

Only true, checkable statements go on the site. If you don't have a number, describe what changed instead of estimating one.

On the site, unfinished text appears in `[brackets]`. Interface text is in `src/constants/text.ts` and projects are in `src/content/projects.ts`. Search for `[` in both before launch: none should remain.

## Basics

| Field | Value |
| --- | --- |
| Name to display | Josh Jacinto ("Josh" in the greeting) |
| Role or target role | Frontend developer, web and mobile apps |
| Location and time zone | TODO (city and country only) |
| Available for | Open to new web and mobile work. TODO: confirm full-time, part-time or freelance, and remote |
| Public email | joshjacinto22@gmail.com |
| GitHub | https://github.com/joshbenandiel |
| LinkedIn | https://www.linkedin.com/in/joshua-jacinto-b357541b2/ |
| Domain name | TODO (own one, or still to buy) |
| Resume PDF | TODO |

## Introduction

One sentence, 20 words at most: what you build, and for whom.

> Frontend developer building web and mobile apps.

Still to add: for whom, and what you do best.

Pattern: "I build [what] for [whom], with a focus on [what you do best]."

Avoid "passionate", "creative", "results-driven" and similar words. Anyone can claim them, so they tell the reader nothing.

## Character

| Field | Value |
| --- | --- |
| Source | TODO (made by you, commissioned, or bought) |
| License | TODO (must allow use on a public website) |
| What it shows | Anime-style developer with short black hair, glasses, a hoodie and headphones, typing on a glowing keyboard |
| Files | Original: `docs/art/developer-original.webp`. The site uses its parts: the person and six floating shapes, in `public/art/` |

The illustration was supplied on 15 December 2026. Fill in its source and license before launch.

## Featured projects

The projects show the stack. They describe the kind of product and do not name the client. The exception is Sovrun, named by request on 16 December 2026. The text is in `src/content/projects.ts`.

| Project | Based on |
| --- | --- |
| Online drinks store | Online store work from the resume notes |
| Live social app | Voice and video room work from the resume notes |
| Betting games | RNG Race, Interactive Tennis and Live Horse Racing, made at Sovrun, plus marketing websites |
| Property listings | Property website and app work from the resume notes |

The pictures are illustrations with invented screens, and the projects section says so. Their source is `docs/art/covers.html`. Use real screenshots only with permission.

Each card also opens a small demo. The texts are in `STORE`, `ROOM`, `RACE` and `FINDER` in `src/constants/text.ts`, and the drinks, guests, horses and homes are in `src/content/demos.ts`. All of them are made up. The demos were made for this site and are not parts of the client projects. The note below each demo must keep saying that it is a demo, and what is not real about it.

Optional, and useful to clients: one true result per project, with a number if there is one.
## About

Two short paragraphs, 120 words at most. The text is in `ABOUT` in `src/constants/text.ts`.

1. What you do now: done. How you got here: TODO
2. How you like to work, plus one personal detail: TODO

## How I work

One or two sentences for each step, in `PROCESS` in `src/constants/text.ts`.

- Design: done
- Build: done
- Launch: done

## Skills

List only what you would be comfortable being interviewed on. The list is in `ABOUT.skills`. It was sorted from the resume notes: tools used in current roles are under "Use regularly". TODO: confirm the sorting.

## Experience and education

The text is in `ABOUT.experience`. Dates and titles come from LinkedIn (15 December 2026), and the two must match.

- TODO: what the Sovrun marketing websites were for, with links if they are public
- TODO: education, if it should be shown
- Pour Kings is left out because it is not on LinkedIn
## Privacy check

The site is public. Before launch, confirm it does not include:

- Home address, personal phone number, date of birth or ID documents
- Client names, data or screenshots without permission
- Passwords, API keys or private links visible in screenshots or code
- Hidden location data in photos
