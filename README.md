# YS Tech Social Port

The public-facing website and portfolio platform for **YS Tech - Your Tech Partner for Growth**.

This repository is a React + Vite application. It uses custom CSS (not Tailwind CSS), React Router for navigation and Lucide React for interface icons.

## Start here

Before changing code, read these project documents in order:

1. [Project Guide](docs/PROJECT_GUIDE.md) - product purpose, conventions and local development.
2. [Architecture](docs/ARCHITECTURE.md) - folder responsibilities, component rules and scrolling model.
3. [Design System](docs/DESIGN_SYSTEM.md) - brand tokens, typography, themes and Feed reference.
4. [Database and Backend Plan](docs/DATABASE_AND_BACKEND.md) - future data model and integration boundaries.
5. [Security Notes](docs/SECURITY.md) - security requirements before production.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Current architecture

- `src/pages/`: route-level pages (Feed, Projects, Blogs and About).
- `src/features/feed/components/`: Feed-specific reusable components.
- `src/components/`: shared layout and interface components.
- `src/components/theme/`: Light/Dark/System appearance control.
- `src/context/`: app-wide React context.
- `src/data/`: local seed content, not a database.
- `src/styles.css`: existing global styles.
- `src/styles/feed-refinement.css`: Feed typography, theme, reference components and scroll behaviour.
- `docs/`: project-specific documentation.

## Important product rules

- Visitor messages are private enquiries, never public posts.
- A frontend confirmation is not proof that a message was delivered.
- Do not add credentials or private API keys to browser code.
- Do not implement role security by hiding UI alone; enforce permissions on the backend.
- Keep the existing design of pages outside the authorised scope unchanged.
- Check the project guide before introducing a new dependency or changing shared styles.

## Current scope and limitations

This is an evolving frontend. Authentication, database persistence, server-side permissions, message delivery, email marketing and production analytics require backend/provider integration. The frontend must not present these as complete until those integrations exist.
