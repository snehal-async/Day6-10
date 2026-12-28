const AppError = require('../utils/AppError');

const ALLOWED_PATCH_FIELDS = [
  'name',
  'country',
  'description',
  'category_id',
  'best_time_to_visit',
  'population',
];

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function parsePositiveInt(value, fieldName) {
  const num = Number(value);
  if (!Number.isInteger(num) || num <= 0) {
    throw new AppError(`${fieldName} must be a positive integer.`, 400);
  }
  return num;
}

function parseOptionalNonNegativeInt(value, fieldName) {
  if (value === undefined || value === null || value === '') return null;
  const num = Number(value);
  if (!Number.isInteger(num) || num < 0) {
    throw new AppError(`${fieldName} must be a non-negative integer.`, 400);
  }
  return num;
}

function validateRequiredString(value, fieldName, maxLength) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new AppError(`${fieldName} is required and must be a non-empty string.`, 400);
  }
  const trimmed = value.trim();
  if (maxLength && trimmed.length > maxLength) {
    throw new AppError(`${fieldName} must be at most ${maxLength} characters.`, 400);
  }
  return trimmed;
}

function validateOptionalString(value, fieldName, maxLength) {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') {
    throw new AppError(`${fieldName} must be a string.`, 400);
  }
  const trimmed = value.trim();
  if (maxLength && trimmed.length > maxLength) {
    throw new AppError(`${fieldName} must be at most ${maxLength} characters.`, 400);
  }
  return trimmed;
}

function validateCreateOrReplaceDestination(body) {
  if (!isPlainObject(body)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  return {
    name: validateRequiredString(body.name, 'name', 150),
    country: validateRequiredString(body.country, 'country', 100),
    description: validateOptionalString(body.description, 'description'),
    category_id: parsePositiveInt(body.category_id, 'category_id'),
    best_time_to_visit: validateOptionalString(
      body.best_time_to_visit,
      'best_time_to_visit',
      120
    ),
    population: parseOptionalNonNegativeInt(body.population, 'population'),
  };
}

function validatePatchDestination(body) {
  if (!isPlainObject(body)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  const keys = Object.keys(body);
  if (keys.length === 0) {
    throw new AppError('Provide at least one field to update.', 400);
  }

  const updates = {};

  for (const key of keys) {
    if (!ALLOWED_PATCH_FIELDS.includes(key)) {
      throw new AppError(`Unknown field in request body: ${key}`, 400);
    }

    if (key === 'name') {
      updates.name = validateRequiredString(body.name, 'name', 150);
    } else if (key === 'country') {
      updates.country = validateRequiredString(body.country, 'country', 100);
    } else if (key === 'category_id') {
      updates.category_id = parsePositiveInt(body.category_id, 'category_id');
    } else if (key === 'population') {
      updates.population = parseOptionalNonNegativeInt(body.population, 'population');
    } else if (key === 'best_time_to_visit') {
      updates.best_time_to_visit = validateOptionalString(
        body.best_time_to_visit,
        'best_time_to_visit',
        120
      );
    } else if (key === 'description') {
      updates.description = validateOptionalString(body.description, 'description');
    }
  }

  return updates;
}

module.exports = {
  parsePositiveInt,
  validateCreateOrReplaceDestination,
  validatePatchDestination,
};
