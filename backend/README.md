# Roamly Backend — REST API (Day 8)

A clean, modular **Node.js + Express.js** REST API for the **Roamly – Travel Discovery Platform**.  
Built strictly with **in-memory JavaScript array storage** (no database yet) to focus on REST conventions, middleware, validation, centralized error handling, and separation of concerns.

---

## Project Setup & Installation

```bash
cd backend
npm install
```

Optional: copy `.env.example` to `.env` to customize the port or allowed frontend origin:

```bash
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:3000
```

---

## Starting the Server

```bash
# Development mode (auto-restarts on file changes using nodemon)
npm run dev

# Production / standard mode
npm start
```

By default the server runs on **http://localhost:5000**.  
Check that it is alive by visiting: **http://localhost:5000/api/health**

---

## Architecture: Routes, Controllers & Services

Each layer has one clear job so the codebase stays easy to read and extend (for example, swapping the in-memory array for a database later):

```text
backend/
├── src/
│   ├── data/
│   │   └── destinations.js         # Initial in-memory array of 10 destinations
│   ├── routes/
│   │   └── destinationRoutes.js    # Maps HTTP methods & URLs to controllers
│   ├── controllers/
│   │   └── destinationController.js# Reads req params/body, calls services, sends HTTP responses
│   ├── services/
│   │   └── destinationService.js   # Business logic, CRUD operations & input validation
│   ├── middleware/
│   │   ├── loggerMiddleware.js     # Logs method, URL, and timestamp
│   │   └── errorMiddleware.js      # 404 handler & centralized error handler
│   ├── utils/
│   │   └── AppError.js             # Reusable operational error class
│   └── server.js                   # Express app setup, middleware order, server start
├── requests/
│   └── destinations.http           # VS Code REST Client test collection
├── .env.example
├── package.json
└── README.md
```

- **Routes**: Define *which URL and HTTP method* exists and connect it to a controller.
- **Controllers**: Handle HTTP details (`req.params`, `req.body`, status codes, JSON responses). They do **not** manipulate data directly.
- **Services**: Hold the actual business logic (looking up records, validating input, preventing duplicate IDs, updating or deleting records).
- **Data**: Stores the destination array in memory.

---

## Middleware Explained

Middleware functions run in order on every incoming request:

1. **CORS (`cors`)** — Allows the local Next.js frontend (`http://localhost:3000`) to talk to this API (`http://localhost:5000`).
2. **JSON Parser (`express.json()`)** — Parses incoming JSON bodies into `req.body`.
3. **Logger Middleware (`loggerMiddleware.js`)** — Prints the ISO timestamp, HTTP method, and URL for every request.
4. **Routes** — Handles `/api/health` and `/api/destinations`.
5. **Not Found Middleware (`notFoundMiddleware`)** — Passes a `404 AppError` for any unknown route.
6. **Error Middleware (`errorMiddleware`)** — Registered **last** to catch all errors and return consistent JSON. Stack traces are hidden when `NODE_ENV=production`.

---

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Check if the API server is running | `200 OK` |
| `GET` | `/api/destinations` | Fetch all destinations | `200 OK` |
| `GET` | `/api/destinations/:id` | Fetch one destination by ID | `200 OK` |
| `POST` | `/api/destinations` | Create a new destination | `201 Created` |
| `PUT` | `/api/destinations/:id` | Completely replace an existing destination | `200 OK` |
| `PATCH` | `/api/destinations/:id` | Update selected fields only | `200 OK` |
| `DELETE` | `/api/destinations/:id` | Delete a destination | `204 No Content` |

---

## Request & Response Examples

### GET `/api/destinations`

**Response (`200 OK`)**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": "kyoto-japan",
      "name": "Kyoto",
      "country": "Japan",
      "category": "Historical Places",
      "description": "Wooden machiya lanes, quiet moss gardens, bamboo groves, and centuries-old temples along the Kamo River.",
      "bestTimeToVisit": "March – May & October – November",
      "image": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85"
    }
  ]
}
```

### POST `/api/destinations`

**Request Body**
```json
{
  "id": "copenhagen-denmark",
  "name": "Copenhagen",
  "country": "Denmark",
  "category": "Cities",
  "description": "Canal-side cycling, minimalist design, sunlit bakeries, and calm Nordic harbor baths.",
  "bestTimeToVisit": "May – September",
  "image": "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=1400&q=85"
}
```

**Response (`201 Created`)**
```json
{
  "success": true,
  "message": "Destination created successfully.",
  "data": {
    "id": "copenhagen-denmark",
    "name": "Copenhagen",
    "country": "Denmark",
    "category": "Cities",
    "description": "Canal-side cycling, minimalist design, sunlit bakeries, and calm Nordic harbor baths.",
    "bestTimeToVisit": "May – September",
    "image": "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=1400&q=85"
  }
}
```

### PUT vs PATCH

- **`PUT /api/destinations/:id`** replaces the entire resource. `name`, `country`, and `category` are required, and omitted optional fields are reset to defaults.
- **`PATCH /api/destinations/:id`** updates only the fields you send in the request body and leaves all other fields untouched.

### DELETE `/api/destinations/:id`

Returns **`204 No Content`** with an empty response body.

### Error Response Example (`400 Bad Request` / `404 Not Found`)

```json
{
  "success": false,
  "error": {
    "statusCode": 400,
    "message": "Validation failed.",
    "details": {
      "name": "name cannot be empty.",
      "country": "country cannot be empty.",
      "category": "category cannot be empty."
    }
  }
}
```

---

## HTTP Status Codes Used

| Code | Meaning | When Roamly Returns It |
| --- | --- | --- |
| `200` | OK | Successful GET, PUT, PATCH, or health check |
| `201` | Created | New destination created via POST |
| `204` | No Content | Destination deleted via DELETE (no body) |
| `400` | Bad Request | Missing/empty required fields, invalid JSON, duplicate ID |
| `404` | Not Found | Destination ID or API route does not exist |
| `500` | Internal Server Error | Unexpected server error handled by centralized middleware |

---

## Testing with `destinations.http`

Open [`backend/requests/destinations.http`](./requests/destinations.http) in VS Code with the **REST Client** extension installed, start the server (`npm run dev`), and click **Send Request** above any of the 10 pre-written requests.

---

## How In-Memory Data Works (and Why It Resets)

All destinations live in a regular JavaScript array inside `src/data/destinations.js` in the server's **RAM (memory)**.

- While the server is running, `POST`, `PUT`, `PATCH`, and `DELETE` modify that array in memory, so changes appear immediately in subsequent `GET` requests.
- **When the server restarts** (or `nodemon` reloads the process), Node.js clears its memory and re-loads the original 10 seed destinations from `src/data/destinations.js`.
- Because nothing is written to disk or a database, any temporary changes disappear on restart. This is intentional for Day 8 before introducing a persistent database in a later lesson.
