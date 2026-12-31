const AppError = require('../utils/AppError');

function mapPostgresError(err) {
  if (err.code === '23505') {
    return new AppError('A record with these unique details already exists.', 409);
  }
  if (err.code === '23503') {
    return new AppError('Referenced record does not exist.', 400);
  }
  if (err.code === '23502') {
    return new AppError(`Missing required database field: ${err.column || 'unknown'}.`, 400);
  }
  if (err.code === '23514') {
    return new AppError('Input violates a database check constraint.', 400);
  }
  if (err.code === '22P02') {
    return new AppError('Invalid input format for numeric field.', 400);
  }
  return null;
}

function errorMiddleware(err, req, res, next) {
  let error = err;

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    error = new AppError('Invalid JSON payload in request body.', 400);
  }

  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    error = new AppError('Invalid or expired authentication token.', 401);
  }

  const pgMapped = mapPostgresError(error);
  if (pgMapped) {
    error = pgMapped;
  }

  const statusCode = error.statusCode || 500;
  const isProduction = process.env.NODE_ENV === 'production';

  const responseBody = {
    success: false,
    message:
      statusCode >= 500 && isProduction
        ? 'An unexpected server error occurred.'
        : error.message || 'Internal Server Error',
  };

  if (Array.isArray(error.errors) && error.errors.length > 0) {
    responseBody.errors = error.errors;
  }

  if (!isProduction && error.stack) {
    responseBody.stack = error.stack;
  }

  if (statusCode >= 500) {
    console.error('[ERROR]', error);
  }

  res.status(statusCode).json(responseBody);
}

module.exports = errorMiddleware;
