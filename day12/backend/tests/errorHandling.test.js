const request = require('supertest');
const app = require('../src/app');
const { pool } = require('../src/config/db');

describe('Centralized Error Handling', () => {
  afterAll(async () => {
    await pool.end();
  });

  test('returns 404 for unknown API route', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('returns 400 for malformed JSON request body', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .set('Content-Type', 'application/json')
      .send('{ bad json');

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('returns 404 for missing destination resource', async () => {
    const res = await request(app).get('/api/destinations/9999999');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/health returns 200 when database is reachable', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
