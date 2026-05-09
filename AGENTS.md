# AGENTS.md

This document describes the architecture, key conventions, and non-obvious decisions for AI agents working on this codebase.

## Project Overview

An AI-powered resume generator SaaS. Users create profiles, paste job descriptions, and get AI-tailored resumes with ATS scoring, keyword analysis, cover letters, and PDF/DOCX downloads. No auth — sessions are scoped by a random `session_id` stored in `localStorage`.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (SSR React, file-based routing) |
| AI | Anthropic Claude (`claude-sonnet-4-5`) via Netlify AI Gateway |
| Database | Netlify Database (Postgres) with Drizzle ORM (`@beta`) |
| Export | `jsPDF` + `html2canvas` (PDF), `docx` (DOCX) — lazy-imported client-side |
| Styling | Tailwind CSS 4 |
| Build | Vite 7 + `@netlify/vite-plugin-tanstack-start` |

## Directory Structure

```
src/routes/
  __root.tsx      # Root shell: sticky header with nav links, body background
  index.tsx       # Homepage: hero, features, how-it-works, templates preview, testimonials, CTA, footer/contact
  builder.tsx     # Main dashboard: profile manager, AI generation, resume preview, download
  templates.tsx   # Template gallery: 6 cards with preview images from /public/
  reviews.tsx     # User testimonials with masonry layout, stats

netlify/functions/
  profiles.mts    # REST CRUD: GET/POST /api/profiles, GET/PUT/DELETE /api/profiles/:id
  resumes.mts     # REST CRUD: GET/POST /api/resumes, GET/PUT/DELETE /api/resumes/:id
  ai-generate.mts # POST /api/ai-generate — calls Anthropic, returns JSON resume data

db/
  schema.ts       # Drizzle schema: `profiles` and `resumes` tables
  index.ts        # drizzle({ schema }) client using netlify-db adapter

netlify/database/migrations/   # SQL migrations auto-applied at deploy time

public/
  template-*.png  # Resume template preview images (6 files)

drizzle.config.ts  # Must point `out` to netlify/database/migrations
```

## Session / Auth Design

No Netlify Identity. Each browser session gets a UUID stored in `localStorage` (`resume_session_id`). Every API request sends this as `x-session-id` header. Functions filter all DB queries by `session_id` so users only see their own data.

## API Routes Pattern

Netlify Functions with `path` config array handle both collection and item routes:

```typescript
export const config = {
  path: ["/api/profiles", "/api/profiles/:id"],
};
```

The function checks `url.pathname` to determine if an `id` is present.

## AI Generation

`/api/ai-generate` accepts `{ profile, jobDescription, action }` where action is:
- `generate` — full tailored resume
- `optimize` — ATS optimization of existing content
- `cover-letter` — personalized cover letter

Returns structured JSON. The client merges this into the `GeneratedResume` state which overrides the raw profile in `ResumePreview`.

## Resume Templates

6 templates (`modern`, `minimal`, `corporate`, `twocol`, `creative`, `compact`) controlled entirely in the `ResumePreview` component via conditional class logic. No separate template files — template ID determines CSS class variants.

## PDF / DOCX Export

Both exports are lazy-imported (`await import(...)`) in the browser to avoid SSR issues. PDF uses `html2canvas` on the `#resume-preview` DOM element. DOCX uses the `docx` library to build a structured document from the profile data.

## Drizzle ORM Notes

- Must use `drizzle-orm@beta` and `drizzle-kit@beta` — the `netlify-db` adapter only exists on `@beta`
- After schema changes: `npx drizzle-kit generate` then commit the migration file
- Migrations output must go to `netlify/database/migrations/` (configured in `drizzle.config.ts`)
- Never run `drizzle-kit migrate` or DDL directly — Netlify applies migrations automatically at deploy

## Coding Conventions

- TypeScript strict mode, `@/` path alias for `src/*`
- Route files export a `Route` constant + a default component
- Client state via `useState`/`useCallback` (no Zustand needed at current scale)
- API calls wrapped in `apiFetch()` helper (adds session header)
- Tailwind utility classes
