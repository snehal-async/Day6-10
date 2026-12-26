const AppError = require('../utils/AppError');

function notFoundMiddleware(req, res, next) {
  next(
    new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404)
  );
}

function errorMiddleware(err, req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let details = err.details || null;

  // Handle malformed JSON bodies from express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON payload in request body.';
    details = null;
  }

  const isProduction = process.env.NODE_ENV === 'production';

  // Hide unexpected internal error messages in production
  if (!err.isOperational && statusCode === 500 && isProduction) {
    message = 'Internal server error';
  }

  if (statusCode >= 500 && !isProduction) {
    console.error('Unhandled error:', err);
  }

  const response = {
    success: false,
    error: {
      statusCode,
      message,
      ...(details ? { details } : {}),
    },
  };

  // Never expose stack traces in production
  if (!isProduction && err.stack && statusCode >= 500) {
    response.error.stack = err.stack;
  }

  res.status(statusCode).json(response);
}

module.exports = {
  notFoundMiddleware,
  errorMiddleware,
};
