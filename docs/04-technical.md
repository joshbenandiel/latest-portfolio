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
| Hosting | Cloudflare Pages | Static hosting with preview deployments | Vercel and Netlify: equally workable |
| Package manager | npm | Comes with Node.js | pnpm: no real benefit here |

Use the current stable versions when the project is created, and commit the lockfile.

> The framework changed from Astro to Next.js in December 2026. The cost is the React runtime on every page, so the JavaScript target below went from 10 KB to 150 KB. Still open: whether long project text needs Markdown, which would add a dependency.

## Structure

```text
portfolio/
  docs/                 Planning documents
  public/               art/: character artwork, still images of the 3D objects; resume.pdf, social image (to be added)
  src/
    app/                Layout, home page, projects/[slug], not-found
    components/         One file per section, plus Header, Character, Holograms and Cover
    components/character/  The shader that animates the illustration
    components/three/   3D scenes, objects and lighting
    constants/          text.ts: interface text; routes.ts: links and section ids; media.ts: media queries
    content/            projects.ts: project type and data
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

The build fails if a required field is missing. The table is the target. The current type in `src/content/projects.ts` uses plain text for dates and links until there are real projects.

Static export has no image optimizer, so screenshots must be resized and compressed before they are added.

| Field | Type | Required |
| --- | --- | --- |
| `title` | text | yes |
| `summary` | text, 160 characters at most | yes |
| `type` | `client`, `employer`, `school` or `personal` | yes |
| `role` | text | yes |
| `started` | date | yes |
| `ended` | date | no, leave out if ongoing |
| `stack` | list of text | yes |
| `cover` | image | yes |
| `coverAlt` | text | yes |
| `result` | text | yes |
| `liveUrl` | URL | no |
| `sourceUrl` | URL | no |
| `order` | number | yes |
| `draft` | true or false | no, defaults to false |

## Scroll effects

`useScrollProgress` writes a number from 0 to 1 to the `--progress` CSS variable, and the styles do the rest. No animation library is used. Styles must look finished when `--progress` is missing, because reduced-motion visitors never get it.

`useMotion` is the single on/off switch for animation that runs by itself. New 3D scenes must respect it. They must also never create shapes or redraw textures while running: only move, turn and scale what exists. The character follows the same rule: its pictures are loaded once and only numbers change per frame. CSS animations are paused for you in `global.css`.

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

## Search and sharing

- A unique title and description on every page
- Canonical URL, sitemap and `robots.txt`
- Social preview image, 1200 by 630
- `Person` structured data on the home page

## Security and privacy

- No secrets in the repository. The first release needs none.
- Security headers, including a content security policy
- No cookies. If analytics are added, use a cookieless service.

## Checks before every merge

1. Type and content check
2. Production build
3. Broken link check
4. Automated accessibility check on the home page and one project page

GitHub Actions runs these on every pull request. A failed check blocks the merge.

There are no unit tests in the first release because there is almost no logic to test. Add them if that changes.
