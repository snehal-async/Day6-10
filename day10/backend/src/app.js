const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const { testConnection } = require('./config/db');
const destinationRoutes = require('./routes/destinationRoutes');
const notFoundMiddleware = require('./middleware/notFoundMiddleware');
const errorMiddleware = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
  : ['http://localhost:3000', 'http://127.0.0.1:3000'];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());

// Health check verifies real PostgreSQL connectivity
app.get('/api/health', async (req, res) => {
  try {
    const dbTime = await testConnection();
    res.status(200).json({
      success: true,
      status: 'ok',
      service: 'Roamly Day 10 Backend API',
      database: {
        connected: true,
        timestamp: dbTime,
      },
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      status: 'error',
      service: 'Roamly Day 10 Backend API',
      database: {
        connected: false,
        message: error.message,
      },
    });
  }
});

// Destination CRUD routes
app.use('/api/destinations', destinationRoutes);

// 404 & centralized error handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
