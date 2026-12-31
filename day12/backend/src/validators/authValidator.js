const AppError = require('../utils/AppError');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function validateRegister(body) {
  if (!isPlainObject(body)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  const errors = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const role = body.role === undefined ? 'user' : body.role;

  if (!name || name.length < 2 || name.length > 120) {
    errors.push({ field: 'name', message: 'Name must be between 2 and 120 characters.' });
  }
  if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
    errors.push({ field: 'email', message: 'Provide a valid email address.' });
  }
  if (!password || password.length < 6 || password.length > 100) {
    errors.push({
      field: 'password',
      message: 'Password must be between 6 and 100 characters.',
    });
  }
  if (role !== 'user' && role !== 'admin') {
    errors.push({ field: 'role', message: 'Role must be either "user" or "admin".' });
  }

  if (errors.length > 0) {
    throw new AppError('Validation failed', 400, errors);
  }

  return { name, email, password, role };
}

function validateLogin(body) {
  if (!isPlainObject(body)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  const errors = [];
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.push({ field: 'email', message: 'Provide a valid email address.' });
  }
  if (!password) {
    errors.push({ field: 'password', message: 'Password is required.' });
  }

  if (errors.length > 0) {
    throw new AppError('Validation failed', 400, errors);
  }

  return { email, password };
}

module.exports = {
  validateRegister,
  validateLogin,
};
