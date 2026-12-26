import express from 'express';
import cors from 'cors';
import destinationRoutes from './routes/destination.routes.js';
import requestLogger from './middleware/requestLogger.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

const allowedOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000'];

// Core middleware
app.use(requestLogger);
app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server requests (curl, REST Client) with no Origin header
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],
  })
);
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Roamly API is running',
  });
});

// Destination REST API routes
app.use('/api/destinations', destinationRoutes);

// 404 handler for unknown routes
app.use(notFound);

// Centralized error handler
app.use(errorHandler);

export default app;
