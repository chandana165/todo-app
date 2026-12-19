# Security checklist

Use this checklist only after running the listed tests in your local environment. A checked item means the test was performed and passed; it is not automatically passed by adding code.

## Application controls

- [ ] Passwords are stored as bcrypt hashes (cost factor 12); plaintext passwords are never stored or returned.
- [ ] Registration always assigns USER; the request body cannot set ADMIN.
- [ ] Duplicate email registration is rejected.
- [ ] Login returns a short-lived signed JWT; invalid and expired tokens are rejected.
- [ ] Todo endpoints require a valid Bearer token.
- [ ] A USER can list, read, update, and delete only their own todos.
- [ ] An ADMIN can list and manage todos across users.
- [ ] Admin user-list and role-change endpoints reject USER accounts.
- [ ] DTO validation rejects unknown properties and invalid input.
- [ ] Database queries use TypeORM parameterized repository methods; no user input is concatenated into SQL.
- [ ] CORS allows only the configured frontend origin.
- [ ] Database credentials and JWT secret are stored in environment variables; real .env files are not committed.
- [ ] Login is rate-limited at the deployment/API gateway before production.
- [ ] Production traffic uses HTTPS and production database schema changes use migrations (DB_SYNCHRONIZE=false).

## Minimum manual verification

1. Register two accounts (A and B); verify both are USER.
2. Try registering A's email again; expect HTTP 409.
3. Login with a correct password; expect an access token. Wrong password must return HTTP 401.
4. Call GET /todos without a token; expect HTTP 401.
5. Create a todo as A. Login as B and try GET/PATCH/DELETE using A's todo ID; expect HTTP 404.
6. Confirm A can access A's todo.
7. Promote a test account to ADMIN using the controlled database bootstrap step below; confirm USER cannot call /admin/users (HTTP 403) and ADMIN can (HTTP 200).
8. Send an extra field such as role in registration or userId in todo creation; expect HTTP 400.

## Initial administrator bootstrap

Public registration deliberately cannot create an ADMIN. After registering a trusted account, promote it manually in a controlled database session:

```sql
UPDATE users SET "role" = 'ADMIN' WHERE email = 'trusted-admin@example.com';
```

Replace the email with the trusted account. Do not expose an unauthenticated endpoint for this operation.
