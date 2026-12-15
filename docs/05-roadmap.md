# Roadmap

Each phase ends with something that can be checked. Don't start a phase until the previous one is done.

Exception: the pages in phase 3 were designed and built with placeholder text before phase 1 was finished. Phase 1 comes next. A page counts as done only once it has real content.

## Phase 1: Content

- [ ] Fill in the basics and introduction in [02-content.md](02-content.md)
- [ ] Choose two or three projects and answer the five questions for each
- [ ] Collect screenshots and confirm permission to use them
- [ ] Update the resume PDF
- [ ] Confirm the assumptions in [01-brief.md](01-brief.md) and [04-technical.md](04-technical.md)

**Done when:** two projects are complete and no `TODO` remains in the basics.

## Phase 2: Foundation

- [x] Create the Next.js project
- [ ] Create the Git repository
- [x] Add design tokens, fonts and the base layout
- [ ] Add the project schema
- [ ] Set up automated checks and preview deployments

**Done when:** a page using the real fonts and colors is live on a preview URL, and all checks pass.

## Phase 3: Pages

- [ ] Project page, using the first real project
- [ ] Home page
- [x] Choose the character artwork and animate it
- [ ] Remaining projects
- [ ] 404 page

The project page comes first because it is the hardest to get right and carries the most weight with the primary audience.

**Done when:** every page works with real content at 360px, 768px and 1440px.

## Phase 4: Quality

- [ ] Meet every [quality target](04-technical.md#quality-targets)
- [ ] Use the whole site with only a keyboard, then with a screen reader
- [ ] Test in Chrome, Firefox and Safari, and on a real phone
- [ ] Proofread everything aloud
- [ ] Complete the privacy check in [02-content.md](02-content.md#privacy-check)
- [ ] Run the ten-second test with three people

**Done when:** every box is ticked and any problems found are fixed.

## Phase 5: Launch

- [ ] Connect the domain and confirm HTTPS
- [ ] Check the social preview by sharing the link privately
- [ ] Submit the sitemap to Google Search Console
- [ ] Add the link to GitHub, LinkedIn and the resume

**Done when:** the site is live on its own domain and linked from all three.

## After launch

Consider these only with a clear reason:

- Blog, once three posts are written
- Theme toggle, if visitors ask for one
- Cookieless analytics, if the numbers would change a decision

Every three months: check the links, update dependencies, and replace the weakest project if there is a better one.
