# Local development

Each application has its own dependencies and runs independently. Copy the relevant `.env.example` to `.env` (or `.env.local` for Next.js) and keep credentials out of Git.

- Mobile: `cd apps/mobile`, `npm ci`, then `npm start`. Set `EXPO_PUBLIC_API_URL` to the backend origin. A physical device needs the development computer's reachable LAN address, not localhost. Expo public variables are embedded in the client and must never contain secrets.
- Backend: `cd apps/backend`, create a Python 3.11+ virtual environment, run `pip install -e ".[test]"`, then `uvicorn app.main:app --reload`. Health: `/api/v1/health`; tests: `pytest`. Set `DATABASE_URL` to a Neon PostgreSQL URL using `postgresql+psycopg://` and Neon-required SSL parameters, such as `?sslmode=require`. Run Alembic from this directory. No database connection is needed for health checks.
- Admin: `cd apps/admin`, `npm ci`, then `npm run dev`. Set `NEXT_PUBLIC_API_URL` to the same backend origin; public variables must not contain secrets. Configure `CORS_ORIGINS` on the backend as a JSON array of permitted dashboard origins.
- Docker: `docker compose up --build` starts the backend. Copy `apps/backend/.env.example` to `apps/backend/.env` to supply a database URL if needed. No database is provisioned by Compose.

The API clients expose a health request for integration; existing mobile screens have not been changed. Authentication and role authorization are not implemented. Future admin endpoints must enforce authorization on the server. Offline SQLite and synchronization are not implemented by this scaffold.
