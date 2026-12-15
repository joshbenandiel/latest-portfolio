# Instructions for Claude

Personal portfolio site. Planning documents are in `docs/`. Read the relevant one before starting work:

- Scope: `docs/01-brief.md`
- Facts and wording: `docs/02-content.md`
- Visual design: `docs/03-design.md`
- Stack, structure and quality targets: `docs/04-technical.md`
- Current phase: `docs/05-roadmap.md`

## Rules

- Never invent facts about the owner: no made-up projects, employers, numbers, quotes or dates. If something is still `TODO`, ask, or leave it visibly unfinished.
- Stay within the first-release scope. Suggest additions; don't build them unasked.
- Use the design tokens. Don't hard-code colors, or add fonts or spacing values.
- Ask before adding a dependency, and say what it replaces.
- Prefer static HTML and CSS. Add client-side JavaScript only when the feature needs it.
- Don't hard-code strings in components or pages. Put them in constants or enums; see `docs/04-technical.md#strings-and-constants`.
- Use semantic HTML, and keep everything usable by keyboard.
- Never commit secrets or private personal details.
- If a decision changes, update its document in the same change.

## Before calling work done

Run the type check and production build, then view the page at 360px and 1440px. Report anything that failed or was not checked.

## Commands

- `npm run dev`: development server at http://localhost:3000
- `npm run typecheck`: type check
- `npm run build`: production build, written to `out/`
