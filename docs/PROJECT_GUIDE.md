# YS Tech Social Port - Project Guide

## Purpose
YS Tech Social Port is the public website and portfolio platform for YS Tech, a web development and digital-solutions studio. The public experience is inspired by social feeds, but it is not a public social network: visitors browse studio updates and work, then contact the studio privately.

## Product boundaries
- Public pages: Feed, Projects, Blogs and About.
- Private visitor contact: the message composer opens a private enquiry form. It must never publish visitor input into the public feed.
- Private administration, authentication, role management, analytics and database-backed content are future implementation areas. Do not simulate them as secure or production-ready features in frontend-only code.

## Local development
1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` before submitting changes.
5. Run `npm run preview` to inspect the production build locally.

## Current implementation conventions
- React components use function components and named/default exports.
- Use props for data and event callbacks; avoid coupling reusable UI to page-level state.
- Put feature-specific components and styles under `src/features/<feature>/`.
- Put shared UI under `src/components/`.
- Put reusable hooks under `src/hooks/`, app-wide context under `src/context/`, API access under `src/services/`, and pure helpers under `src/utils/`.
- Keep design tokens and global resets separate from feature styles.
- Use descriptive BEM-like class names: `block__element--modifier`.
- Do not add Tailwind. This project uses custom CSS.

## Editing rule
The Feed hero, Highlights and quick-message entry have a reference-led design. Other pages must retain their existing visual design unless a task explicitly authorises changes. Check the current UI before changing shared selectors.

## Content and database
Content currently imported from `src/data/content.js` is frontend seed content. Treat it as display data, not a source of truth. Future database integration should replace data access through service modules rather than scattering database SDK calls across components.

## Accessibility
Use semantic landmarks, descriptive labels, visible keyboard focus, buttons for actions and links for navigation. Keep text readable at mobile sizes and ensure dropdowns can be operated by keyboard.
