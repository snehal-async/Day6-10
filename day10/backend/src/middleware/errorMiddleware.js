const AppError = require('../utils/AppError');

function mapPostgresError(err) {
  // Unique constraint violation (e.g., duplicate destination name + country)
  if (err.code === '23505') {
    return new AppError('A destination with this name and country already exists.', 409);
  }

  // Foreign key violation (e.g., category_id does not exist in categories)
  if (err.code === '23503') {
    return new AppError('Referenced category_id does not exist.', 400);
  }

  // NOT NULL violation
  if (err.code === '23502') {
    return new AppError(`Missing required database field: ${err.column || 'unknown'}.`, 400);
  }

  // CHECK constraint violation (e.g., negative population)
  if (err.code === '23514') {
    return new AppError('Input violates a database check constraint.', 400);
  }

  // Invalid text representation (e.g., non-integer ID)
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

  const pgMapped = mapPostgresError(error);
  if (pgMapped) {
    error = pgMapped;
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

  if (!isProduction && error.stack) {
    responseBody.stack = error.stack;
  }

  if (statusCode >= 500) {
    console.error('[ERROR]', error);
  }

  res.status(statusCode).json(responseBody);
}

module.exports = errorMiddleware;
