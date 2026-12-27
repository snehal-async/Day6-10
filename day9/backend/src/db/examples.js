const pool = require('./pool');

/**
 * SAFE parameterized query example.
 * Uses $1 placeholder instead of string concatenation to prevent SQL injection.
 */
async function getDestinationById(id) {
  const sql = `
    SELECT
      d.id,
      d.name,
      d.country,
      d.description,
      c.category_name,
      d.best_time_to_visit,
      d.population,
      ROUND(AVG(r.rating), 2) AS avg_rating
    FROM destinations d
    INNER JOIN categories c ON d.category_id = c.id
    LEFT JOIN reviews r ON r.destination_id = d.id
    WHERE d.id = $1
    GROUP BY d.id, c.category_name;
  `;

  const result = await pool.query(sql, [id]);
  return result.rows[0] || null;
}

/**
 * SAFE multi-parameter filtering example.
 * Uses $1 and $2 placeholders so user input is always treated as data, never SQL.
 */
async function filterDestinations(country, categoryName) {
  const sql = `
    SELECT d.id, d.name, d.country, c.category_name
    FROM destinations d
    INNER JOIN categories c ON d.category_id = c.id
    WHERE d.country = $1 AND c.category_name = $2
    ORDER BY d.name ASC;
  `;

  const result = await pool.query(sql, [country, categoryName]);
  return result.rows;
}

/**
 * Transaction example in Node.js (BEGIN -> INSERT destination -> INSERT attraction -> COMMIT).
 * Rolls back automatically if any query throws an error.
 */
async function createDestinationWithAttraction(destination, attraction) {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const destResult = await client.query(
      `
        INSERT INTO destinations (name, country, description, category_id, best_time_to_visit, population)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *;
      `,
      [
        destination.name,
        destination.country,
        destination.description,
        destination.categoryId,
        destination.bestTimeToVisit,
        destination.population,
      ]
    );

    const createdDestination = destResult.rows[0];

    const attractionResult = await client.query(
      `
        INSERT INTO attractions (destination_id, name, description, entry_fee)
        VALUES ($1, $2, $3, $4)
        RETURNING *;
      `,
      [
        createdDestination.id,
        attraction.name,
        attraction.description,
        attraction.entryFee,
      ]
    );

    await client.query('COMMIT');
    return {
      destination: createdDestination,
      attraction: attractionResult.rows[0],
    };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

// Run demo when executed directly: node src/db/examples.js
async function runDemo() {
  try {
    console.log('1) Fetching destination id = 1 safely with $1...');
    const detail = await getDestinationById(1);
    console.log(detail);

    console.log('2) Filtering Italy + Mountains safely with $1, $2...');
    const filtered = await filterDestinations('Italy', 'Mountains');
    console.log(filtered);
  } catch (error) {
    console.error('Database demo failed:', error.message);
    console.error('Make sure PostgreSQL is running, roamly_db is created, and .env is configured.');
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  runDemo();
}

module.exports = {
  getDestinationById,
  filterDestinations,
  createDestinationWithAttraction,
};
