# Munger

A personal life-logging app. Capture what you're doing, todos with time estimates,
freeform markdown logs, and daily reflection answers — so the data can later be
served over an **MCP server** for Claude to query ("how have my last few days
been, did my decision bets pan out?"), enriched with Whoop + screen-time data.

## Features (current)

- **Tasks** — what you're doing / plan to do, with an expected time, actual time,
  status (to-do / in-progress / done), and a markdown description.
- **Logs** — freeform, timestamped journal entries with markdown + live preview,
  fully editable.
- **Daily check-in** — a set of recurring questions (e.g. "What did you enjoy most
  today?") you answer each day; manage the question list on the Questions page.
- **Today dashboard** — quick task add, the day's active tasks, the daily check-in,
  and a quick log box in one place.

## Stack

- **Backend:** Django 5.1 + Django REST Framework + drf-spectacular (OpenAPI) +
  PostgreSQL. App lives in `backend/tracker/`.
- **Frontend:** React 19 + Vite + TanStack Router + TanStack Query + shadcn/ui +
  Tailwind v4, with a **typed API client auto-generated** from the OpenAPI schema
  (`@hey-api/openapi-ts`).
- **Infra:** Docker Compose (Postgres, Django, Vite dev server, Dozzle log viewer).

## Getting started

Prerequisites: Docker Desktop, and `pnpm` for regenerating the API client.

```bash
# 1. Start the stack (Postgres + backend + frontend + dozzle)
docker compose up --build

# 2. In another terminal: run migrations, seed daily questions, regenerate the client
docker exec -it munger-app-backend-1 python manage.py migrate
docker exec -it munger-app-backend-1 python manage.py seed_questions
cd frontend && pnpm install && pnpm generate-api
```

`runMigration.sh` bundles the makemigrations/migrate + client regeneration steps.

### URLs (ports from `.env`)

| Service        | URL                            |
| -------------- | ------------------------------ |
| Frontend       | http://localhost:3004          |
| Backend API    | http://localhost:8003/api/     |
| API docs       | http://localhost:8003/api/docs/ |
| Django admin   | http://localhost:8003/admin/   |
| Dozzle (logs)  | http://localhost:5053          |

## API

REST endpoints under `/api/` (full schema at `/api/docs/`):

- `tasks/`, `logs/`, `questions/`, `daily-answers/` — standard CRUD.
- `checkin/?date=YYYY-MM-DD` — active questions paired with that date's answers
  (convenience endpoint for the daily check-in and the future MCP server).

## Roadmap (next passes)

- **Whoop integration** — pull daily recovery / strain / sleep via the official
  OAuth2 API.
- **Screen time** — note: Apple provides no off-device export API for Screen Time,
  so this will use an iOS Shortcut that POSTs a daily summary (or manual entry).
- **MCP server** — a standalone server exposing these endpoints as tools so Claude
  can review the last few days and evaluate decisions.

## Notes

- Single-user, no authentication (local personal tool).
- Timestamps are stored in UTC; daily grouping uses your local date.
