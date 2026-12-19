-- PostgreSQL schema reference for the Todo Manager.
-- TypeORM entities also describe these tables. Prefer migrations for production changes.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TYPE users_role_enum AS ENUM ('USER', 'ADMIN');

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(100) NOT NULL,
  email varchar(254) NOT NULL UNIQUE,
  "passwordHash" varchar(100) NOT NULL,
  role users_role_enum NOT NULL DEFAULT 'USER',
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  title varchar(150) NOT NULL,
  description text,
  "isCompleted" boolean NOT NULL DEFAULT false,
  "userId" uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX "IDX_todos_userId" ON todos("userId");
