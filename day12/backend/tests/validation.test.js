const request = require('supertest');
const app = require('../src/app');
const { pool } = require('../src/config/db');

describe('Input Validation Rules', () => {
  afterAll(async () => {
    await pool.end();
  });

  test('rejects invalid email format on registration (400)', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'not-an-email',
      password: 'Password123',
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(Array.isArray(res.body.errors)).toBe(true);
  });

  test('rejects short password on registration (400)', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'valid@roamly.test',
      password: '123',
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('rejects non-numeric destination ID (400)', async () => {
    const res = await request(app).get('/api/destinations/abc');
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
