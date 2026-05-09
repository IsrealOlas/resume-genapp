# AI Resume Generator

A modern, AI-powered resume builder that helps job seekers create, optimize, and download professional resumes for free. Built with TanStack Start and deployed on Netlify.

## Features

- **AI Resume Generation** — Paste a job description, get a tailored resume with ATS-optimized bullet points
- **Profile Management** — Save and manage multiple resume profiles (stored in Netlify Database)
- **6 Professional Templates** — Modern, Minimal, Corporate ATS, Two-Column, Creative, Compact
- **PDF & DOCX Export** — Download resumes in both formats, preserving template layout
- **ATS Scoring** — Real-time compatibility score with keyword analysis
- **Cover Letter Generator** — AI writes personalized cover letters alongside resumes
- **Version History** — Generated resumes auto-saved to cloud

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (SSR React) |
| Routing | TanStack Router v1 (file-based) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| AI | Anthropic Claude via Netlify AI Gateway |
| Database | Netlify Database (Postgres + Drizzle ORM) |
| Export | jsPDF + html2canvas (PDF), docx (DOCX) |
| Deployment | Netlify |

## Local Development

```bash
npm install
netlify dev   # Starts on http://localhost:8888
```

> Requires Netlify CLI. Run `npm install -g netlify-cli` if not installed.

## Project Structure

```
src/routes/
  __root.tsx     # Root layout + sticky header
  index.tsx      # Homepage
  builder.tsx    # Resume builder dashboard
  templates.tsx  # Template gallery
  reviews.tsx    # User reviews

netlify/functions/
  profiles.mts   # Profile CRUD API
  resumes.mts    # Resume CRUD API
  ai-generate.mts # AI generation via Anthropic

db/
  schema.ts      # Drizzle schema (profiles, resumes)
  index.ts       # DB client

netlify/database/migrations/   # Auto-applied SQL migrations
```

## Environment

No manual environment variables needed. Netlify AI Gateway automatically provides `ANTHROPIC_API_KEY` and `ANTHROPIC_BASE_URL` in all compute contexts.
