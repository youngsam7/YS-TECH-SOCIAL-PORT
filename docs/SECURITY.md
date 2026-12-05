# Security Notes

## Trust boundaries
Everything delivered to the browser is public. Hiding a button or route in React is not access control. Private data, secrets and privileged operations must be protected by server-side authentication and authorisation.

## Required controls before production
- Use HTTPS everywhere.
- Store secrets only in server-side environment variables.
- Validate and sanitise all form input on the server.
- Apply rate limits, spam protection and abuse monitoring to public endpoints.
- Restrict uploads by file size, MIME type and verified file content; rename stored files and scan where appropriate.
- Use secure, HttpOnly, SameSite cookies for session credentials where cookie sessions are used.
- Protect state-changing cookie-authenticated requests against CSRF.
- Apply least-privilege role permissions and check them on every server request.
- Log administrative actions without logging passwords, session tokens or unnecessary personal data.
- Provide secure account recovery, session revocation and multi-factor authentication for administrators.
- Back up data and test restoration.
- Keep dependencies updated and review security advisories.

## Private messages
The quick-message panel is only an entry point. Message content must be sent to a protected backend endpoint, stored with restricted access, and shown only to authorised staff. Never expose private messages in public post APIs or public analytics.

## Email
Do not treat a successful database insert as proof of email delivery. Use a server-side email provider integration, record delivery status where available, and handle retries safely.

## Frontend safeguards
Avoid rendering untrusted HTML. If rich text is required, sanitise it with a maintained library and enforce safe URL protocols. Do not put admin credentials, API secret keys or private service tokens in Vite client environment variables.
