process.env.DB_PATH = ':memory:';
process.env.BASE_URL = 'http://localhost:3000';

const request = require('supertest');
const app = require('../src/app');

describe('GET /:code — Redirect', () => {
  let shortCode;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://www.redirect-target.com' });
    shortCode = res.body.data.code;
  });

  test('Хүчинтэй кодоор 302 redirect хийх', async () => {
    const res = await request(app).get(`/${shortCode}`);
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('https://www.redirect-target.com');
  });

  test('Redirect хийсний дараа click тоо нэмэгдэх', async () => {
    await request(app).get(`/${shortCode}`);
    await request(app).get(`/${shortCode}`);

    const stats = await request(app).get(`/api/stats/${shortCode}`);
    expect(stats.body.data.clicks).toBeGreaterThanOrEqual(2);
  });

  test('Байхгүй кодоор 404 буцаах', async () => {
    const res = await request(app).get('/xxxxxx');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('Хугацаа дууссан URL — 410 буцаах', async () => {
    const expired = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://expired.com', expiresAt: '2000-01-01T00:00:00' });
    const code = expired.body.data.code;

    const res = await request(app).get(`/${code}`);
    expect(res.status).toBe(410);
    expect(res.body.success).toBe(false);
  });
});
