const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const { testConnection } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const destinationRoutes = require('./routes/destinationRoutes');
const notFoundMiddleware = require('./middleware/notFoundMiddleware');
const errorMiddleware = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();
const openApiDocument = YAML.load(path.join(__dirname, 'docs', 'openapi.yaml'));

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

// Swagger UI documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));

// Health check
app.get('/api/health', async (req, res) => {
  try {
    const dbTime = await testConnection();
    res.status(200).json({
      success: true,
      message: 'API and PostgreSQL are healthy.',
      data: {
        status: 'ok',
        service: 'Roamly Day 12 Backend API',
        database: {
          connected: true,
          timestamp: dbTime,
        },
      },
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'Database connection unavailable.',
      errors: [{ field: 'database', message: error.message }],
    });
  }
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/destinations', destinationRoutes);

// 404 & centralized error handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
