# Roamly PostgreSQL Database Guide (Day 9)

This guide explains the **relational database design** for **Roamly – Travel Discovery Platform** (`roamly_db`) in beginner-friendly English, plus exact **step-by-step pgAdmin 4 instructions**.

---

## 1. What Are Relational Databases?

A **relational database** stores data inside organized tables made of **rows** and **columns**—similar to spreadsheets that can safely link to one another. Instead of repeating the same category name or description inside every destination row, we store categories once in a `categories` table and link to them by ID.

## 2. What Is PostgreSQL?

**PostgreSQL** is a powerful, open-source relational database system known for reliability, strict data integrity, rich SQL support, and production scalability.

## 3. Tables and Records

- **Table**: A structured collection of related data (e.g., `destinations`, `categories`, `attractions`, `reviews`).
- **Column**: One attribute of that data (e.g., `name`, `country`, `rating`).
- **Record (Row)**: One single entry in a table (e.g., Kyoto, Japan).

## 4. Primary Key vs Foreign Key

- **Primary Key (`PK`)**: A unique identifier for every row in a table (`id SERIAL PRIMARY KEY`). No two rows in the same table can share the same ID.
- **Foreign Key (`FK`)**: A column that points to the Primary Key of another table (for example, `destinations.category_id` references `categories(id)`). It guarantees you cannot link a destination to a category that does not exist.

## 5. Database Constraints

Constraints act as built-in guardrails inside PostgreSQL so invalid data can never sneak into your tables:

| Constraint | Example in Roamly | Why It Matters |
| --- | --- | --- |
| `PRIMARY KEY` | `id SERIAL PRIMARY KEY` | Uniquely identifies every row. |
| `FOREIGN KEY` | `REFERENCES categories(id)` | Ensures relationships always point to real rows. |
| `UNIQUE` | `category_name VARCHAR(100) NOT NULL UNIQUE` | Prevents duplicate categories like two `Beaches` rows. |
| `NOT NULL` | `name VARCHAR(150) NOT NULL` | Blocks incomplete records without essential info. |
| `CHECK` | `CHECK (rating BETWEEN 1 AND 5)` | Rejects invalid review ratings like `0` or `9`. |
| `DEFAULT` | `created_at TIMESTAMPTZ DEFAULT NOW()` | Automatically fills timestamps and `entry_fee` (`0.00`). |
| `ON DELETE CASCADE` | `attractions.destination_id` | Deleting a destination cleans up its attractions & reviews automatically. |
| `ON DELETE RESTRICT` | `destinations.category_id` | Prevents accidentally deleting a category that still has destinations. |

## 6. Indexes and Their Purpose

An **index** is like the index at the back of a textbook—PostgreSQL jumps straight to matching rows instead of scanning the entire table one row at a time.

We created four targeted indexes in `migrations/005_create_indexes.sql`:

- `idx_destinations_category_id` — speeds up filtering and `JOIN`s by category.
- `idx_destinations_country` — speeds up `WHERE country = 'Italy'`.
- `idx_attractions_destination_id` — speeds up loading attractions for one destination.
- `idx_reviews_destination_id` — speeds up review lookups and `AVG(rating)` calculations.

> We avoid creating unnecessary indexes on every column because each index adds slight overhead during `INSERT` and `UPDATE`.

## 7. `INNER JOIN` vs `LEFT JOIN`

- **`INNER JOIN`** returns **only rows that match in both tables**. If a destination has zero reviews yet, it disappears from the result.
- **`LEFT JOIN`** returns **all rows from the left table** (`destinations`), even if there is no matching row in the right table (`reviews`). Unmatched columns appear as `NULL`.

Example from `queries.sql`:

```sql
-- Returns ALL destinations, even those with 0 reviews
SELECT d.name AS destination_name, r.reviewer_name, r.rating
FROM destinations d
LEFT JOIN reviews r ON r.destination_id = d.id
ORDER BY d.name ASC;
```

## 8. Transactions and ACID Properties

A **transaction** groups multiple SQL commands into one **all-or-nothing** unit of work:

- `BEGIN` — starts the transaction.
- `COMMIT` — permanently saves every change if all steps succeed.
- `ROLLBACK` — undoes every change since `BEGIN` if anything fails.

**ACID** stands for:

- **A — Atomicity**: All steps succeed together, or none are saved.
- **C — Consistency**: Every constraint and relationship remains valid.
- **I — Isolation**: Separate transactions running at the same time do not corrupt each other.
- **D — Durability**: Once committed, data stays safely saved even after a restart.

See [`transactions.sql`](./transactions.sql) for working `BEGIN`/`COMMIT` and `ROLLBACK` examples.

## 9. Parameterized Queries & 10. SQL Injection Prevention

**Never** concatenate user input directly into SQL strings:

```js
// DANGEROUS (vulnerable to SQL injection)
pool.query(`SELECT * FROM destinations WHERE id = ${userInput}`);
```

Always use **parameterized queries** with placeholders (`$1`, `$2`, ...):

```js
// SAFE (PostgreSQL treats user input strictly as data)
const result = await pool.query('SELECT * FROM destinations WHERE id = $1', [id]);
```

See [`../src/db/pool.js`](../src/db/pool.js) and [`../src/db/examples.js`](../src/db/examples.js).

## 11. Database Migrations

Migrations are numbered SQL files that build your database step-by-step in dependency order:

1. `migrations/001_create_categories.sql`
2. `migrations/002_create_destinations.sql`
3. `migrations/003_create_attractions.sql`
4. `migrations/004_create_reviews.sql`
5. `migrations/005_create_indexes.sql`

Because tables reference one another via foreign keys, running them in exact numeric order prevents missing-table errors.

**Tracking applied migrations**: In production teams, a small `schema_migrations` table records each filename and timestamp once executed so migrations are never applied twice.

---

## 12. Step-by-Step Guide: Using pgAdmin 4 (Beginner Walkthrough)

Follow these exact steps inside **pgAdmin 4** on Windows:

### Step 1: Open pgAdmin 4 and Connect
1. Open the Windows Start Menu and launch **pgAdmin 4**.
2. In the left sidebar (**Object Explorer**), expand **Servers** → **PostgreSQL 18**.
3. Enter your PostgreSQL master password (the one you chose during installation) and click **OK**.

### Step 2: Create the Database `roamly_db`
1. Right-click **Databases** under PostgreSQL 18.
2. Click **Create** → **Database...**.
3. In **Database**, type: `roamly_db`
4. Leave **Owner** as `postgres`.
5. Click **Save**.

### Step 3: Open the Query Tool on `roamly_db`
1. Click `roamly_db` in the left sidebar.
2. Click the **Query Tool** icon in the top toolbar (or right-click `roamly_db` → **Query Tool**).

### Step 4: Run the 5 Migrations in Order
Inside Query Tool, click the **Open File** (folder icon), pick each file from `day9/backend/database/migrations/`, and click **Execute** (play icon / `F5`) **in this exact order**:

1. `001_create_categories.sql`
2. `002_create_destinations.sql`
3. `003_create_attractions.sql`
4. `004_create_reviews.sql`
5. `005_create_indexes.sql`

> **Verify**: Expand `roamly_db` → **Schemas** → **public** → **Tables** (right-click **Tables** → **Refresh**). You should see all 4 tables: `categories`, `destinations`, `attractions`, `reviews`.

### Step 5: Seed the Sample Data
1. In Query Tool, open `day9/backend/database/seed.sql`.
2. Press **F5** (Execute).
3. You should see `INSERT 0 18` (and the other inserts succeeded cleanly).

### Step 6: Run & Explore Sample Queries
1. Open `day9/backend/database/queries.sql` in Query Tool.
2. Highlight **one query at a time** (e.g., Query 1 List View, Query 2 Detail View, Query 3 Summary View, Query 4 Filtering, Query 5 Sorting, or the JOIN examples) and press **F5**.
3. To test **constraints**, uncomment one test line at the bottom of `queries.sql` (like rating `9` or invalid `category_id = 9999`), highlight it, and press **F5** — confirm PostgreSQL rejects it with a clear constraint error!

### Step 7: Test Transactions (`COMMIT` & `ROLLBACK`)
1. Open `day9/backend/database/transactions.sql`.
2. Highlight **Example 1** (`BEGIN;` through `COMMIT;`) and run **F5**, then run the `SELECT` right below it to confirm `Queenstown` and its attractions were saved together.
3. Highlight **Example 2** (`BEGIN;` through `ROLLBACK;`) and run **F5**, then run the final `SELECT` to confirm `0 rows` were saved for `Temporary Test City`.

### Step 8: View Tables Visually in pgAdmin 4
1. Expand `roamly_db` → **Schemas** → **public** → **Tables**.
2. Right-click any table (e.g., `destinations`) → **View/Edit Data** → **All Rows**.

---

## 13. Running via `psql` (Alternative CLI Method)

```bash
cd day9/backend/database
psql -U postgres -c "CREATE DATABASE roamly_db;"
psql -U postgres -d roamly_db -f schema.sql
psql -U postgres -d roamly_db -f seed.sql
psql -U postgres -d roamly_db -f queries.sql
```

## Running the Node.js Parameterized Query Examples

```bash
cd day9/backend
npm install
cp .env.example .env
# Edit .env and set your real DB_PASSWORD
npm run db:examples
```

> **Security Reminder**: Never commit `.env` or hardcode your database password in any JS or SQL file. `.env` is already listed in `.gitignore`.

---

## 14. Database Screenshots (pgAdmin 4)

Verified in **pgAdmin 4** on **PostgreSQL 18** (`roamly_db`):

### Categories (`6 rows`)
![Categories table in pgAdmin 4](./screenshots/01-categories-table.png)

### Destinations (`12 rows`)
![Destinations table in pgAdmin 4](./screenshots/02-destinations-table.png)

### Attractions (`24 rows`)
![Attractions table in pgAdmin 4](./screenshots/03-attractions-table.png)

### Reviews (`18 rows`)
![Reviews table in pgAdmin 4](./screenshots/04-reviews-table.png)
