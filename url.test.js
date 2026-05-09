process.env.DB_PATH = ':memory:';
process.env.BASE_URL = 'http://localhost:3000';

const request = require('supertest');
const app = require('../src/app');

describe('POST /api/shorten', () => {
  test('valid URL-ийг богиносгох', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://www.example.com/very/long/path' });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.code).toHaveLength(6);
    expect(res.body.data.shortUrl).toMatch(/^http:\/\/localhost:3000\//);
    expect(res.body.data.longUrl).toBe('https://www.example.com/very/long/path');
    expect(res.body.data.clicks).toBe(0);
  });

  test('URL байхгүй үед 400 буцаах', async () => {
    const res = await request(app).post('/api/shorten').send({});
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('Хоосон URL үед 400 буцаах', async () => {
    const res = await request(app).post('/api/shorten').send({ url: '' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('http/https биш URL үед 400 буцаах', async () => {
    const res = await request(app).post('/api/shorten').send({ url: 'ftp://example.com' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('Буруу URL формат үед 400 буцаах', async () => {
    const res = await request(app).post('/api/shorten').send({ url: 'not-a-url' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('expiresAt-тай URL үүсгэх', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', expiresAt: '2099-12-31T00:00:00' });

    expect(res.status).toBe(201);
    expect(res.body.data.expiresAt).toBe('2099-12-31T00:00:00');
  });
});

describe('GET /api/urls', () => {
  test('URL жагсаалт авах', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://test.com' });
    const res = await request(app).get('/api/urls');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});

describe('GET /api/stats/:code', () => {
  test('Байгаа кодын статистик авах', async () => {
    const create = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://stats-test.com' });
    const { code } = create.body.data;

    const res = await request(app).get(`/api/stats/${code}`);
    expect(res.status).toBe(200);
    expect(res.body.data.clicks).toBe(0);
    expect(res.body.data.longUrl).toBe('https://stats-test.com');
  });

  test('Байхгүй кодын статистик — 404', async () => {
    const res = await request(app).get('/api/stats/xxxxxx');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});

describe('DELETE /api/urls/:code', () => {
  test('URL устгах', async () => {
    const create = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://delete-me.com' });
    const { code } = create.body.data;

    const res = await request(app).delete(`/api/urls/${code}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);

    // Дахин хайхад 404
    const check = await request(app).get(`/api/stats/${code}`);
    expect(check.status).toBe(404);
  });

  test('Байхгүй URL устгах — 404', async () => {
    const res = await request(app).delete('/api/urls/xxxxxx');
    expect(res.status).toBe(404);
  });
});
