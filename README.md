# Kanopy Project Search

Search and filter projects. Google sign-in, limited to an email allowlist.
Next.js (App Router), TypeScript, Tailwind, Auth.js. No database.

## Setup

Needs Node 20.9 or newer.

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in every value.
3. In Google Cloud Console, create an OAuth client ID (Web application) with the redirect URI
   `http://localhost:3000/api/auth/callback/google`.
4. `npm run dev`, then open http://localhost:3000.

## Access control

- Only emails in `ALLOWED_EMAILS` (comma-separated, case-insensitive) can sign in.
- Every protected page re-checks the list on the server with `requireUser()` (`lib/require-user.ts`).
  Call it at the top of any new page or route that reads project data.
- If the list is empty, nobody gets in.
- Restart the server after changing environment variables.

## Deploying

Set the same variables on the host and add `https://<your-domain>/api/auth/callback/google`
as a redirect URI. Outside Vercel, also set `AUTH_TRUST_HOST=true`.

## Layout

| Folder | Contents |
| --- | --- |
| `app/` | Pages and the auth route |
| `components/` | UI pieces |
| `data/` | Made-up project data (`projects.ts`) |
| `lib/` | Auth, allowlist, search and formatting |

Scripts: `npm run dev`, `npm run build`, `npm start`, `npm run typecheck`.
