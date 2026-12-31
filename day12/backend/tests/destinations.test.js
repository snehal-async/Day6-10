const request = require('supertest');
const app = require('../src/app');
const { pool } = require('../src/config/db');

describe('Destinations CRUD API', () => {
  let adminToken;
  let validCategoryId;
  let createdId;
  const suffix = Date.now();
  const adminEmail = `dest-admin-${suffix}@roamly.test`;

  beforeAll(async () => {
    const catRes = await pool.query('SELECT id FROM categories ORDER BY id ASC LIMIT 1');
    if (catRes.rows.length === 0) {
      throw new Error('Seed categories required in roamly_db.');
    }
    validCategoryId = catRes.rows[0].id;

    const regRes = await request(app).post('/api/auth/register').send({
      name: 'Dest Admin',
      email: adminEmail,
      password: 'Password123',
      role: 'admin',
    });
    adminToken = regRes.body.data.token;
  });

  afterAll(async () => {
    if (createdId) {
      await pool.query('DELETE FROM destinations WHERE id = $1', [createdId]);
    }
    await pool.query('DELETE FROM users WHERE email = $1', [adminEmail]);
    await pool.end();
  });

  test('GET /api/destinations fetches destinations with pagination metadata', async () => {
    const res = await request(app).get('/api/destinations');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.pagination).toBeDefined();
  });

  test('POST /api/destinations creates a destination with valid input (201)', async () => {
    const res = await request(app)
      .post('/api/destinations')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `Test Destination ${suffix}`,
        country: 'Testland',
        description: 'Created by destinations.test.js',
        category_id: validCategoryId,
        best_time_to_visit: 'May - September',
        population: 25000,
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    createdId = res.body.data.id;
  });

  test('GET /api/destinations/:id fetches destination by valid ID (200)', async () => {
    const res = await request(app).get(`/api/destinations/${createdId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBe(createdId);
  });

  test('GET /api/destinations/:id returns 404 for nonexistent destination', async () => {
    const res = await request(app).get('/api/destinations/9999999');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/destinations rejects missing required fields (400)', async () => {
    const res = await request(app)
      .post('/api/destinations')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ country: 'Testland' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/destinations rejects invalid input types (400)', async () => {
    const res = await request(app)
      .post('/api/destinations')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Bad Pop',
        country: 'Testland',
        category_id: 'not-a-number',
        population: -50,
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('PUT /api/destinations/:id updates an existing destination (200)', async () => {
    const res = await request(app)
      .put(`/api/destinations/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: `Test Destination Updated ${suffix}`,
        country: 'Testland',
        description: 'Updated via PUT',
        category_id: validCategoryId,
        best_time_to_visit: 'June - August',
        population: 30000,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(`Test Destination Updated ${suffix}`);
  });

  test('PUT /api/destinations/:id rejects updating nonexistent destination (404)', async () => {
    const res = await request(app)
      .put('/api/destinations/9999999')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Ghost',
        country: 'Nowhere',
        category_id: validCategoryId,
      });

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('DELETE /api/destinations/:id deletes an existing destination (204)', async () => {
    const res = await request(app)
      .delete(`/api/destinations/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(204);
    createdId = null;
  });

  test('DELETE /api/destinations/:id rejects deleting nonexistent destination (404)', async () => {
    const res = await request(app)
      .delete('/api/destinations/9999999')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
