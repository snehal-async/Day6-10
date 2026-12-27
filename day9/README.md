# Day 9 — Roamly PostgreSQL Database Design & Data Modeling

PostgreSQL relational schema, ordered SQL migrations, seed data, relational queries, JOINs, transactions, Mermaid ER diagram, and safe parameterized Node.js `pg` examples for **Roamly – Travel Discovery Platform**.

## Quick Links

- **Complete Guide & pgAdmin 4 Walkthrough**: [`backend/database/README.md`](./backend/database/README.md)
- **ER Diagram (Mermaid)**: [`backend/database/ER-DIAGRAM.md`](./backend/database/ER-DIAGRAM.md)
- **Migrations**: [`backend/database/migrations/`](./backend/database/migrations)
- **Seed Data**: [`backend/database/seed.sql`](./backend/database/seed.sql)
- **Queries & JOINs**: [`backend/database/queries.sql`](./backend/database/queries.sql)
- **Transactions**: [`backend/database/transactions.sql`](./backend/database/transactions.sql)
- **Node.js `pg` Pool & Safe Queries**: [`backend/src/db/`](./backend/src/db)

## Folder Structure

```text
day9/
├── backend/
│   ├── database/
│   │   ├── migrations/
│   │   │   ├── 001_create_categories.sql
│   │   │   ├── 002_create_destinations.sql
│   │   │   ├── 003_create_attractions.sql
│   │   │   ├── 004_create_reviews.sql
│   │   │   └── 005_create_indexes.sql
│   │   ├── ER-DIAGRAM.md
│   │   ├── README.md
│   │   ├── queries.sql
│   │   ├── schema.sql
│   │   ├── seed.sql
│   │   └── transactions.sql
│   ├── src/
│   │   └── db/
│   │       ├── examples.js
│   │       └── pool.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
└── README.md
```
