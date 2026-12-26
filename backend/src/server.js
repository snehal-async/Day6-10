const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const loggerMiddleware = require('./middleware/loggerMiddleware');
const destinationRoutes = require('./routes/destinationRoutes');
const {
  notFoundMiddleware,
  errorMiddleware,
} = require('./middleware/errorMiddleware');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// 1. CORS middleware (configured for local frontend-backend development)
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no Origin header (curl, REST Client, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// 2. JSON body parser
app.use(express.json());

// 3. Request logger middleware
app.use(loggerMiddleware);

// 4. Health-check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'roamly-backend',
    timestamp: new Date().toISOString(),
  });
});

// 5. Feature routes
app.use('/api/destinations', destinationRoutes);

// 6. Unknown route (404) middleware
app.use(notFoundMiddleware);

// 7. Centralized error-handling middleware (must be registered last)
app.use(errorMiddleware);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Roamly API running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}

module.exports = app;
