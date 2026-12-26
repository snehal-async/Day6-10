# Roamly Backend — REST API (Day 8)

A clean, beginner-friendly **Node.js and Express.js REST API** for the **Roamly – Travel Discovery Platform**, built with **in-memory JavaScript data storage** (no database yet).

---

## Project Setup & Installation

### Prerequisites
- **Node.js** v18 or higher
- **npm** (comes with Node.js)

### Install Dependencies

```bash
cd day8/backend
npm install
```

### Environment Variables

Copy `.env.example` to `.env` if you want to customize the port or CORS origin:

```bash
cp .env.example .env
```

Default settings (when no `.env` file is present):

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Port the Express server listens on |
| `NODE_ENV` | `development` | Hides stack traces when set to `production` |
| `CORS_ORIGIN` | `http://localhost:3000` | Allowed frontend origin(s), comma-separated |

### Start the Server

```bash
# Development mode (auto-restarts on file changes with nodemon)
npm run dev

# Standard mode
npm start
```

The API will run at: `http://localhost:5000`

---

## Architecture: Routes, Controllers & Services

This project follows **separation of concerns**, so every file has one clear job:

```text
day8/backend/
├── src/
│   ├── data/
│   │   └── destinations.js           # Initial in-memory array (10 destinations)
│   ├── routes/
│   │   └── destinationRoutes.js      # Maps URL paths + HTTP methods to controllers
│   ├── controllers/
│   │   └── destinationController.js  # Handles req/res and calls service functions
│   ├── services/
│   │   └── destinationService.js     # Business logic, CRUD operations, and validation
│   ├── middleware/
│   │   ├── loggerMiddleware.js       # Logs method, URL, and timestamp
│   │   └── errorMiddleware.js        # 404 handler + centralized error handler
│   ├── utils/
│   │   └── AppError.js               # Reusable operational error class
│   └── server.js                     # Express app setup and middleware order
├── requests/
│   └── destinations.http             # VS Code REST Client test requests
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

- **Routes**: Only define endpoints (`/`, `/:id`) and connect them to controller functions.
- **Controllers**: Read `req.params` and `req.body`, call a service function, and send the JSON response with the correct HTTP status code. Errors are passed to `next(error)`.
- **Services**: Contain the real business logic—finding, validating, adding, replacing, updating, and deleting destinations. They never mutate data if validation fails.

---

## Middleware Overview

Middleware runs in a specific order inside `src/server.js`:

1. **`cors()`** — Allows your local Next.js frontend (`http://localhost:3000`) to call this API.
2. **`express.json()`** — Parses incoming JSON request bodies into `req.body`.
3. **`loggerMiddleware`** — Logs every incoming request with ISO timestamp, HTTP method, and URL.
4. **Routes** — `/api/health` and `/api/destinations`.
5. **`notFoundMiddleware`** — Catches any unknown route and creates a `404` `AppError`.
6. **`errorMiddleware`** — Registered **last**. Formats all `AppError`s, malformed JSON errors (`400`), and unexpected errors (`500`) into one consistent JSON shape. Stack traces are hidden when `NODE_ENV=production`.

---

## API Endpoints

| Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Check if the API server is running | `200 OK` |
| `GET` | `/api/destinations` | Fetch all destinations | `200 OK` |
| `GET` | `/api/destinations/:id` | Fetch one destination by ID | `200 OK` |
| `POST` | `/api/destinations` | Create a new destination | `201 Created` |
| `PUT` | `/api/destinations/:id` | Replace an entire destination | `200 OK` |
| `PATCH` | `/api/destinations/:id` | Update selected fields only | `200 OK` |
| `DELETE` | `/api/destinations/:id` | Delete a destination | `204 No Content` |

---

## Example Requests & Responses

### `GET /api/health`

```json
{
  "success": true,
  "status": "ok",
  "service": "Roamly Backend API",
  "timestamp": "2026-12-27T02:45:00.000Z"
}
```

### `GET /api/destinations`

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
      "description": "Japan’s cultural heart blends wooden machiya lanes...",
      "bestTimeToVisit": "March – May & October – November",
      "image": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85"
    }
  ]
}
```

### `POST /api/destinations`

Request body (`name`, `country`, and `category` are required):

```json
{
  "id": "queenstown-new-zealand",
  "name": "Queenstown",
  "country": "New Zealand",
  "category": "Adventure",
  "description": "Alpine resort town framed by Lake Wakatipu and the Remarkables.",
  "bestTimeToVisit": "December – February & June – August",
  "image": "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=85"
}
```

Response (`201 Created`):

```json
{
  "success": true,
  "message": "Destination created successfully.",
  "data": {
    "id": "queenstown-new-zealand",
    "name": "Queenstown",
    "country": "New Zealand",
    "category": "Adventure",
    "description": "Alpine resort town framed by Lake Wakatipu and the Remarkables.",
    "bestTimeToVisit": "December – February & June – August",
    "image": "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=85"
  }
}
```

### Error Response Example (`400` / `404` / `500`)

```json
{
  "success": false,
  "status": "fail",
  "message": "Destination with id \"does-not-exist\" was not found."
}
```

---

## HTTP Status Codes Used

- **`200 OK`** — Request succeeded (`GET`, `PUT`, `PATCH`).
- **`201 Created`** — New destination was created (`POST`).
- **`204 No Content`** — Destination deleted successfully; response has no body (`DELETE`).
- **`400 Bad Request`** — Missing/empty required fields, unknown fields, duplicate ID, or malformed JSON.
- **`404 Not Found`** — Destination ID does not exist or API route is unknown.
- **`500 Internal Server Error`** — Unexpected server error handled by `errorMiddleware`.

---

## How In-Memory Data Works

Destinations are stored inside a plain JavaScript array in `src/data/destinations.js`.

- When the server starts, Node.js loads the initial 10 destinations into RAM (computer memory).
- When you `POST`, `PUT`, `PATCH`, or `DELETE`, the server modifies that array in RAM—so changes show up immediately in subsequent requests.
- **Why data resets on restart**: RAM is temporary. Whenever you stop the server or Nodemon restarts it after a file change, Node.js reloads `src/data/destinations.js` from disk and restores the original 10 destinations.

---

## Testing with VS Code REST Client

Open [`requests/destinations.http`](./requests/destinations.http) in VS Code with the **REST Client** extension installed and click **Send Request** above any of the 10 pre-built requests (health check, full CRUD, invalid ID, invalid body, and unknown route).
