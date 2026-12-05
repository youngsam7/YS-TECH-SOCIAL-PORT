# Architecture and Code Organisation

## Runtime
- Vite serves and bundles the application.
- React renders the interface.
- React Router handles public page navigation.
- Lucide React provides interface icons.
- Custom CSS controls layout, themes, typography and responsive behaviour.

## Main folders
```
src/
  assets/                 Local images and static assets
  components/             Shared components
    theme/                Theme selector and appearance UI
  context/                App-wide React contexts
  data/                   Temporary local content
  features/feed/          Feed-specific components
    components/
    styles/
  pages/                  Route-level pages
  styles/                 Global and feature stylesheets
  services/               Future API/database boundary
  hooks/                  Reusable React hooks
  utils/                  Pure helper functions
docs/                     Project and engineering documentation
```

Some future-facing folders may be created as the project grows; do not create empty abstractions without a real use case.

## Component rules
- Components should have one clear responsibility.
- Pass variable content and actions through props.
- Keep state close to the component or feature that owns it.
- Share state globally only when multiple distant parts of the application need it.
- Keep network/database logic out of presentation components.
- Prefer small named helper functions over deeply nested inline logic.

## Styling rules
- Global tokens and resets belong in the global stylesheet.
- Feature-specific styles belong beside that feature or in `src/styles/`.
- Avoid styling unrelated pages through broad selectors.
- Prefer class names tied to the component being styled.
- Use CSS custom properties for theme-dependent values.

## Feed scrolling model
On wide desktop layouts, the application shell is fixed to the viewport. The central `.feed-column` owns the visible feed scroll. Left and right rails use their own overflow containers and hidden scrollbars. Each scroll container uses `overscroll-behavior: contain` to prevent scroll chaining. On smaller screens, the layout returns to normal document scrolling for a predictable mobile experience.
