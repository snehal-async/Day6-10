const destinations = require('../data/destinations');
const AppError = require('../utils/AppError');

const REQUIRED_FIELDS = ['name', 'country', 'category'];
const ALLOWED_FIELDS = [
  'id',
  'name',
  'country',
  'category',
  'description',
  'bestTimeToVisit',
  'image',
];

function slugify(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateStringField(field, value, required) {
  if (value === undefined || value === null) {
    if (required) {
      return `${field} is required.`;
    }
    return null;
  }

  if (typeof value !== 'string') {
    return `${field} must be a string.`;
  }

  if (value.trim() === '') {
    return `${field} cannot be empty.`;
  }

  return null;
}

function validateFullPayload(payload) {
  if (!isPlainObject(payload)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  const errors = {};

  for (const field of REQUIRED_FIELDS) {
    const error = validateStringField(field, payload[field], true);
    if (error) errors[field] = error;
  }

  for (const field of ['id', 'description', 'bestTimeToVisit', 'image']) {
    if (payload[field] !== undefined) {
      const error = validateStringField(field, payload[field], false);
      if (error) errors[field] = error;
    }
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError('Validation failed.', 400, errors);
  }
}

function validatePartialPayload(payload) {
  if (!isPlainObject(payload)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  const providedKeys = Object.keys(payload).filter((key) =>
    ALLOWED_FIELDS.includes(key)
  );

  if (providedKeys.length === 0) {
    throw new AppError(
      'Request body must include at least one valid field to update.',
      400
    );
  }

  const errors = {};

  for (const field of providedKeys) {
    if (field === 'id') {
      const error = validateStringField('id', payload.id, true);
      if (error) errors.id = error;
      continue;
    }
    const isRequired = REQUIRED_FIELDS.includes(field);
    const error = validateStringField(field, payload[field], isRequired);
    if (error) errors[field] = error;
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError('Validation failed.', 400, errors);
  }
}

function getAllDestinations() {
  return destinations.map((item) => ({ ...item }));
}

function getDestinationById(id) {
  const destination = destinations.find((item) => item.id === id);
  if (!destination) {
    throw new AppError(`Destination with id "${id}" not found.`, 404);
  }
  return { ...destination };
}

function createDestination(payload) {
  validateFullPayload(payload);

  const generatedId = payload.id
    ? slugify(payload.id)
    : slugify(`${payload.name}-${payload.country}`);

  if (!generatedId) {
    throw new AppError('Could not generate a valid destination id.', 400);
  }

  const exists = destinations.some((item) => item.id === generatedId);
  if (exists) {
    throw new AppError(
      `A destination with id "${generatedId}" already exists.`,
      400
    );
  }

  const newDestination = {
    id: generatedId,
    name: payload.name.trim(),
    country: payload.country.trim(),
    category: payload.category.trim(),
    description: payload.description ? payload.description.trim() : '',
    bestTimeToVisit: payload.bestTimeToVisit
      ? payload.bestTimeToVisit.trim()
      : 'Year-round',
    image: payload.image
      ? payload.image.trim()
      : 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=85',
  };

  destinations.push(newDestination);
  return { ...newDestination };
}

function replaceDestination(id, payload) {
  const index = destinations.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new AppError(`Destination with id "${id}" not found.`, 404);
  }

  // Validate before mutating any existing record
  validateFullPayload(payload);

  const nextId = payload.id ? slugify(payload.id) : id;
  if (!nextId) {
    throw new AppError('Provided id is invalid.', 400);
  }

  if (nextId !== id && destinations.some((item) => item.id === nextId)) {
    throw new AppError(
      `A destination with id "${nextId}" already exists.`,
      400
    );
  }

  const replaced = {
    id: nextId,
    name: payload.name.trim(),
    country: payload.country.trim(),
    category: payload.category.trim(),
    description: payload.description ? payload.description.trim() : '',
    bestTimeToVisit: payload.bestTimeToVisit
      ? payload.bestTimeToVisit.trim()
      : 'Year-round',
    image: payload.image
      ? payload.image.trim()
      : 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=85',
  };

  destinations[index] = replaced;
  return { ...replaced };
}

function updateDestination(id, payload) {
  const index = destinations.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new AppError(`Destination with id "${id}" not found.`, 404);
  }

  // Validate before mutating any existing record
  validatePartialPayload(payload);

  const current = destinations[index];
  const nextId = payload.id !== undefined ? slugify(payload.id) : current.id;

  if (!nextId) {
    throw new AppError('Provided id is invalid.', 400);
  }

  if (nextId !== id && destinations.some((item) => item.id === nextId)) {
    throw new AppError(
      `A destination with id "${nextId}" already exists.`,
      400
    );
  }

  const updated = {
    ...current,
    id: nextId,
    ...(payload.name !== undefined ? { name: payload.name.trim() } : {}),
    ...(payload.country !== undefined
      ? { country: payload.country.trim() }
      : {}),
    ...(payload.category !== undefined
      ? { category: payload.category.trim() }
      : {}),
    ...(payload.description !== undefined
      ? { description: payload.description.trim() }
      : {}),
    ...(payload.bestTimeToVisit !== undefined
      ? { bestTimeToVisit: payload.bestTimeToVisit.trim() }
      : {}),
    ...(payload.image !== undefined ? { image: payload.image.trim() } : {}),
  };

  destinations[index] = updated;
  return { ...updated };
}

function deleteDestination(id) {
  const index = destinations.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new AppError(`Destination with id "${id}" not found.`, 404);
  }
  destinations.splice(index, 1);
}

module.exports = {
  getAllDestinations,
  getDestinationById,
  createDestination,
  replaceDestination,
  updateDestination,
  deleteDestination,
};
