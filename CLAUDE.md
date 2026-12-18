# Portfolio Website

A terminal-styled personal portfolio built with Next.js 16, React 19,
TypeScript, and Tailwind CSS 4. Statically exported and deployed to GitHub
Pages.

## Tech Stack

- **Framework**: Next.js 16.2.12 (App Router, `output: "export"`)
- **UI**: React 19.2.8
- **Language**: TypeScript 6
- **Styling**: Tailwind CSS 4 (via @tailwindcss/postcss)
- **Animations**: Motion 12 (imported from `motion/react`, not `framer-motion`)
- **Smooth scroll**: Lenis
- **Syntax highlighting**: shiki (build time only)
- **Icons**: Lucide React (pinned to 0.x, see Dependency Ceilings)
- **Theming**: custom `ThemeProvider` (see Theme System)

### Dependency Ceilings

Three packages are deliberately held back. Each newer major breaks something
concrete, so bump them only with the matching fix:

- **lucide-react** stays on `0.577.x`. Version 1.0 deleted every brand icon
  (`Github`, `Linkedin`, `Twitter`, `Youtube`, `Instagram`, `Facebook`,
  `Dribbble`, `Codepen`) for trademark reasons. `lib/social.tsx` and the
  `repo` bookmark icon depend on them, and Simple Icons has since dropped
  LinkedIn and CodePen too, so moving to 1.x means hand-authoring those
  marks rather than swapping a source.
- **typescript** stays on `6.x`. TS 7 (the native port) builds fine with
  `experimental.useTypeScriptCli`, but `typescript-eslint` refuses to load
  against it, which takes out `pnpm lint`, and lint is what enforces the
  arrow-function and named-export rules below.
- **eslint** stays on `9.x`. ESLint 10 crashes `eslint-plugin-react` (pulled
  in transitively by `eslint-config-next`) inside `detectReactVersion`.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout: metadata, providers, global chrome
│   ├── page.tsx          # Home, composing Hero/About/Skills/Projects/Contact
│   ├── projects/page.tsx # /projects, the full project collection
│   ├── learnings/page.tsx# /learnings, Field Notes (build-time shiki)
│   ├── bookmarks/page.tsx# /bookmarks, a browser-style bookmark manager
│   ├── not-found.tsx     # 404 terminal window, exported as 404.html
│   ├── robots.ts         # robots.txt
│   ├── sitemap.ts        # sitemap.xml
│   └── globals.css       # Tailwind entry, theme palettes, motifs, keyframes
├── components/
│   ├── Navbar.tsx        # Top nav + status pill + mobile menu
│   ├── NavAnchor.tsx     # Path-aware nav link (hash links work from any route)
│   ├── Hero.tsx          # Identity strip: name, title line, status, contact and CV
│   ├── HeroIntro.tsx     # Per-theme nameplate treatments (owns the h1)
│   ├── About.tsx         # Bio, currently learning, skills as chips
│   ├── CurrentlyLearning.tsx # "Currently learning" block with a spinner
│   ├── Experience.tsx    # Work timeline (single role or promotions)
│   ├── Projects.tsx      # Home: featured rows, then a grid of the next six
│   ├── ProjectsShowcase.tsx # Full grid + search and filtering on /projects
│   ├── ProjectCard.tsx   # Card, large row, thumbnail and code-drawn placeholder
│   ├── FilterPill.tsx    # Shared filter pill
│   ├── Learnings.tsx     # Field Notes cards with tabbed code editor
│   ├── Bookmarks.tsx     # Bookmark manager: folder sidebar + link rows
│   ├── BookmarksMenu.tsx # Navbar star menu with cascading folder submenus
│   ├── Contact.tsx       # Globe panel beside the contact buttons
│   ├── AvailabilityPanel.tsx # "whereami" panel: globe, location, local time
│   ├── Globe.tsx         # Spinnable dotted globe with a pin on your location
│   ├── Footer.tsx        # Sign-off row: socials and name
│   ├── SectionHeading.tsx# Shared section title with the palette's prompt
│   ├── ShellLine.tsx     # A prompt plus a command in the palette's dialect
│   ├── NotFoundTerminal.tsx # 404 terminal listing the site's pages
│   ├── SectionBackground.tsx # Per-section background accents
│   ├── ThemeBackground.tsx   # Per-theme global background layer
│   ├── MatrixRain.tsx    # Matrix code-rain canvas
│   ├── SynthwaveGrid.tsx # Cyberpunk perspective grid
│   ├── DecodeText.tsx    # Scramble/decode text effect
│   ├── ThemeProvider.tsx # Palette state + localStorage
│   ├── ThemeSwitcher.tsx # Gear menu (floating) / inline list
│   ├── StatusBar.tsx     # Bottom hint bar; owns the F fullscreen shortcut
│   ├── CommandPalette.tsx# ⌘K palette
│   ├── ShortcutsOverlay.tsx  # "?" cheatsheet
│   ├── shortcutsBus.ts   # Window-event bus for opening palette/cheatsheet
│   ├── ScrollToTopRocket.tsx # Floating scroll-to-top
│   ├── ScrollReset.tsx   # Resets scroll on route change
│   ├── SmoothScroll.tsx  # Lenis wrapper
│   ├── KonamiEasterEgg.tsx
│   └── JsonLd.tsx        # Structured data
├── lib/
│   ├── data.ts           # Re-exports config data + nav links
│   ├── data.config.example.ts # Placeholder content (fallback)
│   ├── highlight.ts      # Build-time shiki highlighting for learnings
│   ├── hooks.ts          # Shared hooks (scroll, mobile, clipboard, fullscreen)
│   ├── metadata.ts       # pageMetadata() for title/canonical/OG/Twitter
│   ├── motion.ts         # Shared Motion variants
│   ├── projects.ts       # Project filtering/sorting helpers
│   ├── bookmarks.ts      # Folder slugs, URL labels, search filtering
│   ├── globe.ts          # Land mask + orthographic projection for Globe
│   ├── places.ts         # City gazetteer; resolves location → coordinates
│   ├── social.tsx        # Social platform icons + labels
│   ├── glyphs.ts         # Character sets for decode/rain effects
│   ├── shell.ts          # Per-palette prompts and command wording
│   └── utils.ts          # assetPath, getBasePath, isTyping, isCvAvailable
└── types/
    └── index.ts          # Shared interfaces (import from "@/types")
```

## Configuration System

ALL personal content lives outside this repo, in the private
[`portfolio-data`](https://github.com/ahmadAlMezaal/portfolio-data) repo as
`portfolio.json` (shaped as `PortfolioConfig` from `@/types`). This repo is
public and contains no personal data at all. Every image the site serves,
including project cards, the per-route Open Graph cards and the favicon, lives
in `portfolio-data/assets/` and is mirrored into the gitignored `public/assets/`
at build time. What remains here is deployment infrastructure: `public/CNAME`
and the unused Next.js placeholder SVGs.

### How content is fetched

- `scripts/sync-data.ts` runs before `next dev`/`next build` (npm pre-hooks)
  and on `postinstall`. When `PORTFOLIO_DATA_URL` is set (env or `.env.local`),
  it fetches the JSON, sending `PORTFOLIO_DATA_TOKEN` as a Bearer token for
  the private repo, validates it against `scripts/portfolio-schema.ts`, and
  writes the gitignored `src/lib/portfolio-data.json`. On fetch or validation
  failure the build fails loudly.
- It then mirrors the data repo's `assets/` into the gitignored
  `public/assets/`, finding it by swapping `portfolio.json` for `assets` in the
  same URL. `deploy.yml` therefore needs no second variable. A URL that does
  not end in `portfolio.json` cannot be derived from, so mirroring is skipped
  and whatever sits in `public/assets/` is left alone. That is the path a
  template clone hosting its JSON on a gist takes.
- After mirroring, every `image` in the config is checked against
  `public/assets/`. A reference with no file exits non-zero. Filesystem state is
  what gets checked, not the download list, so a committed image satisfies the
  check just as a mirrored one does, and a deploy whose mirroring silently
  stopped working fails instead of shipping blank cards.
- Validation is a **zod** schema covering the whole of `PortfolioConfig`, not
  just the fields someone remembered to check. It is deliberately kept beside
  the script rather than in `src/`: nothing in the app imports it, so zod
  never reaches the client bundle.
- The schema and the `PortfolioConfig` interface are separate declarations, so
  `SchemaMatchesPortfolioConfig` at the foot of the schema asserts that the
  inferred type still satisfies the interface. Let them drift and `pnpm build`
  fails with a type error rather than shipping a schema that validates the
  wrong shape.
- The parsed result is used for logging only, because `writeFileSync`
  receives the **raw** fetched data. Writing `result.data` would silently
  strip any key the schema does not model.
- The scripts are TypeScript run directly by Node 26's type stripping
  (`node scripts/sync-data.ts`), which is why imports between them carry an
  explicit `.ts` extension and `allowImportingTsExtensions` is set in
  `tsconfig.json`, and why `package.json` declares `"type": "module"`.
- `data.ts` uses that file when present (non-null), otherwise falls back to
  the placeholder `data.config.example.ts`, so clones build out of the box
  with template content.
- The deploy workflow always sets `PORTFOLIO_DATA_URL` and passes the
  `PORTFOLIO_DATA_TOKEN` secret (fine-grained PAT, `contents: read` on
  portfolio-data). If the secret is missing the build fails rather than
  deploying placeholder content.
- For local dev with real content, put `PORTFOLIO_DATA_URL` and
  `PORTFOLIO_DATA_TOKEN` in `.env.local`. The synced JSON persists (the sync
  script keeps it when the URL is unset), so a one-off sync also works.

**To customize (when cloning this repo as a template):**

1. Seed a starter file with `node scripts/export-template.mjs > portfolio.json`,
   fill it in, host it anywhere, and point `PORTFOLIO_DATA_URL` at it. Any
   URL returning `PortfolioConfig`-shaped JSON works (GitHub contents API,
   gist, object storage, CMS). See the README's "Content" section.
2. Place your CV at `public/cv.pdf`, or set `personalInfo.resumeUrl` to an
   absolute URL for a CV hosted elsewhere. A hosted URL opens in a new tab and
   the button reads "View CV" rather than "Download CV", because the `download`
   attribute is ignored across origins and the target may be a page, not a file.
3. Add project images to `assets/` beside your `portfolio.json` and point
   entries at `/assets/<filename>`
4. (Optional) Replace `assets/icon.svg` with your own favicon

**Config includes:**

- `siteMetadata`: SEO title, description, keywords, locale; optional
  `launched` (`YYYY-MM-DD`) becomes `dateCreated` on the home page's
  ProfilePage schema, and is omitted when absent; optional `repoUrl` turns on
  the footer's "Make it yours" strip (`MakeItYours.tsx`) with a copyable
  `git clone` line, and the whole strip renders nothing without it
- `personalInfo`: Name, title, bio, email, status, social links; optional
  `headline` is the line after the title in the hero (falls back to
  `tagline`); optional
  `coordinates` (`{ lat, lon }`) pins the contact globe exactly, overriding the
  city lookup described under The Globe; optional
  `knowsAbout` (array of strings) becomes the Person schema's `knowsAbout`,
  and is omitted when absent
- `roles`: Role titles (no longer shown in the hero)
- `stats`: Career statistics
- `skills`: Categorized skills (displayed as tags, no percentages)
- `experiences`: Work history (supports single role or multiple roles/promotions)
- `projects`: Portfolio projects (flexible links, optional images)
- `education`: Educational background
- `certifications`: Professional certifications
- `learnings` (optional): Field Notes entries for the /learnings page
- `currentlyLearning` (optional): the "Currently learning" block in About and
  on /learnings
- `focusAreas` (optional): qualitative chips in About; replace the numeric stats
- `bookmarks` (optional): folders of shared links for the /bookmarks page

The canonical shape is `PortfolioConfig` in `src/types/index.ts`. Read that
first, then `data.config.example.ts` for a filled-in example.

### Status Options

The `status` field in personalInfo accepts one of these predefined values:
- `"Open to Opportunities"` - Looking for new roles
- `"Open to Freelance"` - Available for freelance work
- `"Open to Work"` - Looking for work of any kind
- `"Currently Employed"` - Not actively looking
- `"Available for Hire"` - Ready to start immediately
- `"Not Available"` - Not taking on work

### Social Links

Social links are fully configurable. Only include the platforms you use:

```typescript
socialLinks: [
  { platform: "github", url: "https://github.com/username" },
  { platform: "linkedin", url: "https://linkedin.com/in/username" },
  { platform: "medium", url: "https://medium.com/@username" },
]
```

**Supported platforms:** github, linkedin, twitter, medium, youtube, instagram, facebook, dribbble, behance, stackoverflow, codepen, dev

### Experience with Promotions

The Experience section supports two formats:

**Single role (standard):**
```typescript
{
  title: "Software Engineer",
  company: "Company Name",
  location: "City, Country",
  period: "2021 - Present",
  description: "Role description",
  achievements: ["Achievement 1", "Achievement 2"],
}
```

**Multiple roles (promotions at same company):**
```typescript
{
  company: "Company Name",
  location: "City, Country",
  roles: [
    {
      title: "Lead Engineer",
      period: "2023 - Present",
      description: "Current role description",
      achievements: ["Achievement 1"],
    },
    {
      title: "Software Engineer",
      period: "2021 - 2023",
      description: "Previous role description",
      achievements: ["Achievement 1"],
    },
  ],
}
```

Most recent role first. When using multiple roles, the component displays:
- Company name prominently with a "Career progression" indicator
- A TrendingUp icon instead of Briefcase
- Each role as a sub-item with its own timeline dot
- The overall period is calculated automatically (earliest start to latest end)

### Projects with Flexible Links

Projects use a flexible `links` array instead of fixed `liveUrl`/`githubUrl` fields. This supports any combination of link types:

```typescript
{
  title: "Project Name",
  description: "Project description",
  image: "/projects/image.jpg",
  imageFit: "contain",
  tags: ["Tech1", "Tech2"],
  links: [
    { type: "website", label: "Live Demo", url: "https://example.com" },
    { type: "github", label: "Source Code", url: "https://github.com/..." },
  ],
  featured: true,
  status: "live",
}
```

**Supported link types:** `website`, `github`, `appstore`, `playstore`, `case-study`

**Link icons mapping:**
- `website` -> Globe icon
- `github` -> GitHub icon
- `appstore` -> App Store mark (hand-authored SVG in `ProjectCard.tsx`)
- `playstore` -> Google Play mark (hand-authored SVG in `ProjectCard.tsx`)
- `case-study` -> FileText icon

**Special cases:**
- On hover or keyboard focus the thumbnail plays its palette's effect and
  shows the links as worded buttons (`$ open site`, `link://site`,
  `RUN SITE`, from `shellOpen()` in `lib/shell.ts`). Matrix types a prompt,
  cyberpunk glitches into cyan behind HUD brackets, amber drops to phosphor
  under scanlines. The layers are rendered by `ProjectThumb` and animated by
  the `.project-fx` rules in `globals.css`, all keyed off `data-fx="on"` or
  `:focus-within`
- Phones have no hover, so each thumbnail plays its effect once as it
  scrolls into view, and the links sit under it as labelled buttons. Under
  `prefers-reduced-motion` nothing plays and hover skips straight to the
  tint and the buttons
- `status` is `live` (default, no tag), `in_progress` (amber tag), or
  `private` (grey tag, links hidden)
- Empty `links: []` array shows "Available on request"
- `image: null` or missing image gets a placeholder drawn in code: the title
  beside a terminal, browser window or phone, chosen by `platform`
- `imageFit: "contain"` marks the image as a logo, which sits inside that
  placeholder (on the phone or in the window) instead of filling the
  thumbnail; `"cover"` is the default and suits 1200×630 share cards
- `summary` (optional) is the short line on cards; the large home rows and
  search use `description`. Without it, cards clamp `description`
- `shippedAt` (optional) names the company a project was built at, shown as
  "shipped at …" under the title
- `featured` marks the large rows at the top of the home page, capped at
  three. The grid under them takes the next six in `sortProjects` order, and
  array order decides ties, so order the array as you want the page read
- `platform` is `"web"`, `"mobile"` or `"tools"`. It drives the filter on
  `/projects` and the placeholder drawing. `tools` covers CLIs, MCP servers and agents, meaning anything
  whose surface is a terminal or another developer's editor.

  It is optional: `projectPlatform()` in `lib/projects.ts` infers it from an
  App Store or Play Store link first, then a mobile tag (`Mobile`,
  `React Native`, `Expo`, `iOS`, `Android`, `Swift`, `Kotlin`, `Flutter`,
  `Dart`), then a tooling tag (`CLI`, `MCP`, `AI Agents`, `Developer Tools`,
  `Automation`, …), and falls back to `web`. Tags are a weak tell, so set
  `platform` explicitly and the inference never runs.


### Learnings / Field Notes

The `/learnings` page renders `learnings` entries as an editor: a tree of
notes grouped by category, and the open note with a
code-editor block. Each entry requires code in all three languages,
`typescript`, `go` and `python`, which become the editor's filename tabs.

```typescript
{
  title: "Singleton",
  category: "pattern",
  oneLiner: "The concept in a single sentence.",
  code: {
    typescript: `...`,
    go: `...`,
    python: `...`,
  },
  fieldNote: "Where this showed up in real work.",
  verdict: "One honest line of judgement.",
}
```

`category` is `"pattern" | "law" | "paradigm" | "principle"`.

Highlighting happens at build time via shiki (`src/lib/highlight.ts`), so no
highlighter ships to the client. `currentlyLearning` renders as the
"Currently learning" block in the page header. Both fields are optional; the page shows an empty state without
them.

### Bookmarks

The `/bookmarks` page is a fake browser bookmark manager: a window frame with
traffic lights and a `bookmarks://<name>/<folder>` address bar, a folder
sidebar, and rows of links. `bookmarks` is an array of folders:

```typescript
{
  name: "react-native",
  description: "Things that changed how I ship mobile.",
  bookmarks: [
    {
      title: "mrousavy/react-native-mmkv",
      url: "https://github.com/mrousavy/react-native-mmkv",
      kind: "repo",
      note: "Replaced AsyncStorage and a whole class of race conditions.",
      added: "2026-07",
    },
  ],
}
```

`kind` is `"article" | "blog" | "repo" | "package" | "docs" | "video" | "tool"`
and selects the row icon. It is never rendered as text. Pick it from what the
URL points at, not what the thing conceptually is: a github.com link is a
`repo` even when the project ships as a package.

Conventions:

- **One level of folders.** There is no nesting, by design.
- `name` is lowercase-kebab so it reads as a directory; it also becomes the
  anchor (`/bookmarks#react-native`) that the ⌘K palette links to.
- `note` is the reason the link earned its place, the part a browser export
  cannot give you. `description` and `added` are optional.
- `sync-data.ts` validates every folder and link, so a malformed `kind` or a
  non-absolute URL fails the build rather than shipping a broken row.

Folder selection comes from the URL hash first, then All bookmarks, which
lists every folder grouped under its name and description; the search box
filters across every folder at once and shows which folder each hit came
from.

Search is token-based, not substring: the query is split on non-alphanumerics
and every token must match a word in the title, folder, host, kind or note,
so `react n` finds `react-native`. Tokens are scored (exact word > word prefix
> infix, weighted by field) and hits are ranked. Matches are highlighted in the
title only, at word starts only; highlighting every infix made single-letter
tokens light up half the page.

`BookmarksMenu` puts the same content behind the navbar star, like a browser's
bookmark menu: folders cascade into a submenu on hover, with `All bookmarks`
opening the full page. It is `lg` and up only, because the nav row cannot fit
it below that.

### The Globe

`AvailabilityPanel` renders a `Globe`: a 2D canvas orthographic projection with
a graticule under a dot matrix of land, spinning on its own and draggable.

Where the pin comes from, in order: `personalInfo.coordinates` if the config
sets it, else `lib/places.ts` matches each comma-separated part of
`personalInfo.location` against a gazetteer of major cities, else the panel
renders exactly as it did before the globe existed. That fallback is the
point, because the live config has no `coordinates`, so `"London, United
Kingdom"` resolves through the gazetteer and the globe works without a
`portfolio-data` edit.

`LAND_MASK` in `lib/globe.ts` is a bitmask of Natural Earth's public-domain
`ne_110m_land` rasterised at 2.5°, one bit per sample. Bands hold
`360/2.5 · cos(lat)` samples each rather than a fixed count, so dots stay
evenly spaced instead of crowding at the poles, giving 1,886 land points in
1.1 KB of base64 with no runtime or build-time dependency. It is generated, not
hand-maintained: re-rasterise from source if you ever need finer detail.

`yaw` increases eastward, so a rightward drag *decreases* it. Get that sign
wrong and the globe fights the pointer. Drag deltas come from `clientX`
rather than `movementX`, which Safari has never reported reliably on pointer
events.

Colours are read from `--accent-rgb` with the active theme as an effect
dependency, so `T` recolours the canvas. Under `prefers-reduced-motion` the
globe parks with the pin facing the viewer and does not auto-spin; dragging
still works, since that is user-initiated.

### Favicon

The favicon is `assets/icon.svg` in the data repo, mirrored to
`public/assets/icon.svg`. `layout.tsx` declares it explicitly through the
`icons` metadata, so the App Router `icon` file convention is deliberately
unused, because a `src/app/icon.svg` would be a second source of truth that
the metadata block silently overrides.

To customize, replace `assets/icon.svg` in `portfolio-data`.

## Theme System

The site is **dark only**. There is no light mode and no `next-themes`; the
palette is chosen by a custom `ThemeProvider`.

Three terminal palettes, selected via `data-theme` on `<html>`:

| id | motif |
| --- | --- |
| `matrix` (default) | green on near-black, code-rain canvas |
| `cyberpunk` | cyan/blue on blue-black, synthwave grid, neon HUD |
| `amber` | amber/gold on warm-black, CRT scanlines and flicker |

How it works:

- `ThemeProvider` holds the active id, writes `document.documentElement.dataset.theme`,
  and persists to `localStorage` under the key `theme`.
- An inline script in `layout.tsx` applies the stored theme before paint, so
  there is no flash of the default palette. It must stay in `<head>`.
- Each palette is a block of CSS variables in `globals.css`
  (`--background`, `--foreground`, `--card-bg`, `--accent-*`, `--accent-rgb`, …).
  `--accent-rgb` and friends are space-separated channels so they can be used
  as `rgb(var(--accent-rgb) / 0.4)`.
- Each palette block also remaps Tailwind colour tokens, covering the whole
  `gray-*` ramp plus the `purple`, `pink`, `blue`, `cyan`, `green` and
  `emerald` shades the components actually use. That is why
  `text-purple-400` renders green in matrix and gold in amber. These remaps
  belong **inside** each `[data-theme]` block, never in a shared `.dark`
  block: a shared one applies to every palette and is how the matrix greens
  previously leaked everywhere.
- Per-theme motifs (grid, scanlines, nameplates) are keyed off
  `[data-theme="…"]` selectors in `globals.css`.

**When adding themed UI:** use a remapped token, a CSS variable, or the active
theme's `swatch` (from `THEMES` in `ThemeProvider`). Reaching for a colour
family that is *not* remapped (`red`, `orange`, `amber`, `yellow`, `lime`,
`teal`) pins that element to one colour in all three palettes. That is only
correct when the colour is semantic rather than decorative: form-validation
red, the amber "in progress" badge, the rocket flame, and the macOS
traffic-light dots (pinned to literal `#ff5f57 / #febc2e / #28c840` so the
remap cannot reach them).

**When adding a palette:** copy a complete existing block. Every variable must
be defined in every block, because a value silently inherited from `matrix`
is a bug rather than a default. `ScrollToTopRocket` also keys its idle
animation off the active theme (`THEME_IDLE` / `HALO_IDLE`): matrix hovers,
cyberpunk neon-flickers, amber CRT-glitches. A new palette needs an entry in
both records or the lookup is `undefined`.

Only *some shades* of each remapped family are defined. A badge built as
`bg-X-100 dark:bg-X-900/30 text-X-400` is safe for `purple` and `emerald`
only. `blue-900`, `cyan-400` and friends are not remapped, and leak literal
Tailwind colour into amber and cyberpunk. Prefer
`bg-[rgb(var(--accent-rgb)/0.12)] text-[rgb(var(--accent-rgb))]` and let an
icon carry the meaning, as `Bookmarks.tsx` does.

## Interaction Layer

Global chrome lives in `layout.tsx` and is present on every route:

- **`⌘K` / `Ctrl+K`** opens the command palette (navigation, bookmark folders,
  theme, actions, social)
- **`F`** or **`⌘/Ctrl+Shift+F`** toggles fullscreen
- **`T`** cycles the palette
- **`?`** opens the keyboard cheatsheet
- **Navbar star** opens a browser-style bookmark menu; folders cascade on hover
  (`lg` and up)
- **`StatusBar`** is the bottom hint strip advertising the above, with the
  current section shown as `$ ~/about`. Desktop only.
- Konami code triggers an easter egg

Convention: whichever component advertises a shortcut owns its key listener
(`ThemeSwitcher` owns `T`, `ShortcutsOverlay` owns `?`, `StatusBar` owns `F`).
Components that need to open another one do it through `shortcutsBus.ts`
rather than synthesising keystrokes.

Floating controls stack bottom-right and must not overlap: status bar
(0 to 50px), scroll-to-top rocket (68px), theme gear (132px) on desktop; the
bar is hidden below `md`, where the rocket and gear sit at 24px and 88px.

## SEO & Metadata

`trailingSlash: true` means every canonical URL ends in a slash. Three things
have to agree or the site contradicts itself: the canonical tag, the `og:url`,
and the entry in `sitemap.ts`. Write paths as `/projects/`, never `/projects`.

Sub-page metadata goes through `pageMetadata()` in `lib/metadata.ts`. Do not
hand-write a bare `{ title, description }` object on a page: Next inherits the
root `openGraph` block wholesale when a route doesn't define its own, so a page
that sets only `title` still ships the *homepage* title in `og:title`, so the
link preview is wrong everywhere it's shared. `pageMetadata()` fills the
canonical, OG and Twitter blocks from one title/description/path.

Every route needs exactly one `<h1>`. The hero renders a different component
per palette (`MatrixIntro` / `CyberpunkIntro` / `AmberIntro`), so a heading
added to one variant is missing from the other two, and the prerendered HTML
only ever contains the default matrix variant. Change all three together.

`sitemap.ts` lists real routes only. Fragment URLs (`/#about`) are collapsed
into `/` by crawlers and earn nothing.

`JsonLd` is a **server** component. It has no hooks, and its `dateModified`
resolves at build time; making it a client component reintroduces a hydration
mismatch that changes every day after deploy.

Structured data is scoped by route. `JsonLd` sits in the layout and emits
Person + WebSite on every page; `ProfileJsonLd` is rendered by `app/page.tsx`
alone, because a ProfilePage on `/projects/` asserts that the projects page is
a profile of the person, which is false. Anything route-specific belongs on
its page, not in the layout.

Nothing personal is hardcoded in the schemas. `knowsAbout`, `launched` and
the address are read from config and omitted when missing, so a fresh clone
emits valid schema without inheriting someone else's biography.

`/learnings` adds `LearningsJsonLd`: a CollectionPage whose `hasPart` is one
TechArticle per entry. Entries carry no `url`, deliberately, because the cards
have no `id` anchors, and pointing each article at `#some-slug` would assert a
fragment that does not exist. Give the cards real anchors first if you want
per-entry URLs. The component returns `null` when `learnings` is empty rather
than emitting an empty collection.

Each route ships its own Open Graph card. `pageMetadata()` takes an optional
`image` (a path under `public/`) and defaults to `assets/og-image.png`.

`assets/og-image.png` is **hand-made** and is not produced by any script.
`scripts/generate-og-images.ts` writes the three sub-page cards only, into a
directory given as its first argument (default `public/assets`), so point it
at a `portfolio-data` checkout to regenerate them where they now live. The
repo previously carried a `generate-og-image.js` that claimed to produce the
home card but rendered a purple gradient in system-ui: it predated the
terminal redesign and had never been re-run, so running it silently replaced
the real card with an off-brand one. Never regenerate an asset you have not
looked at first.

The sub-page cards are rendered with satori and `@resvg/resvg-js`, with
JetBrains Mono supplied from `@fontsource/jetbrains-mono` as a font buffer.
That is deliberate: an SVG-to-PNG path relies on the font being installed
system-wide, and it is not on a clean machine, so the text silently falls
back to whatever monospace exists. Chips are derived from the config
(featured project tags, learning categories, bookmark folder names) and the
row is omitted when the source is empty.

The font is loaded as a variable font, `JetBrains_Mono({ subsets, display })`
with no `weight` array. Listing explicit weights emits five static files and
preloads one the page may not use; the variable file is a single 40 KB request
covering weights 100 to 800.

## Code Style

### Arrow functions only

Every function in `src/` and `scripts/` is an arrow function assigned to a
`const`. There are no `function` declarations and no `function` expressions
anywhere in the codebase, covering components, hooks, helpers, callbacks and
build scripts alike.

```typescript
export const assetPath = (path: string): string => { ... };
export const Navbar = () => { ... };
```

This is enforced by ESLint (`eslint.config.mjs`), so `pnpm lint` fails on any
`function` keyword:

- `func-style: ["error", "expression", { allowArrowFunctions: true }]`
- `prefer-arrow-callback`
- `no-restricted-syntax` blocking `FunctionDeclaration` and `FunctionExpression`

### Named exports only

Components and helpers are named exports, imported as
`import { Navbar } from "@/components/Navbar"`. `no-restricted-syntax` blocks
`ExportDefaultDeclaration`, with two exemptions where the default export is
not ours to choose:

- **`src/app/**`**, where Next.js resolves `page`, `layout`, `robots` and
  `sitemap` by default export. A named export there is silently ignored, so
  the page 404s or the route renders blank rather than failing the build.
  Every file convention Next.js may add later (`not-found`, `error`,
  `loading`, …) is covered by the same exemption.
- **`*.config.{mjs,ts,js}`**, since `next.config.ts`, `postcss.config.mjs` and
  `eslint.config.mjs` are read by their tools as default exports.

Third-party default imports (`next/link`, `next/image`) and JSON modules
(`portfolio-data.json`) stay default imports, since that is their published
shape.

### Define before use

Arrow consts do not hoist, so declarations are ordered dependencies-first:
a helper always appears above its first caller, in module scope and inside
function bodies alike. `@typescript-eslint/no-use-before-define` enforces it.

## Commands

The package manager is **pnpm**, pinned by the `packageManager` field in
`package.json`. Run `corepack enable` once and the right version is used
automatically; CI reads the same field via `pnpm/action-setup`.

```bash
pnpm dev      # Start development server (runs sync-data first)
pnpm build    # Production build -> static export in out/
pnpm preview  # Build, then serve out/ locally
pnpm lint     # Run ESLint
```

There is no `pnpm start`, because `next start` is incompatible with
`output: "export"`, so `preview` (`next build && pnpm dlx serve out`) is how
you look at a production build locally.

Turbopack is the default bundler for both `dev` and `build` in Next.js 16; no
flag is needed. `turbopack.root` is pinned to the project directory in
`next.config.ts` because a stray lockfile above the repo can otherwise make
Next infer the wrong workspace root.

`pnpm lint` currently reports pre-existing `react-hooks/set-state-in-effect`
errors. CI does not run lint; the deploy workflow runs `pnpm build` only.

## Deployment

GitHub Pages via `.github/workflows/deploy.yml`, triggered on push to `main`.
The build is a static export (`out/`). `NEXT_PUBLIC_BASE_PATH` supports project
pages; leave it unset for a custom domain. Use `assetPath()` from `lib/utils`
for asset URLs so they respect the base path.

Two things about `deploy.yml` that its shape does not show:

- The data env vars are declared at **job** level, not on the build step. The
  `postinstall` sync runs during `pnpm install`, so a step-level `env` would
  make install log a misleading "PORTFOLIO_DATA_URL not set" before the build
  fetched the real content.
- `NEXT_PUBLIC_BASE_PATH` is empty for the custom domain; it only takes a
  value (`/portfolio-website`) for project pages.

`.github/workflows/ci.yml` runs on every pull request. It builds **without**
`PORTFOLIO_DATA_URL`, so it exercises the placeholder path in
`data.config.example.ts`. That keeps the check working on forks, where
secrets are unavailable, and the code is what it gates. `deploy.yml` is what
verifies the real content fetch. Lint runs `continue-on-error` until the
standing `react-hooks` baseline is cleared; it cannot gate before then.

## Public Assets

```
public/
├── CNAME                 # Custom domain for GitHub Pages
├── cv.pdf                # Your CV/Resume (not tracked in git)
├── CV_README.md          # Instructions for CV setup
├── assets/               # Mirrored from portfolio-data (not tracked in git)
│   ├── icon.svg          # Favicon
│   ├── og-image.png      # Home Open Graph card (hand-made)
│   ├── og-*.png          # Per-route cards (generated)
│   └── ...               # Project cards and logos
└── projects/             # Legacy project image path used by the example config
    └── .gitkeep
```

**Note:** nothing under `public/assets/` is tracked. It is rebuilt from
`portfolio-data` on every sync, so deleting it is always safe. A build with no
`PORTFOLIO_DATA_URL`, such as CI or a fork, leaves it empty and ships without
images; that build is never deployed.

## Gitignored Files

- `src/lib/portfolio-data.json` - Fetched portfolio content
- `src/lib/data.config.ts` - Legacy local config (no longer used; ignored so
  stale local copies don't get committed)
- `public/assets/` - Images mirrored from portfolio-data
- `public/cv.pdf` - CV/Resume file
- `public/projects/*.jpg` - Project images (except .gitkeep)
- `public/projects/*.png` - Project images
- `.ai/` - AI assistant working files

## Notes for AI Assistants

### Prose style

**No em dashes, en dashes, or their HTML entities.** Anywhere: UI copy,
markdown, commit messages, PR descriptions, code strings, log output, YAML.
This is enforced twice, because one guard alone would leave a gap:

- `no-restricted-syntax` in `eslint.config.mjs` rejects them in string
  literals, template literals and JSX text under `src/` and `scripts/`, so the
  editor flags them as you type.
- `scripts/check-prose.ts` scans every tracked text file, which is the half
  ESLint cannot see (markdown, YAML, JSON). It runs on `prebuild` and as its
  own CI step, and unlike `pnpm lint` it is not `continue-on-error`, so it
  genuinely gates.

The fix is always to **reword the sentence**, never to swap the character for
a hyphen. An em dash almost always joins two clauses that read better as two
sentences, or as one clause with "because", "so", "which" or a comma. The
check script contains none of the four sequences it looks for, building them
from `String.fromCharCode` and a small `entity()` helper, so it never flags
its own source.

Avoid the `Label: explanation` construction in running prose too. A colon
introducing a list or a fenced code block is fine; a colon standing in for a
verb is the same tell as the em dash.

### No comments

This codebase is deliberately comment-free. **Do not write comments.** Not
banner dividers, not section headers, not explanatory one-liners, not JSDoc,
not trailing notes on a line of code, not `{/* … */}` in JSX, not `/* … */`
in CSS. If you are tempted to explain something in a comment, rename the thing
or restructure it so the code says it instead.

The only exceptions are comments that *do* something rather than explain
something:

- lint and compiler directives (`eslint-disable-*`, `@ts-expect-error`)
- a shebang line
- licence headers required by a third party

This applies to every file you touch: `.ts`, `.tsx`, `.css`, `.mjs`, `.js`,
and the GitHub Actions workflows in `.github/workflows/`. A `#` comment in a
YAML step is the same thing as a `//` comment in a component. If a step needs
explaining, name the step so it explains itself and put the reasoning here.
Removing a comment while editing nearby code is fine and welcome. Prose belongs
in this file, the README, or a PR description, never in the source.

Markdown, JSON content, and the code samples inside `learnings` entries are
content, not code: comments there are fine and should be left alone.

### Everything else

- Arrow functions only. Never write a `function` declaration or expression.
  See "Code Style" above; ESLint rejects them.

- Named exports only. `export default` is reserved for `src/app/**` (Next.js
  file conventions) and root tooling configs; ESLint rejects it elsewhere.

- All content flows through `portfolio-data.json` (or the example fallback) →
  `data.ts` → components; never hardcode personal data in components
- Never hardcode a themed colour; use the CSS variables or `THEMES` swatches
  (see Theme System)
- Skills display as chips in About (no progress bars/percentages)
- Metadata in layout.tsx imports from config, not hardcoded
- Shared hooks live in `lib/hooks.ts` and shared motion variants in
  `lib/motion.ts`, so reach for those before writing a local copy
- Prose (chat, commits, PRs, UI copy) is British English; code identifiers and
  CSS properties keep their required spelling
