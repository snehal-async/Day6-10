const request = require('supertest');
const app = require('../src/app');
const { pool } = require('../src/config/db');

describe('Authentication & Role-Based Authorization', () => {
  const suffix = Date.now();
  const userEmail = `user-${suffix}@roamly.test`;
  const adminEmail = `admin-${suffix}@roamly.test`;
  let userToken;
  let adminToken;
  let tempDestId;
  let validCategoryId;

  beforeAll(async () => {
    const catRes = await pool.query('SELECT id FROM categories ORDER BY id ASC LIMIT 1');
    validCategoryId = catRes.rows[0].id;
  });

  afterAll(async () => {
    if (tempDestId) {
      await pool.query('DELETE FROM destinations WHERE id = $1', [tempDestId]);
    }
    await pool.query('DELETE FROM users WHERE email IN ($1, $2)', [
      userEmail,
      adminEmail,
    ]);
    await pool.end();
  });

  test('POST /api/auth/register registers a valid user (201) without password_hash', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Standard User',
      email: userEmail,
      password: 'Password123',
      role: 'user',
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.password_hash).toBeUndefined();
    expect(res.body.data.token).toBeDefined();
    userToken = res.body.data.token;
  });

  test('POST /api/auth/register rejects duplicate email (409)', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Duplicate User',
      email: userEmail,
      password: 'Password123',
    });

    expect(res.statusCode).toBe(409);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/auth/login succeeds with valid credentials (200)', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: userEmail,
      password: 'Password123',
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
  });

  test('POST /api/auth/login rejects invalid credentials (401)', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: userEmail,
      password: 'WrongPassword',
    });

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/auth/me rejects request without token (401)', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.statusCode).toBe(401);
  });

  test('GET /api/auth/me succeeds with valid token (200)', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.email).toBe(userEmail);
  });

  test('GET /api/auth/me rejects invalid token (401)', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer invalid.jwt.token');

    expect(res.statusCode).toBe(401);
  });

  test('Normal user is denied admin-only DELETE /api/destinations/:id (403)', async () => {
    const createRes = await request(app)
      .post('/api/destinations')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        name: `RBAC Test ${suffix}`,
        country: 'Testland',
        category_id: validCategoryId,
      });

    tempDestId = createRes.body.data.id;

    const deleteRes = await request(app)
      .delete(`/api/destinations/${tempDestId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(deleteRes.statusCode).toBe(403);
  });

  test('Admin is allowed DELETE /api/destinations/:id (204)', async () => {
    const adminReg = await request(app).post('/api/auth/register').send({
      name: 'Admin User',
      email: adminEmail,
      password: 'Password123',
      role: 'admin',
    });
    adminToken = adminReg.body.data.token;

    const deleteRes = await request(app)
      .delete(`/api/destinations/${tempDestId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(deleteRes.statusCode).toBe(204);
    tempDestId = null;
  });
});
