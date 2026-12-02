# Dynamic Canvas Desktop

A dynamic, interactive canvas workspace that turns a blank screen into a personalized
productivity dashboard. Drag and drop customizable widgets (notes, clocks, calendars,
counters, system info, icons, titles), manage calendar events, design notifications,
and create automation rules — all persisted locally in the browser.

Built with [GitHub Spark](https://github.com/spark), Vite, React 19 and TypeScript.

## Features

- Canvas editor with a drag-and-drop widget system (add, move, resize, delete)
- Calendar and events with categories, colors and notifications
- Advanced notification designer (shape, color, font, position, animation, sound, dismissal)
- Automation rules engine (`if trigger then action`)
- Media library and ready-made canvas templates
- Local-first persistence via Spark's `useKV` (no backend required)

## Tech stack

- Vite 6, React 19, TypeScript ~5.7
- Tailwind CSS 4, Radix UI, Framer Motion, Phosphor Icons
- `@github/spark` for storage and the Spark Vite plugin

## Getting started

Prerequisites: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

The dev server starts on the port configured by Vite (default 5173).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run ESLint over the project |
| `npm run preview` | Preview the production build locally |
| `npm run optimize` | Optimize Vite dependencies |

## Project structure

```
src/
  App.tsx                 # Root component and top-level state
  components/
    Canvas.tsx            # Canvas surface and widget rendering
    SettingsPanel.tsx     # Settings sidebar
    settings/             # Settings sections (calendar, automation, media, templates)
    widgets/              # Widget implementations
    ui/                   # shadcn/Radix UI primitives
  hooks/                 # React hooks
  lib/                   # Media library, templates, utilities
  types/                 # Shared TypeScript types
  styles/                # Global and theme styles
```

## Notes

- No backend is required; all data is stored locally through Spark's key-value store.
- `node_modules` is not committed; run `npm install` before developing.

## License

The Spark Template files and resources from GitHub are licensed under the MIT License,
Copyright GitHub, Inc. See [LICENSE](./LICENSE).