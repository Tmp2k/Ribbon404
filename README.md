# Ribbon404

Ribbon404 is a personal arcade of creative, family-friendly browser games, built through AI-assisted development.

It provides a shared platform for creating, playing and experimenting with games without requiring programming experience.

Ribbon404 is a non-commercial family project, publicly hosted for convenient access by family members.

## Project principles

- Fun and creativity first.
- Simple, reliable implementations.
- Mobile-first gameplay with desktop support.
- Independent game experiences within a single application.
- No paid dependencies or services.
- Easy AI-assisted development.
- Minimal infrastructure and maintenance.

## Technology stack

### Core

| Technology | Purpose |
|---|---|
| npm | Package management |
| React | Application and user interfaces |
| TypeScript | Application and game logic |
| Vite | Development server and production builds |
| TanStack Router | Type-safe, file-based routing |
| Tailwind CSS | Styling and responsive layouts |
| GitHub | Source control |
| Vercel | Static hosting and deployment |

### Testing

| Technology | Purpose |
|---|---|
| Vitest | Focused unit and game logic tests |
| Playwright | Browser, interaction and gameplay testing |

Testing infrastructure is introduced as needed.

### Recommended game libraries

Game libraries are optional and installed only when required.

| Package | Purpose |
|---|---|
| phaser | 2D game development |
| pixi.js | Accelerated 2D rendering |
| matter-js | 2D physics |
| howler | Audio and sound effects |
| zustand | Game state management |
| lucide-react | User interface icons |

Additional libraries may be introduced when justified by a game's requirements, provided they do not require payment, external accounts or credentials.

Simple games may use React, CSS, SVG or Canvas without requiring a game engine.

### Future 3D support

The following libraries may be considered when 3D game development is enabled:

| Package | Purpose |
|---|---|
| three | 3D graphics |
| @react-three/fiber | React-based 3D rendering |
| @react-three/drei | Reusable 3D components |
| @react-three/rapier | 3D physics |

The current development phase supports 2D games only. These libraries are documented for future consideration and should not currently be installed.

## Application architecture

Ribbon404 is a single client-side React application.

- One application entry point.
- One arcade homepage.
- One root package.json and package-lock.json.
- One shared dependency tree.
- One dedicated route per game.
- One production deployment.
- Independent, lazy-loaded game implementations.
- A central game registry.
- Shared behavioural contracts.
- No mandatory shared visual interface.

All dependencies are installed at the application root, regardless of which games use them.

Individual games may use different engines, rendering techniques, controls, visual styles and interface designs.

Games maintain independent runtime state, except for explicitly shared application preferences such as global mute.

No backend services, databases or authentication are required.

## Project structure

```
Ribbon404/
├── public/
├── src/
│   ├── routes/
│   │   ├── __root.tsx
│   │   ├── index.tsx
│   │   ├── attributions.tsx
│   │   └── games/
│   │       └── $slug.tsx
│   ├── games/
│   │   └── game-name/
│   │       ├── Game.tsx
│   │       ├── assets/
│   │       └── tests/
│   ├── shared/
│   │   ├── audio/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── assets/
│   ├── game-registry.ts
│   ├── attributions.ts
│   ├── styles.css
│   ├── routeTree.gen.ts
│   └── main.tsx
├── tests/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── vercel.json
├── README.md
└── AGENTS.md
```

This structure establishes conventions rather than requiring every directory or file to exist immediately.

Individual games may organise their internal files according to their complexity.

Game logic tests may live alongside their respective games. Application-wide and browser tests may live in the root tests directory.

## Routing and navigation

Routing uses TanStack Router with file-based route definitions.

| Route | Purpose |
|---|---|
| / | Arcade homepage and game registry |
| /games/star-collector | Example game |
| /games/ribbon-runner | Example game |
| /attributions | Central asset credits |

Selecting a game on the arcade homepage navigates to its dedicated route using client-side routing.

Each game provides an Exit action that returns the player directly to the arcade homepage at `/`.

Game identifiers use lowercase kebab-case and remain stable once published.

The generated route tree is maintained by TanStack Router tooling rather than edited manually.

Game routes support direct navigation, browser refreshes and browser history.

## Game registry

The central game registry provides metadata for the arcade homepage.

Each entry in `src/game-registry.ts` has a unique lowercase kebab-case slug, title, short description, category, icon, wide preview image and creator credit. The slug is the stable game identifier and determines its URL. The creator is a manually entered GitHub username displayed as plain text.

Example entry (with artwork imported from the game's local assets):

```typescript
{
  slug: 'star-collector',
  title: 'Star Collector',
  description: 'Explore space and collect stars!',
  category: 'arcade',
  icon: starCollectorIcon,
  image: starCollectorBanner,
  creator: 'Tmp2k'
}
```

Add the entry to the games array and export the game component as the default export of `src/games/<slug>/Game.tsx`. The file-based route at `/games/$slug` gives every registered game its own URL and loads its implementation on demand. The homepage builds game panels from registry metadata alone.

## Independent game interfaces

The arcade homepage is a game launcher, equivalent to the main menu of a collection of standalone games. Launching a game replaces the launcher completely with a full-viewport experience. Although games share one React application, each should feel like a separate application to the player.

Each game is an independent visual experience and controls its entire interface, including:

- Gameplay.
- Visual identity.
- Layout.
- Start screen.
- Menus.
- Settings.
- Controls.
- Audio controls.
- Pause and restart behaviour.
- Game-over and completion screens.

There is no shared game shell, persistent application header, sidebar, footer or navigation bar.

The application root provides routing and shared non-visual functionality only. Game routes occupy the full available browser viewport, without launcher chrome, content-width constraints, outer margins or inherited launcher styling. Full-viewport presentation does not require the browser Fullscreen API; immersive browser fullscreen may be offered optionally.

Every game implements its own Exit action and access to the global mute preference.

There is no prescribed visual design or placement for these controls.

Games may reuse individual utilities or components where useful, but do not inherit a visual design system from the launcher or other games.

## Global audio preference

Ribbon404 maintains a single global mute state shared by the arcade homepage and every game.

The preference is stored in localStorage and persists across navigation, refreshes and browser sessions.

A lightweight shared audio context and hook expose the current mute state and actions to change it.

Suggested storage key:

```
ribbon404:audio:muted
```

All music and sound effects respect this preference, regardless of the rendering or audio library used.

Individual games may provide additional audio settings, such as separate music and sound effect volumes. Global mute takes precedence over all individual audio settings.

Games control the appearance and placement of their own audio controls.

Audio belonging to a game stops when the player exits that game.

## Styling

Tailwind CSS is the primary styling system for the application and game interfaces.

Individual games may also use conventional CSS, CSS animations, SVG, Canvas or game-engine rendering where appropriate.

Each game has its own art direction, typography, colour palette, backgrounds, interface styling and visual atmosphere, selected to suit its concept and genre. Retro styling is not a project-wide default. When no style is specified, the game's creative brief determines its visual identity independently of the launcher and existing games.

Scope launcher-specific styles, fonts and theme tokens to the launcher. Scope game-specific styles and fonts to their respective games. Global styles should provide only neutral technical foundations and must not impose typography, colours, decorative styling, layout constraints or a visual theme on games.

## Supported game types

The initial development phase supports 2D games, including:

- Top-down adventures.
- Platformers.
- Arcade games.
- Puzzle games.
- Racing games.
- Simulation games.
- Virtual pets.
- Cartoon action games.
- Creative and sandbox games.

3D game development may be enabled in a future phase.

## Device support

Games are designed primarily for mobile touchscreens while also supporting desktop computers.

Supported input methods include:

- Touch.
- Keyboard.
- Mouse.

Games may adapt their layout, controls and orientation requirements to suit their gameplay.

## Assets and attributions

Game-specific artwork, sounds, sprites, fonts and other assets are stored alongside their game implementation.

Assets used by multiple games may be stored in shared directories.

Assets may be created, generated, sourced or imported as needed.

No asset purchases, paid subscriptions or external accounts are required.

Assets are hosted locally as part of the application rather than relying on external asset services.

Asset credits and required attribution are consolidated on a single page at `/attributions`.

The arcade homepage provides a small, unobtrusive text link to this page.

Individual games do not need separate attribution screens unless specifically required by an asset's terms of use.

## Game persistence

Games may use local browser storage to save:

- High scores.
- Game progress.
- Unlocked levels.
- Player preferences.
- Game-specific audio settings.

Game-specific storage keys are namespaced by game identifier.

Global application preferences use separate application-level keys.

No external database or user account is required.

Saved data belongs to the current browser and device.

## Local development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Testing and type-checking commands are provided through npm scripts as the corresponding infrastructure is introduced.

The Vite development server provides immediate previews while developing games.

## Deployment

Ribbon404 is hosted on Vercel as a static client-side application.

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | npm run build |
| Output directory | dist |
| Production branch | main |

Vercel is configured to support client-side routing, including direct navigation and refreshes on game URLs.

Changes to the production branch trigger deployment through the GitHub integration.

The application uses a publicly accessible hosting URL intended for family use. No custom domain, public promotion, analytics or search engine visibility is required.

The repository maintainer reviews and publishes changes. AI-assisted game development does not automatically publish changes.

## AI-assisted development

AI agents may create games, modify existing games, generate or import assets, introduce appropriate dependencies and perform testing.

The project is designed for creators who may have no programming experience.

All AI-assisted development is governed by AGENTS.md.
