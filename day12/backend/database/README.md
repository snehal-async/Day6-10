# Day 12 Database Notes

Day 12 **reuses** the PostgreSQL schema (`categories`, `destinations`, `attractions`, `reviews`) created in **Day 9** inside `roamly_db`, and adds only one incremental migration for authentication:

- [`006_create_users.sql`](./006_create_users.sql) — creates the `users` table (`id`, `name`, `email`, `password_hash`, `role` with `CHECK (role IN ('user', 'admin'))`, `created_at`).

Run `006_create_users.sql` in pgAdmin 4 or `psql` against `roamly_db` before testing `/api/auth/*` endpoints.
