# Database and Backend Integration Plan

## Frontend-only status
The current frontend is not a database-connected application. Local content files are seed content. A message form must not claim a message has been delivered unless a backend confirms success.

## Suggested data domains
- users: authenticated account identity and status
- roles and permissions: explicit permission grants and role membership
- projects: title, slug, summary, content, category, technologies, media, status, timestamps
- posts: content type, body, media, category, publication status, schedule and author
- blog_articles: title, slug, body, metadata, author, status and publication dates
- private_messages: sender details, message body, attachment references, status and timestamps
- subscribers: email, consent source, consent timestamp, subscription status and unsubscribe token
- media_assets: storage key, MIME type, file size, dimensions, uploader and access policy
- audit_events: actor, action, target, timestamp and safe metadata

## Integration boundary
Create service modules that expose application operations such as `listProjects`, `getProjectBySlug`, `submitPrivateMessage` and `subscribeToNewsletter`. Components should call these services or feature hooks, not query the database directly.

## Server responsibilities
- Validate and normalise all incoming fields.
- Authenticate users and authorise every privileged action on the server.
- Enforce role and resource-level permissions.
- Rate-limit public forms and protect against spam.
- Validate file type, size and content; store uploads outside executable web roots.
- Keep secrets and service credentials in server environment variables.
- Return explicit success/error responses; do not infer delivery from a button click.

## Privacy and consent
A private enquiry must not automatically subscribe its sender to marketing. Newsletter signup needs a separate, explicit consent action and a working unsubscribe path. Collect only information needed to respond.
