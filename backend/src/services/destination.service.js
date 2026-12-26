import {
  getStore,
  generateId,
  addToStore,
  updateInStore,
  removeFromStore,
} from '../data/destination.store.js';
import ApiError from '../utils/ApiError.js';

const REQUIRED_TEXT_FIELDS = [
  'name',
  'country',
  'region',
  'capital',
  'description',
  'bestTimeToVisit',
];

function validateDestinationPayload(payload, { isUpdate = false } = {}) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new ApiError(400, 'Request body must be a valid JSON object.');
  }

  const errors = [];
  const sanitized = {};

  for (const field of REQUIRED_TEXT_FIELDS) {
    const value = payload[field];
    const hasField = Object.prototype.hasOwnProperty.call(payload, field);

    if (!isUpdate || hasField) {
      if (value === undefined || value === null) {
        errors.push(`"${field}" is required.`);
      } else if (typeof value !== 'string') {
        errors.push(`"${field}" must be a string.`);
      } else if (value.trim() === '') {
        errors.push(`"${field}" cannot be empty.`);
      } else {
        sanitized[field] = value.trim();
      }
    }
  }

  const hasPopularity = Object.prototype.hasOwnProperty.call(
    payload,
    'popularity'
  );

  if (!isUpdate || hasPopularity) {
    const pop = payload.popularity;
    if (pop === undefined || pop === null) {
      errors.push('"popularity" is required.');
    } else if (typeof pop !== 'number' || Number.isNaN(pop) || !Number.isFinite(pop)) {
      errors.push('"popularity" must be a valid number.');
    } else if (pop < 0 || pop > 100) {
      errors.push('"popularity" must be a number between 0 and 100.');
    } else {
      sanitized.popularity = Math.round(pop);
    }
  }

  if (isUpdate && Object.keys(sanitized).length === 0 && errors.length === 0) {
    throw new ApiError(
      400,
      'Provide at least one valid destination field to update.'
    );
  }

  if (errors.length > 0) {
    throw new ApiError(400, 'Validation failed.', errors);
  }

  return sanitized;
}

export function getAllDestinations({ region, search } = {}) {
  let results = [...getStore()];

  if (typeof region === 'string' && region.trim() !== '') {
    const targetRegion = region.trim().toLowerCase();
    results = results.filter(
      (item) => item.region.toLowerCase() === targetRegion
    );
  }

  if (typeof search === 'string' && search.trim() !== '') {
    const query = search.trim().toLowerCase();
    results = results.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.country.toLowerCase().includes(query) ||
        item.region.toLowerCase().includes(query) ||
        item.capital.toLowerCase().includes(query)
    );
  }

  return results;
}

export function getDestinationById(id) {
  const destination = getStore().find((item) => item.id === String(id));
  if (!destination) {
    throw new ApiError(404, 'Destination not found.');
  }
  return destination;
}

export function createDestination(payload) {
  const validatedData = validateDestinationPayload(payload, { isUpdate: false });
  const newDestination = {
    id: generateId(),
    ...validatedData,
  };
  return addToStore(newDestination);
}

export function updateDestination(id, payload) {
  const store = getStore();
  const index = store.findIndex((item) => item.id === String(id));

  if (index === -1) {
    throw new ApiError(404, 'Destination not found.');
  }

  const validatedUpdates = validateDestinationPayload(payload, {
    isUpdate: true,
  });

  const updatedDestination = {
    ...store[index],
    ...validatedUpdates,
  };

  return updateInStore(index, updatedDestination);
}

export function deleteDestination(id) {
  const store = getStore();
  const index = store.findIndex((item) => item.id === String(id));

  if (index === -1) {
    throw new ApiError(404, 'Destination not found.');
  }

  return removeFromStore(index);
}
