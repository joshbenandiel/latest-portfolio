# Technical plan

## Stack

| Area | Choice | Why | Rejected |
| --- | --- | --- | --- |
| Framework | Next.js (App Router), exported as static HTML | The code itself shows React and Next.js experience to employers | Astro: sends far less JavaScript, but shows less React work |
| Language | TypeScript, strict | Catches mistakes in components and content | Plain JavaScript |
| Styling | Plain CSS with custom properties and CSS Modules | A small site with fixed design tokens; CSS Modules scope styles per component | Tailwind: reasonable, but an extra layer at this size |
| Content | Files in `src/content`, currently typed TypeScript | Versioned with the code and checked at build time | Hosted CMS: an extra service for one author |
| Character | One WebGL 2 shader, no library | Animates the finished illustration, smooth and light enough for phones | Live2D or Spine: richer movement, but the artwork must be cut into layers, and both need a license |
| 3D objects | Three.js, React Three Fiber and Drei | Real-time 3D written as React components | Spline: less code, but heavier and less control |
| Hosting | Cloudflare Workers static assets, set up in `wrangler.jsonc` | Static hosting with preview deployments, and no server code | Vercel and Netlify: equally workable |
| Package manager | npm | Comes with Node.js | pnpm: no real benefit here |

Use the current stable versions when the project is created, and commit the lockfile.

> The framework changed from Astro to Next.js in December 2026. The cost is the React runtime on every page, so the JavaScript target below went from 10 KB to 150 KB. Still open: whether long project text needs Markdown, which would add a dependency.

## Structure

```text
portfolio/
  docs/                 Planning documents
  public/               art/: character artwork, still images of the 3D objects; resume.pdf (to be added later)
  src/
    app/                Layout, home page, not-found
    components/         One file per section, plus Header, Character, Holograms and Cover
    components/character/  The shader that animates the illustration
    components/demos/   The demos in the projects: their shared panel, controls and rules
    components/three/   3D scenes, objects and lighting
    constants/          text.ts: interface text; routes.ts: links and section ids; media.ts: media queries
    content/            projects.ts: project type and data; demos.ts: what the demos show
    hooks/              Scroll progress, media queries, when to run 3D
    styles/             tokens.css, global.css
  out/                  Production build, not committed
```

## Strings and constants

Components and pages contain no hard-coded strings. This covers visible text, `aria-label` and alternative text, page titles and descriptions, links and section ids.

| String | Where it goes |
| --- | --- |
| Interface text | `src/constants/text.ts` |
| Links, section ids and public file paths | `src/constants/routes.ts` |
| Media queries used in code | `src/constants/media.ts` |
| Project content | `src/content/` |

- Use `as const` objects by default. Use an `enum` for a fixed set of values that code compares or switches on, such as project type.
- Name groups in capitals and keys in camel case: `NAV.skipLink`.
- Exceptions: import paths, CSS class names, element ids used only inside one component, and standard HTML or framework values such as `lang="en"`.

```tsx
// Wrong
<a href="#main">Skip to content</a>

// Right
<a href={`#${SECTION_ID.main}`}>{NAV.skipLink}</a>
```

## Project schema

The type is in `src/content/projects.ts`. The build fails if a field is missing.

| Field | Type |
| --- | --- |
| `title`, `role`, `platforms` | text |
| `summary` | text, 160 characters at most |
| `stack` | list of tool names |
| `cover`, `coverAlt` | image path, and a description of it |
| `pieces` | the parts that lift out of the app window, from `src/constants/covers.ts` |
| `panel` | color of the project's screen |
| `demo` | the demo that opens from the image |

Static export has no image optimizer, so images must be resized and compressed before they are added.
## Scroll effects

`useScrollProgress` writes a number from 0 to 1 to the `--progress` CSS variable, and the styles do the rest. The projects use `--own-progress` instead, which is not inherited: a change to an inherited variable restyles everything inside the element. The number glides after the scroll position, because a mouse wheel scrolls in steps. One shared loop reads every position before it writes, and stops when nothing moves. No animation library is used. In the project screens, `Projects.module.css` turns that one number into `--apart` (the app is coming together) and `--lift` (its pieces rise), and `Cover.module.css` moves the layers with them. Numbers that many parts use are declared with `@property`, so the browser works each one out once. On desktop, parts that move with the scroll have `will-change`, so they are not painted again in every frame; on fast Windows screens (300 Hz) that painting made the projects stutter. Styles must look finished when the number is missing, because reduced-motion visitors never get it.

Animation that runs by itself must be off with reduced motion, and 3D scenes must stop drawing when scrolled out of view. Scenes must never create shapes or redraw textures while running: only move, turn and scale what exists. The character follows the same rule: its pictures are loaded once and only numbers change per frame. CSS animations are turned off for reduced motion in `global.css`.

## Demos

- A demo is listed in `Demo` in `src/content/projects.ts` and in `DEMOS` in `src/components/Playable.tsx`. Its code, and Three.js on phones, only load after the visitor opens it.
- `useDemo` decides when a demo may move, `DemoPanel` draws its frame, and `DemoCanvas` holds its 3D scene. The state lives in the panel, and the scene only follows it.
- The horse race draws its result at the start. Everything on screen follows from the time (`distanceAt` in `src/components/demos/race.ts`), so pausing needs no extra code.

## Quality targets

| Measure | Target |
| --- | --- |
| Lighthouse, mobile, all categories | 95 or higher |
| Largest Contentful Paint | under 2.0s |
| Cumulative Layout Shift | under 0.05 |
| JavaScript sent on the home page (compressed), without 3D | under 150 KB |
| Extra JavaScript for the 3D objects, from 768px only | under 260 KB |
| Home page total weight, without the 3D code | under 600 KB |
| Automated accessibility errors | 0 |

Measure the first five on the production build, not the development server.

## Blueprint mode

- The parts, and which lines of code they show, are in `src/constants/blueprint.ts`. Their texts are in `BLUEPRINT` in `src/constants/text.ts`.
- The code is read from the source files during the build (`src/app/blueprint.json/route.ts`), so it is always the real code. If the first line of an excerpt changes, the build fails and says which one.
- To add a part: add it to `BlueprintPart`, give it a source and texts, and put `<BlueprintTag>` inside a positioned element.
- The panel and the code are only downloaded when the mode is switched on.
- Keep it light: the pictures are drawn as lines ahead of time, and nothing in this mode animates anything but position, size and opacity.
- Links go to the `main` branch on GitHub, so the repository must stay public.

## Search and sharing

- A unique title and description on every page
- Canonical URL, sitemap and `robots.txt`
- Social preview image, 1200 by 630 (`src/app/page.tsx`)
- `Person` structured data on the home page (`src/components/OwnerData.tsx`)
- The public address is `SITE_URL` in `src/constants/routes.ts`. Change it there if the site moves to another domain

## Security and privacy

- No secrets in the repository. The first release needs none.
- Security headers, including a content security policy
- The contact form stores and sends nothing. It builds an email link, and the visitor sends the message from their own email app. Sending directly would need a form service, and a privacy note. If analytics are added, use a cookieless service.

## Checks before every merge

1. Type and content check
2. Production build
3. Broken link check
4. Automated accessibility check on the home page

GitHub Actions runs these on every pull request. A failed check blocks the merge.

There are no unit tests in the first release because there is almost no logic to test. Add them if that changes.
