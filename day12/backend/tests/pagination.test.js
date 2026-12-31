const request = require('supertest');
const app = require('../src/app');
const { pool } = require('../src/config/db');

describe('Destinations Pagination & Filtering', () => {
  afterAll(async () => {
    await pool.end();
  });

  test('uses default pagination (page=1, limit=10)', async () => {
    const res = await request(app).get('/api/destinations');
    expect(res.statusCode).toBe(200);
    expect(res.body.pagination.page).toBe(1);
    expect(res.body.pagination.limit).toBe(10);
    expect(res.body.data.length).toBeLessThanOrEqual(10);
  });

  test('supports custom page and limit', async () => {
    const res = await request(app).get('/api/destinations?page=1&limit=3');
    expect(res.statusCode).toBe(200);
    expect(res.body.pagination.page).toBe(1);
    expect(res.body.pagination.limit).toBe(3);
    expect(res.body.data.length).toBeLessThanOrEqual(3);
  });

  test('rejects invalid page parameter (400)', async () => {
    const res = await request(app).get('/api/destinations?page=0');
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('rejects invalid limit parameter (400)', async () => {
    const res = await request(app).get('/api/destinations?limit=-5');
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('enforces maximum limit of 100 (400)', async () => {
    const res = await request(app).get('/api/destinations?limit=101');
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('handles empty results cleanly with accurate metadata', async () => {
    const res = await request(app).get('/api/destinations?country=NoSuchCountryXYZ');
    expect(res.statusCode).toBe(200);
    expect(res.body.data).toEqual([]);
    expect(res.body.pagination.totalRecords).toBe(0);
    expect(res.body.pagination.totalPages).toBe(0);
    expect(res.body.pagination.hasNextPage).toBe(false);
    expect(res.body.pagination.hasPreviousPage).toBe(false);
  });
});
