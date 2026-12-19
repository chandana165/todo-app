# Database schema

The application uses PostgreSQL through TypeORM.

## Entity relationship

```text
users (1) ──────────── (many) todos
```

Each todo belongs to exactly one user. A user can own many todos. Deleting a user cascades to that user's todos.

## users

| Column | PostgreSQL type | Rules |
|---|---|---|
| id | uuid | Primary key, generated UUID |
| name | varchar | Required |
| email | varchar | Required, unique |
| passwordHash | varchar | Required; bcrypt hash only |
| role | enum('USER', 'ADMIN') | Required; defaults to USER |
| createdAt | timestamptz | Defaults to current timestamp |

## todos

| Column | PostgreSQL type | Rules |
|---|---|---|
| id | integer | Primary key, generated |
| title | varchar(150) | Required |
| description | text | Optional |
| isCompleted | boolean | Required, defaults to false |
| userId | uuid | Required foreign key to users.id |
| createdAt | timestamptz | Creation timestamp |
| updatedAt | timestamptz | Updated automatically |

## Important constraints

- `users.email` is unique.
- `todos.userId` references `users.id` and is indexed by the relation.
- Public registration always creates the `USER` role. Clients cannot choose their role.
- Only an authenticated ADMIN may change another user's role.
- Todo reads and writes must be scoped to the authenticated user's ID. ADMIN access is handled explicitly by the service.
- Use TypeORM migrations for deployed environments. Keep `DB_SYNCHRONIZE=false` outside local development.
