# build.portfolio

A full-stack platform for creating professional portfolio websites. Users sign in with Google, enter resume details through an intuitive dashboard, and get a live portfolio website at their own subdomain.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Auth**: Auth.js (NextAuth v5) with Google OAuth
- **Database**: PostgreSQL (Neon) with Prisma ORM
- **Styling**: Tailwind CSS v4
- **Validation**: Zod
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (or [Neon](https://neon.tech) free tier)
- Google OAuth credentials

### Setup

1. Clone and install:

```bash
git clone <repo-url>
cd build-portfolio
npm install
```

2. Copy `.env.example` to `.env` and fill in values:

```bash
cp .env.example .env
```

3. Set up the database:

```bash
npx prisma migrate dev --name init
```

4. Start the dev server:

```bash
npm run dev
```

### Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Random secret for session encryption |
| `NEXTAUTH_URL` | Base URL of the app |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `NEXT_PUBLIC_ROOT_DOMAIN` | Root domain for subdomain routing |

### Local Subdomain Testing

To test subdomains locally, use `username.localhost:3000` (works natively in Chrome) or add entries to `/etc/hosts`:

```
127.0.0.1 arjun.localhost
```

## Deployment (Vercel)

1. Push to GitHub and import in Vercel
2. Set all environment variables in Vercel dashboard
3. Add your custom domain and wildcard subdomain (`*.yourdomain.com`)
4. Configure Google OAuth redirect URI to `https://yourdomain.com/api/auth/callback/google`

## Project Structure

```
src/
├── app/
│   ├── (main)/           # Main app (landing, login, dashboard)
│   │   ├── dashboard/    # Auth-guarded dashboard pages
│   │   └── login/        # Login page
│   ├── portfolio/        # Portfolio rendering (SSR)
│   │   └── [username]/   # Dynamic portfolio pages
│   └── api/auth/         # Auth.js API routes
├── actions/              # Server Actions (CRUD)
├── components/
│   ├── dashboard/        # Dashboard form components
│   ├── portfolio/        # Portfolio template sections
│   └── ui/               # Shared UI components
├── lib/                  # Auth, Prisma, validators
├── middleware.ts          # Subdomain routing
└── types/                # TypeScript types
```
