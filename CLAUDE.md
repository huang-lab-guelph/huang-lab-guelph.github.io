# Huang Lab Website - Project Documentation

## Overview
Public website for the Huang Lab at the University of Guelph (advanced NMR and structural biology research). Static single-page app, deployed to GitHub Pages.

## Tech Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3, with shadcn-style HSL design tokens in `src/index.css`
- **Icons**: lucide-react
- **Routing**: React Router 6 (HashRouter, for GitHub Pages compatibility)
- **Hosting**: GitHub Pages
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`)

No test framework is configured. The only quality gates are `npm run build` (runs `tsc` then `vite build`) and `npm run lint` (flat-config ESLint, `--max-warnings 0`).

## Project Structure
```
huang-lab-guelph.github.io/
├── .github/workflows/deploy.yml   # Build + deploy to GitHub Pages
├── src/
│   ├── components/
│   │   ├── Header.tsx             # Sticky nav, theme toggle, Join CTA, mobile menu
│   │   ├── Footer.tsx             # Ink footer
│   │   ├── HeroFigure.tsx         # Homepage figure: p97 N-domain switch (masks in assets/hero/)
│   │   ├── PageHeader.tsx         # Top of every interior page
│   │   ├── SectionHeading.tsx     # Eyebrow + serif section title (+ optional action)
│   │   ├── Spectrum.tsx           # Decorative NMR spectrum line
│   │   ├── ThemeToggle.tsx        # Light/dark switch
│   │   └── TeamMemberModal.tsx    # Profile <dialog>
│   ├── layouts/Layout.tsx         # Header + main + Footer, scroll reset, page titles
│   ├── pages/                     # Home, Research, Group, Publications, News, Teaching, Gallery, Contact, LabBuddy
│   ├── data/                      # JSON content (news, team, publications, gallery)
│   ├── lib/
│   │   ├── site.ts                # navigation, lab email, external profiles
│   │   ├── theme.ts               # useTheme(), shared storage key
│   │   ├── format.ts              # news date formatting, gallery thumbnail paths
│   │   ├── teamImages.ts          # team photo lookup by filename
│   │   └── utils.ts               # `cn()` (clsx + tailwind-merge), currently unused
│   ├── types/index.ts             # Shared TypeScript interfaces
│   ├── assets/                    # team/, research/ and hero/ images
│   ├── App.tsx                    # HashRouter + route table
│   ├── main.tsx                   # React entry, imports index.css
│   └── index.css                  # Tailwind directives, design tokens, components, utilities
├── public/
│   ├── images/gallery/            # Gallery photos (+ thumbs/), one folder per collection
│   ├── papers/                    # Paper PDFs and SI
│   ├── labbuddy/nmr-titration/    # Standalone NMR Titration Planner (static app, PWA)
│   └── favicon.svg
├── index.html                     # HTML entry, fonts, theme bootstrap script
├── vite.config.ts                 # base '/', `@` alias -> ./src
├── tailwind.config.js             # Maps the CSS custom properties to Tailwind colours and fonts
└── package.json
```

## Routes
Defined in `src/App.tsx`. The `navigation` array in `src/lib/site.ts` drives the header, the footer and the per-page `document.title` (set in `Layout.tsx`). HashRouter, so real URLs are `/#/research` etc.

| Path | Page | Nav label |
| --- | --- | --- |
| `/` | Home | (brand link) |
| `/research` | Research | Research |
| `/group` | Group | People |
| `/publications` | Publications | Publications |
| `/news` | News | News |
| `/teaching` | Teaching | Teaching |
| `/gallery` | Gallery | Gallery |
| `/contact` | Contact | Contact (also the "Join the lab" CTA) |
| `/labbuddy` | LabBuddy | LabBuddy |

Adding a route means editing both `App.tsx` and `navigation` in `src/lib/site.ts`.

The NMR Titration Planner is a standalone static app at `public/labbuddy/nmr-titration/` (served at `/labbuddy/nmr-titration/`), not a React route. It carries its own copy of the design tokens and fonts; keep it in sync with `src/index.css` when the tokens change.

## Design System

Editorial and journal-like, built for an academic audience (in priority order: prospective students, current students, researchers, grant reviewers, general public). Warm paper, deep ink, a deep teal primary and a sparing gold accent. Thin hairline borders rather than shadows. The recurring motif is an NMR spectrum line (`src/components/Spectrum.tsx`).

### Design tokens
All colours are HSL triples declared as CSS custom properties in `src/index.css` and exposed as Tailwind colours in `tailwind.config.js`. Use the Tailwind token (`bg-primary`, `text-foreground`, `border-border`) or `hsl(var(--primary))` in raw CSS. Do not hardcode colours.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--background` | `40 23% 96%` | `214 35% 8%` | Page paper |
| `--foreground` | `215 45% 12%` | `40 20% 90%` | Ink, body text |
| `--card` | `0 0% 100%` | `214 30% 11%` | Raised surfaces |
| `--primary` | `189 78% 24%` | `187 50% 58%` | Deep teal: CTAs, links, emphasis |
| `--secondary` / `--muted` | `40 22% 91%` / `40 18% 92%` | `214 25% 15%` / `214 25% 14%` | Quiet surfaces, tags |
| `--muted-foreground` | `215 16% 36%` | `214 12% 66%` | Secondary text |
| `--accent` | `38 72% 46%` | `38 70% 58%` | Gold: rules, markers, large type only (not body text) |
| `--ink` / `--ink-foreground` / `--ink-muted` | dark | dark | Ink panels (footer, recruiting band) that stay dark in both themes |
| `--border` / `--input` | `38 16% 84%` / `38 14% 78%` | `214 20% 20%` / `214 20% 26%` | Hairlines, input borders |
| `--radius` | `0.375rem` | | `rounded-md`; `sm`/`lg` derive from it |

### Light and dark themes
`:root[data-theme='dark']` overrides the tokens. An inline script in `index.html` sets `data-theme` before first paint from `localStorage['huanglab-theme']`, falling back to `prefers-color-scheme`. `useTheme()` in `src/lib/theme.ts` and `ThemeToggle.tsx` change it. The planner reads and writes the same key, so the choice carries across.

### Typography
Loaded from Google Fonts in `index.html`:
- `font-serif`: **Newsreader** - all headings (base-layer rule, weight 500) and display text.
- `font-sans`: **Instrument Sans** - body and UI (set on `body`).
- `font-mono`: **IBM Plex Mono** - eyebrows, labels, dates, numbers, DOIs.

### Building blocks
- Components: `PageHeader` (top of every interior page), `SectionHeading`, `Spectrum`, `ThemeToggle`, `TeamMemberModal` (native `<dialog>`).
- `@layer components` in `src/index.css`: `.page-container`, `.eyebrow`, `.prose-body`, `.btn` + `.btn-primary` / `.btn-outline` / `.btn-on-ink`, `.link-arrow`, `.link-inline`, `.surface`, `.tag`.
- `@layer utilities`: `.bg-paper` (soft wash behind headers), `.animate-rise`, `.animate-draw`, `.text-balance`, `.text-pretty`. Motion is disabled under `prefers-reduced-motion`.

### Conventions
- Responsive, mobile-first; nothing may overflow a 390px viewport.
- Semantic HTML; `aria-hidden` on decorative SVGs; visible focus rings (`ring-ring`) on everything interactive.
- Use the building blocks above instead of re-styling headers, buttons or labels per page.
- Do not invent content. Copy comes from the lab (the old site was ruihuang-lab.com).

## Data Management

Content lives in JSON under `src/data/` and is imported directly by the components; there is no CMS and no fetch at runtime.

| File | Shape | Consumed by |
| --- | --- | --- |
| `news.json` | `NewsItem[]` | `News.tsx`, `Home.tsx` |
| `team.json` | `TeamMember[]` | `Group.tsx`, `Home.tsx` |
| `publications.json` | `Publication[]` | `Publications.tsx`, `Home.tsx` |
| `gallery.json` | `GalleryCollection[]` | `Gallery.tsx`, `Home.tsx` |

Interfaces are in `src/types/index.ts`: `NewsItem`, `TeamMember`, `Publication`, `ResearchArea`, `GalleryImage`, `GalleryCollection`. `ResearchArea` is declared but not currently used by any page.

Team photos live in `src/assets/team/` and are bundled by Vite. `team.json` stores only a bare filename in `image`; `src/lib/teamImages.ts` globs the folder, so adding a member means adding the photo and the JSON entry. Keep photos under about 1200px on the long side.

Paper PDFs and supplementary files (previously hosted on the old WordPress site) live in `public/papers/` and are linked by absolute path from `publications.json` (`link` or `resources`) and `news.json` (`link`).

Gallery photos live in `public/images/gallery/<collection>/` and are referenced by absolute path from `gallery.json`, so they are copied verbatim and not hashed. Grids load a 1000px thumbnail from `<collection>/thumbs/<name>.jpg` (falling back to the original if missing); the lightbox loads the original. See `public/images/gallery/README.md` and `src/assets/README.md` for the per-folder conventions.

There is no shadcn component library in the repo - only the shadcn token naming convention. `class-variance-authority` is a dependency but is not imported anywhere, and `cn()` in `src/lib/utils.ts` has no call sites yet.

## Deployment

- Repository: `huang-lab-guelph/huang-lab-guelph.github.io`, source on `main`.
- Live URL: `https://huang-lab-guelph.github.io/`
- Pushing to `main` (or a manual `workflow_dispatch`) runs `.github/workflows/deploy.yml`: Node 18, `npm ci`, `npm run build`, then `actions/upload-pages-artifact` on `dist/` and `actions/deploy-pages`. There is no `gh-pages` branch; the artifact is deployed straight to Pages.
- Vite builds with `base: '/'` because this is an org Pages site served from the domain root.

### Local Development
```bash
npm install
npm run dev      # dev server on http://localhost:5173
npm run build    # tsc + vite build
npm run preview  # serve the production build
npm run lint     # eslint, zero warnings tolerated
```

## Notes

### HashRouter vs BrowserRouter
HashRouter is used because GitHub Pages cannot rewrite deep links to `index.html`. URLs therefore contain `#/`, which is acceptable here.

### Asset handling
Images that should be hashed and bundled go in `src/assets/` and are imported. Images referenced by string path at runtime (the gallery) go in `public/`.

### Content updates
Non-technical contributors can edit the JSON files in `src/data/`. Changes must match the interfaces in `src/types/index.ts` or `npm run build` fails. A commit to `main` deploys.

## Maintenance

### Adding a page
1. Create `src/pages/NewPage.tsx`
2. Add the route in `src/App.tsx`
3. Add an entry to `navigation` in `src/lib/site.ts`
4. Start the page with `PageHeader`

### Adding a component
1. Create `src/components/ComponentName.tsx`
2. Style with the design tokens and the building blocks in `src/index.css`; check it in both themes and at 390px

## Resources
- [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
