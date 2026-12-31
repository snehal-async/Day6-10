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
    throw new AppError('Validation failed', 400, [
      { field: fieldName, message: `${fieldName} must be a positive integer.` },
    ]);
  }
  return num;
}

function validatePaginationQuery(query) {
  const errors = [];
  let page = 1;
  let limit = 10;

  if (query.page !== undefined) {
    const parsedPage = Number(query.page);
    if (!Number.isInteger(parsedPage) || parsedPage < 1) {
      errors.push({ field: 'page', message: 'page must be a positive integer (>= 1).' });
    } else {
      page = parsedPage;
    }
  }

  if (query.limit !== undefined) {
    const parsedLimit = Number(query.limit);
    if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 100) {
      errors.push({
        field: 'limit',
        message: 'limit must be an integer between 1 and 100.',
      });
    } else {
      limit = parsedLimit;
    }
  }

  if (errors.length > 0) {
    throw new AppError('Validation failed', 400, errors);
  }

  return {
    page,
    limit,
    country: typeof query.country === 'string' ? query.country.trim() : undefined,
    category: typeof query.category === 'string' ? query.category.trim() : undefined,
  };
}

function validateCreateOrReplaceDestination(body) {
  if (!isPlainObject(body)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  const errors = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const country = typeof body.country === 'string' ? body.country.trim() : '';
  const categoryId = Number(body.category_id);

  if (!name || name.length > 150) {
    errors.push({
      field: 'name',
      message: 'name is required and must be 1–150 characters.',
    });
  }
  if (!country || country.length > 100) {
    errors.push({
      field: 'country',
      message: 'country is required and must be 1–100 characters.',
    });
  }
  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    errors.push({
      field: 'category_id',
      message: 'category_id must be a positive integer.',
    });
  }

  let description = null;
  if (body.description !== undefined && body.description !== null) {
    if (typeof body.description !== 'string') {
      errors.push({ field: 'description', message: 'description must be a string.' });
    } else {
      description = body.description.trim();
    }
  }

  let bestTimeToVisit = null;
  if (body.best_time_to_visit !== undefined && body.best_time_to_visit !== null) {
    if (typeof body.best_time_to_visit !== 'string') {
      errors.push({
        field: 'best_time_to_visit',
        message: 'best_time_to_visit must be a string.',
      });
    } else if (body.best_time_to_visit.trim().length > 120) {
      errors.push({
        field: 'best_time_to_visit',
        message: 'best_time_to_visit must be at most 120 characters.',
      });
    } else {
      bestTimeToVisit = body.best_time_to_visit.trim();
    }
  }

  let population = null;
  if (body.population !== undefined && body.population !== null && body.population !== '') {
    const pop = Number(body.population);
    if (!Number.isInteger(pop) || pop < 0) {
      errors.push({
        field: 'population',
        message: 'population must be a non-negative integer.',
      });
    } else {
      population = pop;
    }
  }

  if (errors.length > 0) {
    throw new AppError('Validation failed', 400, errors);
  }

  return {
    name,
    country,
    description,
    category_id: categoryId,
    best_time_to_visit: bestTimeToVisit,
    population,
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

  const errors = [];
  const updates = {};

  for (const key of keys) {
    if (!ALLOWED_PATCH_FIELDS.includes(key)) {
      errors.push({ field: key, message: `Unknown field: ${key}` });
      continue;
    }

    if (key === 'name') {
      const val = typeof body.name === 'string' ? body.name.trim() : '';
      if (!val || val.length > 150) {
        errors.push({ field: 'name', message: 'name must be 1–150 characters.' });
      } else {
        updates.name = val;
      }
    } else if (key === 'country') {
      const val = typeof body.country === 'string' ? body.country.trim() : '';
      if (!val || val.length > 100) {
        errors.push({ field: 'country', message: 'country must be 1–100 characters.' });
      } else {
        updates.country = val;
      }
    } else if (key === 'category_id') {
      const val = Number(body.category_id);
      if (!Number.isInteger(val) || val <= 0) {
        errors.push({
          field: 'category_id',
          message: 'category_id must be a positive integer.',
        });
      } else {
        updates.category_id = val;
      }
    } else if (key === 'population') {
      if (body.population === null || body.population === '') {
        updates.population = null;
      } else {
        const val = Number(body.population);
        if (!Number.isInteger(val) || val < 0) {
          errors.push({
            field: 'population',
            message: 'population must be a non-negative integer.',
          });
        } else {
          updates.population = val;
        }
      }
    } else if (key === 'best_time_to_visit') {
      if (body.best_time_to_visit === null) {
        updates.best_time_to_visit = null;
      } else if (typeof body.best_time_to_visit !== 'string') {
        errors.push({
          field: 'best_time_to_visit',
          message: 'best_time_to_visit must be a string.',
        });
      } else if (body.best_time_to_visit.trim().length > 120) {
        errors.push({
          field: 'best_time_to_visit',
          message: 'best_time_to_visit must be at most 120 characters.',
        });
      } else {
        updates.best_time_to_visit = body.best_time_to_visit.trim();
      }
    } else if (key === 'description') {
      if (body.description === null) {
        updates.description = null;
      } else if (typeof body.description !== 'string') {
        errors.push({ field: 'description', message: 'description must be a string.' });
      } else {
        updates.description = body.description.trim();
      }
    }
  }

  if (errors.length > 0) {
    throw new AppError('Validation failed', 400, errors);
  }

  return updates;
}

module.exports = {
  parsePositiveInt,
  validatePaginationQuery,
  validateCreateOrReplaceDestination,
  validatePatchDestination,
};
