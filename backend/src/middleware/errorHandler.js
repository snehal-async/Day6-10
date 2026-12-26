export default function errorHandler(err, req, res, next) {
  // Handle malformed JSON payloads sent by clients
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Malformed JSON in request body.',
    });
  }

  const statusCode = Number.isInteger(err.statusCode) ? err.statusCode : 500;
  const isServerError = statusCode >= 500;

  if (isServerError) {
    console.error('[Server Error]', err);
  }

  const response = {
    success: false,
    message: isServerError
      ? 'Internal server error'
      : err.message || 'Request failed',
  };

  if (err.details && !isServerError) {
    response.errors = err.details;
  }

  return res.status(statusCode).json(response);
}
