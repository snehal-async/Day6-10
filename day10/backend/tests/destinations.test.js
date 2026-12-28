const request = require('supertest');
const app = require('../src/app');
const { pool } = require('../src/config/db');

describe('Roamly Day 10 Destinations API (Express + PostgreSQL)', () => {
  let createdId;
  let validCategoryId;

  const uniqueSuffix = Date.now();
  const testDestination = {
    name: `Jest Testville ${uniqueSuffix}`,
    country: 'Testland',
    description: 'Controlled test record created by Jest and Supertest.',
    best_time_to_visit: 'May - September',
    population: 12500,
  };

  beforeAll(async () => {
    const catResult = await pool.query(
      'SELECT id FROM categories ORDER BY id ASC LIMIT 1'
    );
    if (catResult.rows.length === 0) {
      throw new Error('No categories found in roamly_db. Run Day 9 seed.sql first.');
    }
    validCategoryId = catResult.rows[0].id;
    testDestination.category_id = validCategoryId;
  });

  afterAll(async () => {
    if (createdId) {
      await pool.query('DELETE FROM destinations WHERE id = $1', [createdId]);
    }
    await pool.end();
  });

  test('GET /api/health returns 200 and confirms PostgreSQL connectivity', async () => {
    const res = await request(app).get('/api/health');

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.database.connected).toBe(true);
  });

  test('GET /api/destinations returns all destinations', async () => {
    const res = await request(app).get('/api/destinations');

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.count).toBeGreaterThanOrEqual(1);
  });

  test('POST /api/destinations creates a new destination (201)', async () => {
    const res = await request(app)
      .post('/api/destinations')
      .send(testDestination);

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(testDestination.name);
    expect(res.body.data.country).toBe(testDestination.country);
    createdId = res.body.data.id;
  });

  test('GET /api/destinations/:id returns the created destination (200)', async () => {
    const res = await request(app).get(`/api/destinations/${createdId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBe(createdId);
    expect(res.body.data.name).toBe(testDestination.name);
  });

  test('PUT /api/destinations/:id replaces destination data (200)', async () => {
    const replacedPayload = {
      name: `Jest Testville Updated ${uniqueSuffix}`,
      country: 'Testland',
      description: 'Updated via PUT in Supertest.',
      category_id: validCategoryId,
      best_time_to_visit: 'June - August',
      population: 15000,
    };

    const res = await request(app)
      .put(`/api/destinations/${createdId}`)
      .send(replacedPayload);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(replacedPayload.name);
    expect(Number(res.body.data.population)).toBe(15000);
  });

  test('PATCH /api/destinations/:id updates only supplied fields (200)', async () => {
    const res = await request(app)
      .patch(`/api/destinations/${createdId}`)
      .send({ best_time_to_visit: 'October - November' });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.best_time_to_visit).toBe('October - November');
  });

  test('POST /api/destinations rejects invalid input with 400', async () => {
    const res = await request(app)
      .post('/api/destinations')
      .send({ name: '', country: 'Spain', category_id: validCategoryId });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/destinations/:id returns 404 for non-existent destination', async () => {
    const res = await request(app).get('/api/destinations/9999999');

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('DELETE /api/destinations/:id deletes the controlled test destination (204)', async () => {
    const res = await request(app).delete(`/api/destinations/${createdId}`);

    expect(res.statusCode).toBe(204);
    createdId = null;
  });
});
