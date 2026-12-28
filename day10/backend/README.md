# Roamly Backend — Express + PostgreSQL (Day 10)

Day 10 connects the **Roamly Express.js REST API** to the **PostgreSQL (`roamly_db`)** database created in Day 9 using the `pg` (`node-postgres`) library—no ORM, no MongoDB, and full parameterized SQL queries.

---

## 1. What Day 10 Is About

In Day 8, destinations lived in a temporary JavaScript array in RAM. In Day 10, every `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` request reads and writes directly to **PostgreSQL**, so data persists across server restarts and respects relational constraints.

## 2. How Express Connects to PostgreSQL

Express uses the `pg` package (`src/config/db.js`) to send SQL queries over TCP to PostgreSQL on `localhost:5432` (`roamly_db`).

## 3. What a Connection Pool Is

A **connection pool** (`new Pool(...)`) keeps a small set of reusable database connections open. Instead of opening and closing a brand-new connection for every HTTP request, Express borrows an idle connection from the pool and returns it automatically—making the API much faster.

## 4. How Environment Variables Work

Sensitive values like `DB_PASSWORD` are stored in `.env` (which is ignored by Git in `.gitignore`) and loaded via `dotenv`. `.env.example` documents the required keys without exposing real passwords.

## 5. How Parameterized Queries Work

Every query with user input uses `$1`, `$2`, ... placeholders:

```js
const result = await pool.query(
  'SELECT * FROM destinations WHERE id = $1',
  [id]
);
```

PostgreSQL treats `$1` strictly as data—preventing **SQL injection** attacks.

## 6. How CRUD Endpoints Work

| Method | Endpoint | Description | Status |
| --- | --- | --- | --- |
| `GET` | `/api/health` | API + real PostgreSQL `SELECT NOW()` check | `200` / `503` |
| `GET` | `/api/destinations` | Fetch all destinations (optional `?country=&category=`) | `200` |
| `GET` | `/api/destinations/:id` | Fetch one destination by ID | `200` / `404` |
| `POST` | `/api/destinations` | Create a new destination | `201` / `400` / `409` |
| `PUT` | `/api/destinations/:id` | Replace a destination | `200` / `400` / `404` / `409` |
| `PATCH` | `/api/destinations/:id` | Update selected fields only | `200` / `400` / `404` / `409` |
| `DELETE` | `/api/destinations/:id` | Delete a destination | `204` / `404` |

### Example `POST /api/destinations`

Request:
```json
{
  "name": "Hallstatt",
  "country": "Austria",
  "description": "Lakeside alpine village framed by the Dachstein mountains.",
  "category_id": 2,
  "best_time_to_visit": "May - September",
  "population": 780
}
```

Response (`201 Created`):
```json
{
  "success": true,
  "message": "Destination created successfully.",
  "data": {
    "id": 13,
    "name": "Hallstatt",
    "country": "Austria",
    "description": "Lakeside alpine village framed by the Dachstein mountains.",
    "category_id": 2,
    "category_name": "Mountains",
    "best_time_to_visit": "May - September",
    "population": "780",
    "created_at": "2026-12-28T12:05:00.000Z",
    "updated_at": "2026-12-28T12:05:00.000Z"
  }
}
```

## 7. Install Dependencies

```bash
cd day10/backend
npm install
```

## 8. Configure `.env`

```bash
cp .env.example .env
```

Edit `.env` and set your real `DB_PASSWORD` for PostgreSQL.

## 9. Start the Server

```bash
# Development mode (auto-reloads with nodemon)
npm run dev

# Standard mode
npm start
```

## 10. Test Endpoints (Postman / Thunder Client / REST Client)

- **VS Code REST Client**: Open [`requests/destinations.http`](./requests/destinations.http) and click **Send Request**.
- **Postman / Thunder Client**: Send requests to `http://localhost:5000/api/destinations` with `Content-Type: application/json`.

## 11. Run Jest & Supertest Automated Tests

```bash
cd day10/backend
npm test
```

## 12. Common PostgreSQL Connection Errors & Solutions

| Error | Cause | Fix |
| --- | --- | --- |
| `password authentication failed for user "postgres"` | Wrong `DB_PASSWORD` in `.env` | Update `DB_PASSWORD` in `.env` to match your PostgreSQL password |
| `database "roamly_db" does not exist` | Day 9 database not created yet | Create `roamly_db` in pgAdmin 4 and run Day 9 migrations + `seed.sql` |
| `ECONNREFUSED 127.0.0.1:5432` | PostgreSQL service is stopped | Start the PostgreSQL 18 Windows service |
| `relation "destinations" does not exist` | Migrations not executed | Run `day9/backend/database/migrations/001`–`005` in pgAdmin 4 |
