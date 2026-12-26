# mmmut-connect
Unified Digital Campus Ecosystem for MMMUT Students

Production-oriented full-stack web application for **Madan Mohan Malaviya University of Technology (MMMUT), Gorakhpur**.

## Technology Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Backend / Data / Auth / Storage:** Supabase (PostgreSQL with RLS, Auth, Storage)
- **Validation:** Zod
- **Version Control & Deployment:** GitHub + Vercel

## Architecture Overview

```text
Browser (React Client)
  └── Anon key + session cookie ──▶ Next.js App Router (Vercel)
                                      ├── SSR / Server Actions ──▶ Supabase Auth
                                      ├── RLS-enforced queries ──▶ Supabase PostgreSQL
                                      ├── Signed URLs          ──▶ Supabase Storage
                                      └── Server-only routes   ──▶ Service Role Key (never sent to client)
```

### Folder Structure

```text
mmmut-connect/
├── .env.example                 # Placeholder env vars (committed)
├── .gitignore                   # Excludes .env*, .next/, node_modules/, Supabase temp state
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── package.json
├── README.md
├── supabase/
│   ├── migrations/              # Versioned SQL migrations (tables, indexes, RLS)
│   └── seed/                    # Reference templates only (no invented university data)
└── src/
    ├── proxy.ts                 # Session refresh entry (Next.js App Router)
    ├── app/
    │   ├── layout.tsx
    │   ├── globals.css
    │   ├── page.tsx             # Landing page & Phase 0 status
    │   ├── (public)/login/      # Authentication shell
    │   ├── (portal)/            # Role-aware portal shell & dashboard
    │   └── api/health/route.ts  # Non-sensitive health check endpoint
    ├── components/
    │   └── layout/              # Shared layout primitives
    ├── features/                # Domain-isolated modules (auth, resources, attendance, etc.)
    ├── lib/
    │   ├── auth/roles.ts        # Authoritative role definitions
    │   ├── constants/modules.ts # Module registry metadata
    │   ├── supabase/
    │   │   ├── client.ts        # Browser client (anon key only)
    │   │   ├── server.ts        # SSR/RSC cookie-aware client
    │   │   ├── middleware.ts    # Session refresh helper
    │   │   └── admin.ts         # Service-role client (guarded with `import "server-only"`)
    │   ├── env.ts               # Zod-validated public vs. server-only env helpers
    │   └── utils.ts             # Class name helpers
    └── types/
        └── database.ts          # Placeholder ready for Supabase CLI codegen
```

## Planned Modules

| Phase | Modules |
| :--- | :--- |
| **Phase 0** | Foundation, architecture docs, Supabase SSR helpers, `/api/health` |
| **Phase 1** | Supabase Auth, core academic schema, RLS policies, role-gated dashboards |
| **Phase 2** | Notice Board, Holidays, Branch-wise Timetable, Student Calendar |
| **Phase 3** | Academic Resources & Notes, Attendance Tracker |
| **Phase 4** | Digital Student ID (QR verification), Fee Dashboard |
| **Phase 5** | Clubs & Events, Examination Portal |
| **Phase 6** | Admin console, audit logs, automated testing, Vercel production hardening |

## User Roles

- **Student** — Views personal attendance, ID, fees, notices, calendar, timetable, exams, resources, and clubs.
- **Faculty** — Manages assigned course resources, attendance sessions, department notices, and mark entry.
- **Administrator** — Manages users, roles, academic structure, timetables, fee records, notices, holidays, exams, and clubs.

## Environment Variables

Copy `.env.example` to `.env.local` and configure values from your Supabase project:

```dotenv
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Security Guidelines

- **Never commit `.env.local`** or real credentials to Git.
- **Never expose `SUPABASE_SERVICE_ROLE_KEY`** in frontend code or prefix it with `NEXT_PUBLIC_`.
- **`src/lib/supabase/admin.ts`** is guarded with `import "server-only"` and bypasses RLS — only call it after explicit server-side authorization checks.
- **Enforce authorization in three layers:** routing layer, Server Actions / Route Handlers, and PostgreSQL Row Level Security (RLS).
- **No fabricated university data or demo credentials** are stored in this repository.

## Local Development

> **Windows PowerShell note:** If `npm.ps1` is blocked by execution policy, use `npm.cmd` and `npx.cmd` instead.

```bash
npm.cmd install
npm.cmd run dev
```

Verification commands:

```bash
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Health check: `GET /api/health` returns `{ status, service, supabaseConfigured, timestamp }` without exposing any secrets.

## Generating Supabase Types (Phase 1+)

Once your Supabase schema is deployed:

```bash
npx supabase gen types typescript --project-id <your-project-id> > src/types/database.ts
```
