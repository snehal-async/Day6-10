const { pool } = require('../config/db');
const AppError = require('../utils/AppError');

const BASE_SELECT = `
  SELECT
    d.id,
    d.name,
    d.country,
    d.description,
    d.category_id,
    c.category_name,
    d.best_time_to_visit,
    d.population,
    d.created_at,
    d.updated_at
  FROM destinations d
  INNER JOIN categories c ON d.category_id = c.id
`;

async function getAllDestinations({ page = 1, limit = 10, country, category } = {}) {
  const conditions = [];
  const filterParams = [];

  if (country) {
    filterParams.push(country);
    conditions.push(`LOWER(d.country) = LOWER($${filterParams.length})`);
  }

  if (category) {
    filterParams.push(category);
    conditions.push(`LOWER(c.category_name) = LOWER($${filterParams.length})`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const countSql = `
    SELECT COUNT(*)::int AS total
    FROM destinations d
    INNER JOIN categories c ON d.category_id = c.id
    ${whereClause};
  `;

  const countResult = await pool.query(countSql, filterParams);
  const totalRecords = countResult.rows[0].total;
  const totalPages = Math.ceil(totalRecords / limit);
  const offset = (page - 1) * limit;

  const dataParams = [...filterParams, limit, offset];
  const dataSql = `
    ${BASE_SELECT}
    ${whereClause}
    ORDER BY d.id ASC
    LIMIT $${dataParams.length - 1}
    OFFSET $${dataParams.length};
  `;

  const dataResult = await pool.query(dataSql, dataParams);

  return {
    data: dataResult.rows,
    pagination: {
      page,
      limit,
      totalRecords,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

async function getDestinationById(id) {
  const sql = `
    ${BASE_SELECT}
    WHERE d.id = $1;
  `;

  const result = await pool.query(sql, [id]);
  if (result.rows.length === 0) {
    throw new AppError(`Destination with id ${id} was not found.`, 404);
  }
  return result.rows[0];
}

async function createDestination(data) {
  const sql = `
    INSERT INTO destinations (
      name,
      country,
      description,
      category_id,
      best_time_to_visit,
      population
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id;
  `;

  const params = [
    data.name,
    data.country,
    data.description,
    data.category_id,
    data.best_time_to_visit,
    data.population,
  ];

  const result = await pool.query(sql, params);
  return getDestinationById(result.rows[0].id);
}

async function replaceDestination(id, data) {
  const sql = `
    UPDATE destinations
    SET
      name = $1,
      country = $2,
      description = $3,
      category_id = $4,
      best_time_to_visit = $5,
      population = $6,
      updated_at = NOW()
    WHERE id = $7
    RETURNING id;
  `;

  const params = [
    data.name,
    data.country,
    data.description,
    data.category_id,
    data.best_time_to_visit,
    data.population,
    id,
  ];

  const result = await pool.query(sql, params);
  if (result.rows.length === 0) {
    throw new AppError(`Destination with id ${id} was not found.`, 404);
  }

  return getDestinationById(result.rows[0].id);
}

async function updateDestination(id, updates) {
  const fields = Object.keys(updates);
  const setClauses = fields.map((field, idx) => `${field} = $${idx + 1}`);
  setClauses.push('updated_at = NOW()');

  const params = fields.map((field) => updates[field]);
  params.push(id);

  const sql = `
    UPDATE destinations
    SET ${setClauses.join(', ')}
    WHERE id = $${params.length}
    RETURNING id;
  `;

  const result = await pool.query(sql, params);
  if (result.rows.length === 0) {
    throw new AppError(`Destination with id ${id} was not found.`, 404);
  }

  return getDestinationById(result.rows[0].id);
}

async function deleteDestination(id) {
  const sql = `
    DELETE FROM destinations
    WHERE id = $1
    RETURNING id;
  `;

  const result = await pool.query(sql, [id]);
  if (result.rows.length === 0) {
    throw new AppError(`Destination with id ${id} was not found.`, 404);
  }
}

module.exports = {
  getAllDestinations,
  getDestinationById,
  createDestination,
  replaceDestination,
  updateDestination,
  deleteDestination,
};
