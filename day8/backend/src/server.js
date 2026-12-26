const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const loggerMiddleware = require('./middleware/loggerMiddleware');
const destinationRoutes = require('./routes/destinationRoutes');
const { notFoundMiddleware, errorMiddleware } = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
  : ['http://localhost:3000', 'http://127.0.0.1:3000'];

// Core middleware
app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());
app.use(loggerMiddleware);

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'Roamly Backend API',
    timestamp: new Date().toISOString(),
  });
});

// Feature routes
app.use('/api/destinations', destinationRoutes);

// 404 handler for unknown routes
app.use(notFoundMiddleware);

// Centralized error handler (must be registered last)
app.use(errorMiddleware);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Roamly API server running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}

module.exports = app;
