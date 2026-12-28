# Hiry - Public Careers Portal

**A server-rendered public job board for the [Hiring Optimization & Automation Platform](https://github.com/kkatalz/hiring-optimization-and-automatization-platform).**

Candidates browse, filter, and bookmark open positions with server-rendered HTML and dynamic SEO metadata, then jump straight into the main platform to apply.

Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4.

---

## Connected platform

Hiry reads public vacancies from the Hiring Platform API and links candidates to the main app for login and applications.

|                        |                                                                            |
| ---------------------- | -------------------------------------------------------------------------- |
| **Main web app**       | https://hiring-optimization-and-automatizat.vercel.app/                    |
| **API docs (Swagger)** | https://hiring-platform-api-h3bz.onrender.com/api/docs                     |
| **Main repository**    | https://github.com/kkatalz/hiring-optimization-and-automatization-platform |

> **Note.** The hosted API runs on Render's free tier and sleeps after ~15 minutes of inactivity. The first request wakes it up and can take up to a minute; requests after that are fast.

---

## Screenshots

<details>
<summary>Click to expand</summary>

**Landing page (`/`)**

<img width="800" alt="Hiring Platform Careers landing page" src="./attachments/home.png" />

**Open positions & filters (`/vacancies`)**

<img width="800" alt="Open positions page with search and filters" src="./attachments/vacancies.png" />

**Saved jobs (`/saved`)**

<img width="800" alt="Saved jobs page backed by httpOnly cookie" src="./attachments/saved-jobs.png" />

</details>

---

## Routes and features

| Route                  | Type             | What it does                                                                                                                                  |
| ---------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                    | Server Component | Public careers landing page linking to open positions                                                                                         |
| `/vacancies`           | Server Component | Paginated job list with URL-driven filters (`name`, `tag`, `commitment`, `page`), `loading.tsx`, and `error.tsx`                              |
| `/vacancies/[id]`      | Server Component | Job overview, language requirements, screening questions preview, dynamic SEO metadata (`generateMetadata`), and custom 404 (`not-found.tsx`) |
| `/saved`               | Server Component | Bookmarked jobs loaded from an `httpOnly` cookie (`saved_vacancies`), fetched in parallel                                                     |
| `POST /api/revalidate` | Route Handler    | On-demand cache invalidation protected by the `x-revalidate-secret` header                                                                    |

---

## How it works

### URL-driven search and filtering

`VacancyFilters` (a small Client Component) writes filter selections into the URL query string (`/vacancies?name=...&tag=...&commitment=...&page=1`). The `/vacancies` Server Component reads `searchParams` and fetches matching jobs on the server, so filtered views are shareable and reload cleanly.

### Cookie-backed saved jobs

Clicking **Save job** calls the `toggleVacancyBookmarkCookie` Server Action. It updates an `httpOnly` cookie (`saved_vacancies`, 30-day TTL) and calls `revalidatePath` for `/vacancies`, `/vacancies/[id]`, and `/saved` so every view stays in sync without requiring an account.

### Caching and on-demand revalidation

All API calls live in `src/lib/vacanciesApi.ts` and run on the server:

- **Search (`POST /vacancies/public/search`)** uses `cache: 'no-store'` so results are always fresh.
- **Filter tags (`GET /vacancies/public/existing-tags`)** revalidate every **300s** under the `vacancy-tags` cache tag.
- **Vacancy details & questions** revalidate every **60s** under the `vacancy-<id>` cache tag.
- **`POST /api/revalidate`** checks the `x-revalidate-secret` header and clears the `vacancy-tags` tag plus `/vacancies` and `/vacancies/[id]` caches on demand.

---

## Architecture

```mermaid
flowchart LR
    B([Browser]) -->|"HTML, Server Actions"| NX["Hiry<br/>Next.js 16 App Router<br/>port 3001"]
    NX -->|"Server-side fetch<br/>public endpoints"| API["Hiring Platform API<br/>NestJS 11"]
    API -.->|"POST /api/revalidate<br/>x-revalidate-secret"| NX
    B -->|"Login / Apply links"| SPA["Main Hiring Platform<br/>React 19 SPA"]
```

Server Components handle data fetching and HTML rendering; only interactive controls (`VacancyFilters`, `SaveVacancyButton`, and `error.tsx`) ship client JavaScript.

---

## Tech stack

|               |                                                               |
| ------------- | ------------------------------------------------------------- |
| Framework     | Next.js 16 (App Router, Turbopack, Cache Components)          |
| UI            | React 19, TypeScript, Tailwind CSS 4                          |
| Data fetching | Native server-side `fetch` with per-endpoint cache rules      |
| Mutations     | Next.js Server Actions + `httpOnly` cookies                   |
| Quality       | TypeScript (`tsc --noEmit`), ESLint 10 (`eslint-config-next`) |

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              shared header, metadata template, main shell
│   ├── page.tsx                landing page (/)
│   ├── vacancies/
│   │   ├── page.tsx            searchable, paginated vacancies list
│   │   ├── loading.tsx         list loading skeleton
│   │   ├── error.tsx           route error boundary
│   │   └── [id]/
│   │       ├── page.tsx        vacancy details + generateMetadata
│   │       └── not-found.tsx   404 view for missing/invalid IDs
│   ├── saved/
│   │   ├── page.tsx            bookmarked vacancies from cookie
│   │   └── loading.tsx         saved list loading state
│   ├── actions/
│   │   └── savedVacancies.ts   Server Action to toggle saved cookie
│   └── api/
│       └── revalidate/route.ts on-demand cache invalidation endpoint
├── components/
│   ├── VacancyCard.tsx         server-rendered job card
│   ├── VacancyFilters.tsx      client filter form synced with URL params
│   └── SaveVacancyButton.tsx   client bookmark button using useTransition
├── lib/
│   ├── vacanciesApi.ts         server-only NestJS public API client
│   └── savedVacancies.tsx      cookie reader for saved vacancy IDs
└── types/
    └── vacancy.ts              shared public vacancy TypeScript types
```

---

## Running locally

**Prerequisites:** Node.js 20+.

```bash
cp .env.example .env
npm ci
npm run dev                   # http://localhost:3001
```

Without `API_BASE_URL`, the app falls back to the hosted Render API, so you can run the portal locally without starting the backend.

### Scripts

| Command             | What it runs                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start dev server on port `3001`       |
| `npm run build`     | Production build                      |
| `npm start`         | Serve production build on port `3001` |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`)     |
| `npm run lint`      | ESLint check                          |

### Environment variables

| Variable                   | Scope       | Used for                                                                                               |
| -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------ |
| `API_BASE_URL`             | Server-only | NestJS API base URL (defaults to the hosted Render API; use `http://localhost:3000` for local backend) |
| `REVALIDATE_SECRET`        | Server-only | Shared secret checked in `x-revalidate-secret` by `POST /api/revalidate`                               |
| `NEXT_PUBLIC_MAIN_APP_URL` | Public      | Base URL of the main React app for Login and Apply links (defaults to `http://localhost:5173`)         |

---

## About

Companion public careers portal built to extend the [Hiring Optimization & Automation Platform](https://github.com/kkatalz/hiring-optimization-and-automatization-platform) with server-side rendering, SEO metadata, Server Actions, and Next.js caching.

Written by [Zlata Karbovska](https://github.com/kkatalz).
