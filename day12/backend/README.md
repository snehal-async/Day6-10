# Roamly Backend — API Documentation, Validation, Pagination & Testing (Day 12)

Day 12 makes the **Roamly – Travel Discovery Platform** backend predictable, thoroughly documented with **OpenAPI 3.0 / Swagger UI**, validated, paginated, and covered by **Jest + Supertest** automated tests.

---

## 1. Project Overview & Learning Objectives

- **OpenAPI 3.0 + Swagger UI** at `GET /api-docs` with JWT Bearer **Authorize** support.
- **Standardized JSON Contracts** for success, pagination, and error responses.
- **Centralized Input Validation** (auth, IDs, query pagination, POST/PUT/PATCH bodies).
- **Parameterized SQL Pagination** (`LIMIT` / `OFFSET`) + filtering on `GET /api/destinations`.
- **JWT Authentication & Role-Based Authorization** (`user` vs `admin`).
- **Automated Integration Testing** with Jest & Supertest.

## 2. Technology Stack

- **Node.js**, **Express.js 5**, **PostgreSQL (`pg`)**
- **Swagger UI (`swagger-ui-express`, `yamljs`)**
- **JWT (`jsonwebtoken`)** & **Password Hashing (`bcryptjs`)**
- **Jest** & **Supertest**

## 3. Project Structure

```text
day12/backend/
├── database/
│   ├── 006_create_users.sql
│   └── README.md
├── requests/
│   └── api.http
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── docs/openapi.yaml
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/AppError.js
│   ├── validators/
│   ├── app.js
│   └── server.js
├── tests/
│   ├── auth.test.js
│   ├── destinations.test.js
│   ├── errorHandling.test.js
│   ├── pagination.test.js
│   └── validation.test.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 4. Installation & Environment Setup

```bash
cd day12/backend
npm install
cp .env.example .env
```

Edit `.env` with your local PostgreSQL password and a strong `JWT_SECRET`.  
Make sure `roamly_db` has Day 9 tables + `database/006_create_users.sql` applied.

## 5. Start the Server & Open Swagger UI

```bash
npm run dev
```

- **API Base URL**: `http://localhost:5000`
- **Swagger Documentation**: `http://localhost:5000/api-docs`

## 6. API Endpoint Reference

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | API + PostgreSQL connectivity check |
| `POST` | `/api/auth/register` | Public | Register user (`name`, `email`, `password`, optional `role`) |
| `POST` | `/api/auth/login` | Public | Login and receive JWT |
| `GET` | `/api/auth/me` | Bearer JWT | Get current user profile |
| `GET` | `/api/destinations` | Public | Paginated & filtered destination list |
| `GET` | `/api/destinations/:id` | Public | Single destination by ID |
| `POST` | `/api/destinations` | Bearer JWT | Create destination |
| `PUT` | `/api/destinations/:id` | Bearer JWT | Replace destination |
| `PATCH` | `/api/destinations/:id` | Bearer JWT | Partially update destination |
| `DELETE` | `/api/destinations/:id` | Admin JWT | Delete destination |

## 7. Pagination (`GET /api/destinations?page=1&limit=10`)

- Defaults: `page = 1`, `limit = 10` (maximum `limit = 100`).
- Supports `?country=` and `?category=` filters alongside pagination.

```json
{
  "success": true,
  "message": "Destinations fetched successfully.",
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 12,
    "totalPages": 2,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

## 8. Standardized Error Format

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "name", "message": "name is required and must be 1–150 characters." }
  ]
}
```

## 9. How Frontend Developers Consume This API

1. Call `POST /api/auth/login` to obtain `data.token`.
2. Attach `Authorization: Bearer <token>` on protected requests.
3. Read `pagination.hasNextPage` and `pagination.totalPages` on `GET /api/destinations` to render pagination controls.
4. Display `message` (and optional `errors[]`) when `success === false`.

## 10. Automated Testing (Jest + Supertest)

```bash
cd day12/backend
npm test
```

## 11. Alternative Manual Testing (REST Client / Postman / Thunder Client)

- **VS Code REST Client**: Open [`requests/api.http`](./requests/api.http) and click **Send Request**.
- **Postman / Thunder Client**: Import or target `http://localhost:5000/api/*` with `Content-Type: application/json` and Bearer token headers.
