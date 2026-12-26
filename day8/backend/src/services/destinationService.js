const destinations = require('../data/destinations');
const AppError = require('../utils/AppError');

const ALLOWED_FIELDS = [
  'id',
  'name',
  'country',
  'category',
  'description',
  'bestTimeToVisit',
  'image',
];

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function slugify(value) {
  return value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function ensureNonEmptyString(value, fieldName) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new AppError(`${fieldName} is required and must be a non-empty string.`, 400);
  }
  return value.trim();
}

function ensureOptionalString(value, fieldName) {
  if (value === undefined) return undefined;
  if (typeof value !== 'string') {
    throw new AppError(`${fieldName} must be a string.`, 400);
  }
  return value.trim();
}

function validateFullPayload(payload, { existingId } = {}) {
  if (!isPlainObject(payload)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  const name = ensureNonEmptyString(payload.name, 'name');
  const country = ensureNonEmptyString(payload.country, 'country');
  const category = ensureNonEmptyString(payload.category, 'category');

  const idSource =
    payload.id !== undefined
      ? ensureNonEmptyString(payload.id, 'id')
      : existingId || `${name}-${country}`;
  const id = slugify(idSource);

  if (!id) {
    throw new AppError('A valid destination id could not be generated.', 400);
  }

  const description = ensureOptionalString(payload.description, 'description') ?? '';
  const bestTimeToVisit =
    ensureOptionalString(payload.bestTimeToVisit, 'bestTimeToVisit') ?? '';
  const image = ensureOptionalString(payload.image, 'image') ?? '';

  return {
    id,
    name,
    country,
    category,
    description,
    bestTimeToVisit,
    image,
  };
}

function validatePartialPayload(payload) {
  if (!isPlainObject(payload)) {
    throw new AppError('Request body must be a valid JSON object.', 400);
  }

  const keys = Object.keys(payload);
  if (keys.length === 0) {
    throw new AppError('Provide at least one field to update.', 400);
  }

  const updates = {};

  for (const key of keys) {
    if (!ALLOWED_FIELDS.includes(key)) {
      throw new AppError(`Unknown field in request body: ${key}`, 400);
    }

    if (key === 'name' || key === 'country' || key === 'category') {
      updates[key] = ensureNonEmptyString(payload[key], key);
    } else if (key === 'id') {
      const normalizedId = slugify(ensureNonEmptyString(payload.id, 'id'));
      if (!normalizedId) {
        throw new AppError('id must contain letters or numbers.', 400);
      }
      updates.id = normalizedId;
    } else {
      updates[key] = ensureOptionalString(payload[key], key);
    }
  }

  return updates;
}

function getAllDestinations() {
  return destinations;
}

function getDestinationById(id) {
  const destination = destinations.find((item) => item.id === id);
  if (!destination) {
    throw new AppError(`Destination with id "${id}" was not found.`, 404);
  }
  return destination;
}

function createDestination(payload) {
  const newDestination = validateFullPayload(payload);

  const duplicate = destinations.find((item) => item.id === newDestination.id);
  if (duplicate) {
    throw new AppError(
      `Destination with id "${newDestination.id}" already exists.`,
      400
    );
  }

  destinations.push(newDestination);
  return newDestination;
}

function replaceDestination(id, payload) {
  const index = destinations.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new AppError(`Destination with id "${id}" was not found.`, 404);
  }

  const replaced = validateFullPayload(payload, { existingId: id });

  if (replaced.id !== id) {
    const duplicate = destinations.find((item) => item.id === replaced.id);
    if (duplicate) {
      throw new AppError(
        `Cannot rename destination: id "${replaced.id}" already exists.`,
        400
      );
    }
  }

  destinations[index] = replaced;
  return replaced;
}

function updateDestination(id, payload) {
  const index = destinations.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new AppError(`Destination with id "${id}" was not found.`, 404);
  }

  const updates = validatePartialPayload(payload);

  if (updates.id && updates.id !== id) {
    const duplicate = destinations.find((item) => item.id === updates.id);
    if (duplicate) {
      throw new AppError(
        `Cannot update destination: id "${updates.id}" already exists.`,
        400
      );
    }
  }

  const updatedDestination = {
    ...destinations[index],
    ...updates,
  };

  destinations[index] = updatedDestination;
  return updatedDestination;
}

function deleteDestination(id) {
  const index = destinations.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new AppError(`Destination with id "${id}" was not found.`, 404);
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
