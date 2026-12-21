# YS Tech Design System

## Brand
- Name: YS Tech
- Tagline: Your Tech Partner for Growth
- Core palette: Navy `#0A2540`, green `#2ECC71`, teal `#00BFA6`, neutral background `#F5F7FA`, charcoal `#333333`.
- Typography: Poppins for display headings; Inter for body text and interface controls.

## Appearance modes
The site supports Light, Dark and System.
- Light is the default for first-time visitors.
- The selected preference is stored in local storage under `ys-tech-theme`.
- System follows the operating-system colour preference and listens for changes while selected.
- Components should consume theme tokens rather than hard-code light-only surfaces.

## Typography guidance
Body copy should generally be at least 15-16px on desktop. Secondary labels should remain comfortably readable; avoid reducing essential information to 10-12px. Use hierarchy through weight, spacing and colour before shrinking text.

## Feed reference components
- Feed hero: abstract cover, overlapping profile image, studio label, identity, short description, location/availability and two clear actions.
- Highlights: horizontally arranged circular shortcuts with image or icon, short label and accessible hit target.
- Quick message: profile image, pill-shaped launch control, attachment/security affordances and clear private-message reassurance. This is a shortcut into a private form, not a public post composer.

## Responsive behaviour
- Desktop: three-column shell with independently managed side rails and feed.
- Tablet: collapse columns according to the existing responsive layout.
- Mobile: single-column natural document flow; controls must remain reachable without horizontal page overflow.
