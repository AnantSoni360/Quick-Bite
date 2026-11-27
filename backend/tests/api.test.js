const request = require('supertest');
const { app } = require('../src/server');

describe('QuickBite Core API & Telemetry Test Suite', () => {
  it('GET /health should return 200 with status UP (Liveness Probe)', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('UP');
    expect(res.body.service).toBe('quickbite-backend');
  });

  it('GET /ready should return valid readiness status (200 when DB ready, 503 when disconnected)', async () => {
    const res = await request(app).get('/ready');
    expect([200, 503]).toContain(res.statusCode);
    expect(res.body).toHaveProperty('status');
    expect(res.body).toHaveProperty('timestamp');
  });

  it('GET /metrics should expose Prometheus formatted metrics', async () => {
    const res = await request(app).get('/metrics');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('http_requests_total');
    expect(res.text).toContain('node_');
  });

  it('GET /api should return operational status and available endpoints', async () => {
    const res = await request(app).get('/api');
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('QuickBite Food Delivery API');
    expect(res.body.status).toBe('operational');
  });

  it('POST /api/coupons/validate should reject missing code with 400', async () => {
    const res = await request(app)
      .post('/api/coupons/validate')
      .send({ subtotal: 300 });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/coupons/validate should calculate 50% discount for WELCOME50', async () => {
    const res = await request(app)
      .post('/api/coupons/validate')
      .send({ code: 'WELCOME50', subtotal: 300 });
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.coupon.discount).toBe(100); // Capped at max discount 100
  });

  it('GET /api/nonexistent should return 404 with structured JSON', async () => {
    const res = await request(app).get('/api/nonexistent-route-endpoint');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
