const AppError = require('../utils/AppError');

function notFoundMiddleware(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

function errorMiddleware(err, req, res, next) {
  let error = err;

  // Handle malformed JSON bodies sent by clients
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    error = new AppError('Invalid JSON payload in request body.', 400);
  }

  const statusCode = error.statusCode || 500;
  const isProduction = process.env.NODE_ENV === 'production';

  const responseBody = {
    success: false,
    status: error.status || (statusCode >= 500 ? 'error' : 'fail'),
    message:
      statusCode >= 500 && isProduction
        ? 'An unexpected server error occurred.'
        : error.message || 'Internal Server Error',
  };

  // Include stack traces only during local development
  if (!isProduction && error.stack) {
    responseBody.stack = error.stack;
  }

  if (statusCode >= 500) {
    console.error('[ERROR]', error);
  }

  res.status(statusCode).json(responseBody);
}

module.exports = {
  notFoundMiddleware,
  errorMiddleware,
};
