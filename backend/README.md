# Roamly REST API (`backend/`)

A clean, modular **Node.js and Express** REST API for managing **Roamly** travel destinations using **in-memory data** (no database required). Built specifically to demonstrate REST fundamentals, layered architecture, middleware, input validation, and centralized error handling.

---

## Technology Stack

- **Node.js** (v24+, ES Modules via `"type": "module"`)
- **Express.js** (v5)
- **CORS** (configured for `http://localhost:3000`)
- **Nodemon** (auto-restarts during development)
- **Native JavaScript** validation and error handling

---

## Project Structure

```text
backend/
├── src/
│   ├── data/
│   │   └── destination.store.js      # Initial 10 destinations + in-memory store helpers
│   ├── routes/
│   │   └── destination.routes.js     # HTTP method & URL definitions
│   ├── controllers/
│   │   └── destination.controller.js # Handles req/res and status codes
│   ├── services/
│   │   └── destination.service.js    # Business logic, validation & CRUD operations
│   ├── middleware/
│   │   ├── requestLogger.js          # Logs timestamp, HTTP method & URL
│   │   ├── notFound.js               # Handles unknown routes (404)
│   │   └── errorHandler.js           # Centralized JSON error responses
│   ├── utils/
│   │   └── ApiError.js               # Custom operational error class
│   ├── app.js                        # Express app & middleware wiring
│   └── server.js                     # Starts HTTP server on PORT 5000
├── requests/
│   └── destinations.http             # VS Code REST Client test requests
├── package.json
├── .gitignore
└── README.md
```

---

## Getting Started

```bash
cd backend

# Install dependencies
npm install

# Start in development mode (with Nodemon auto-reload)
npm run dev

# Or start normally
npm start
```

The server runs at **`http://localhost:5000`**.

---

## Why In-Memory Data?

This project intentionally stores destinations in a JavaScript array (`src/data/destination.store.js`) so you can focus purely on learning **Express routing, CRUD operations, validation, middleware, and HTTP status codes** without database setup overhead.

> **Important:** Because data lives in RAM, any destinations you create, update, or delete stay available while the server is running and **reset back to the initial 10 destinations whenever the server restarts**.

---

## Router, Controller & Service Separation

Each layer has one clear job:

1. **Routes (`destination.routes.js`)** — Map HTTP methods and URLs (`GET /`, `POST /`, `PUT /:id`, `DELETE /:id`) to controller functions.
2. **Controllers (`destination.controller.js`)** — Read `req.params`, `req.query`, and `req.body`, call the service layer, and return consistent JSON with the right HTTP status code.
3. **Services (`destination.service.js`)** — Contain business logic, input validation, and CRUD operations. Services never touch Express `req` or `res` objects directly.
4. **Data Store (`destination.store.js`)** — Holds the in-memory array and helper functions (`getStore`, `generateId`, `addToStore`, `updateInStore`, `removeFromStore`).

---

## Middleware Explained

- **Request Logger (`requestLogger.js`)** — Logs `[ISO timestamp] METHOD /url` for every incoming request.
- **CORS (`cors`)** — Restricts browser access to the local Next.js frontend (`http://localhost:3000` and `http://127.0.0.1:3000`), while still allowing server/CLI tools without an `Origin` header.
- **JSON Parser (`express.json()`)** — Parses incoming JSON bodies into `req.body`.
- **Not Found (`notFound.js`)** — Catches any unmatched route and forwards a `404` `ApiError`.
- **Error Handler (`errorHandler.js`)** — Catches all errors in one place, handles malformed JSON cleanly (`400`), returns consistent JSON, and never leaks internal stack traces.

---

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Success Code |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Check if the API server is running | `200` |
| `GET` | `/api/destinations` | Fetch all destinations (supports `?region=` and `?search=`) | `200` |
| `GET` | `/api/destinations/:id` | Fetch a single destination by ID | `200` / `404` |
| `POST` | `/api/destinations` | Create a new destination | `201` / `400` |
| `PUT` | `/api/destinations/:id` | Update an existing destination | `200` / `400` / `404` |
| `DELETE` | `/api/destinations/:id` | Delete a destination by ID | `200` / `404` |

### HTTP Status Codes Used

- `200` — Request succeeded
- `201` — New destination created
- `400` — Invalid or missing request data / malformed JSON
- `404` — Destination or route not found
- `500` — Unexpected internal server error

### Sample JSON Responses

**Success (`GET /api/destinations/1`):**
```json
{
  "success": true,
  "message": "Destination fetched successfully",
  "data": {
    "id": "1",
    "name": "Bali",
    "country": "Indonesia",
    "region": "Asia",
    "capital": "Denpasar",
    "description": "A tropical island celebrated for terraced rice fields, volcanic beaches, surf towns, and deeply rooted temple culture.",
    "bestTimeToVisit": "April to October",
    "popularity": 95
  }
}
```

**Validation Error (`POST /api/destinations` with missing fields):**
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    "\"country\" is required.",
    "\"popularity\" must be a number between 0 and 100."
  ]
}
```

---

## Testing the API

### Option 1: VS Code REST Client
Open [`requests/destinations.http`](./requests/destinations.http) and click **Send Request** above any request block.

### Option 2: `curl` Commands

```bash
# Health check
curl http://localhost:5000/api/health

# Get all destinations
curl http://localhost:5000/api/destinations

# Get one destination
curl http://localhost:5000/api/destinations/1

# Create a destination
curl -X POST http://localhost:5000/api/destinations \
  -H "Content-Type: application/json" \
  -d '{"name":"Amalfi Coast","country":"Italy","region":"Europe","capital":"Rome","description":"Cliffside coastal villages and turquoise waters.","bestTimeToVisit":"May to October","popularity":90}'

# Update a destination
curl -X PUT http://localhost:5000/api/destinations/1 \
  -H "Content-Type: application/json" \
  -d '{"popularity":97}'

# Delete a destination
curl -X DELETE http://localhost:5000/api/destinations/10

# Test invalid ID (404)
curl http://localhost:5000/api/destinations/999

# Test unknown endpoint (404)
curl http://localhost:5000/api/does-not-exist
```
