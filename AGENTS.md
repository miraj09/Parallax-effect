# AGENTS.md

Agent-agnostic repository guide for **luscious-parallax** — a Chinese/dumpling restaurant landing page (**luscious**) built with React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

## Commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start Vite dev server (default `http://localhost:5173`) |
| `npm run lint` | Run `oxlint` across the codebase |
| `npm run build` | Type-check (`tsc -b`) and build production bundle (`vite build`) |
| `npm run preview` | Preview the production build locally |

Always run `npm run lint && npm run build` after making changes to verify TypeScript types, lint rules, and bundling.

## Project Structure

- [index.html](index.html) — Document shell and page title, loading `/src/main.tsx`.
- [src/main.tsx](src/main.tsx) & [src/App.tsx](src/App.tsx) — React entry point rendering `Site`.
- [src/index.css](src/index.css) — Tailwind CSS v4 import, Google Fonts (`Playfair Display`, `Inter`), `@theme` design tokens (`--color-accent: #f04e23`, `--color-marble: #fbf9f4`, etc.), and the fixed marble background gradients.
- [src/data/content.ts](src/data/content.ts) — Single source of truth for all site copy, navigation labels, menu tabs, dishes (`Dish`), testimonials (`Testimonial`), newsletter copy, footer columns, and decorative asset paths.
- [src/components/Site.tsx](src/components/Site.tsx) — Page layout (`Nav`, `Hero`, `Menu`, `Testimonials`, `Newsletter`, `Footer`), `DecorImg`, and `useSectionParallax`.
- [public/images/](public/images/) — Local dish, avatar, and decorative ingredient images (no external hotlinks).
- [.oxlintrc.json](.oxlintrc.json) — Oxlint configuration (`react`, `typescript`, `oxc` plugins).
- [tsconfig.app.json](tsconfig.app.json) — Strict TypeScript settings (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`).

## Architecture & Conventions

### Content vs. Presentation
- Keep all editable text, dish lists, testimonial entries, footer links, and image paths in `src/data/content.ts`.
- Do not hardcode copy or asset URLs inside `src/components/Site.tsx`.
- New dish or decor photos should be placed in `public/images/` (square crops work best for `rounded-full` plates/bowls) and referenced as `"/images/<filename>"`.

### Parallax System (`useSectionParallax` in `src/components/Site.tsx`)
- Each section (`Hero`, `Menu`, `Testimonials`, `Newsletter`) owns its own `useScroll({ target: ref, offset: ['start end', 'end start'] })` tracker so layers separate smoothly as the section crosses the viewport without drifting off-screen across sections.
- Speed layers:
  - `food`: Fastest vertical travel (`[120, -120]`) for focal bowls and the center menu dish.
  - `text`: Subtle float (`[30, -30]`) close to normal scroll speed.
  - `decorSlow`, `decorMed`, `decorFast`, `decorReverse`: Varied vertical speeds for scattered `DecorImg` ingredients.
  - `foodRotate`: Scroll-linked rotation (`[-18, 22]` deg) applied to circular food bowls and menu plates.
- Accessibility: `useReducedMotion()` must zero out all motion values (`0`) so users with reduced motion enabled experience normal scrolling without offsets or rotation.
- Keep `overflow-x-clip` on the root container and `overflow-hidden` on parallax sections to prevent horizontal scrollbars from rotated or offset elements.

### TypeScript & Linting Constraints
- `verbatimModuleSyntax` is enabled: use `import { type MotionValue }` for type-only imports.
- `erasableSyntaxOnly` is enabled: avoid non-erasable TypeScript syntax such as `enum` or parameter properties.
- `oxlint` enforces `react/rules-of-hooks` (error) and `react/only-export-components` (warn).
