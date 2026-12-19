# Week 3: PostgreSQL, login, and roles

## Stack
- React + TypeScript frontend
- NestJS REST API
- PostgreSQL database with TypeORM
- bcrypt password hashing
- JWT bearer authentication
- USER / ADMIN role-based authorization

## Backend setup

1. Install PostgreSQL and create a database named `todo_app`.
2. Open a terminal in `backend`.
3. Copy `.env.example` to `.env` and set your local database password and a long random JWT secret.
4. Install dependencies and regenerate the lockfile:

   ```bash
   npm install
   ```

5. Start the API:

   ```bash
   npm run start:dev
   ```

The API listens on port 3000 by default. Swagger is at `http://localhost:3000/api-docs`.

For this learning project, `DB_SYNCHRONIZE=true` lets TypeORM create/update tables during local development. Set it to `false` in production and use reviewed TypeORM migrations. The SQL reference is in `backend/database/schema.sql`.

## Frontend setup

1. Open a second terminal in `frontend`.
2. Run `npm install`.
3. Run `npm run dev` and open the Vite URL (normally `http://localhost:5173`).

The access token is kept in JavaScript memory only and is cleared on page refresh/logout. This avoids persisting a bearer token in localStorage/sessionStorage, but the user must log in again after refreshing.

## API overview

- `POST /auth/register` — create a USER account
- `POST /auth/login` — receive a short-lived JWT
- `GET /todos`, `POST /todos`, `GET /todos/:id`, `PATCH /todos/:id`, `DELETE /todos/:id` — require Bearer JWT
- `GET /admin/users` — ADMIN only
- `PATCH /admin/users/:id/role` — ADMIN only

The frontend cannot assign ADMIN during registration. Promote the first trusted administrator using the controlled SQL statement in `SECURITY_CHECKLIST.md`.

## Important before production

- Add login rate limiting at the API or gateway.
- Configure HTTPS and production secrets.
- Use database migrations; do not enable schema synchronization.
- Consider HttpOnly Secure SameSite cookies with CSRF protection if moving from in-memory bearer tokens to cookie-based sessions.
- Run every test in `SECURITY_CHECKLIST.md`; do not treat the checklist as passed until tests succeed.
