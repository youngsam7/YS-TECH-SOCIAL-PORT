# YS Tech — frontend reconstruction

A React + Vite reconstruction of the YS Tech public website, using the Readdy Version 12 preview as the visual and content reference.

## Included

- Home feed with a three-column desktop layout and responsive mobile layout
- Projects page with all 10 portfolio entries and working category filters
- Separate Blogs page
- About page
- Shared private-message modal accessible from the public pages
- Form validation that keeps entered values when errors appear
- Responsive layouts and the YS Tech colour/type system

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Current limitations

- The private-message form currently validates in the browser only. It does not send or store messages until a secure backend and notification service are connected.
- Project likes, saves, analytics, content management, authentication, database, email marketing and the admin dashboard are not connected in this frontend pass.
- Images currently use Readdy's generated-image URLs. Replace them with owned/local assets before production if their continued availability or usage rights are uncertain.
- The dashboard is intentionally excluded because its Readdy design has not yet been approved.

## Verification note

The JSX/JavaScript files have been syntax-checked. Dependency installation could not complete in the current environment, so a Vite production build and live browser interaction test have not yet been verified. Run `npm install` on a machine with package-registry access, then `npm run build`.

## Project structure

```text
src/
  components/
    MessageForm.jsx
    SiteShell.jsx
  data/
    content.js
  pages/
    Home.jsx
    Projects.jsx
    Blogs.jsx
    About.jsx
  App.jsx
  main.jsx
  styles.css
```
