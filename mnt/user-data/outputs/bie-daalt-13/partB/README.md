# URL Shortener — Б хэсэг (Build)

## Тайлбар
Node.js + Express + SQLite ашиглан хийсэн URL богиносгогч REST API + frontend.

## Технологи
- **Node.js 18+** — Runtime
- **Express 4** — Web framework
- **better-sqlite3** — Synchronous SQLite
- **nanoid** — Cryptographically secure random codes
- **express-rate-limit** — Rate limiting
- **Jest + Supertest** — Testing

## Суулгах ба ажиллуулах

```bash
# Dependencies суулгах
npm install

# .env файл үүсгэх
cp .env.example .env

# Development (hot reload)
npm run dev

# Production
npm start
```

Дараа нь **http://localhost:3000** хаягаар нээнэ.

## Test ажиллуулах

```bash
# Бүх тест
npm test

# Coverage тайлан
npm run coverage
```

## API Endpoints

| Method | Endpoint | Тайлбар |
|--------|----------|---------|
| `POST` | `/api/shorten` | URL богиносгох |
| `GET` | `/:code` | Богино кодоор redirect |
| `GET` | `/api/urls` | Бүх URL жагсаах |
| `GET` | `/api/stats/:code` | Click статистик |
| `DELETE` | `/api/urls/:code` | URL устгах |

## API Жишээ

```bash
# URL богиносгох
curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.google.com/search?q=hello+world"}'

# Хариу
{
  "success": true,
  "data": {
    "shortUrl": "http://localhost:3000/V7kR2m",
    "code": "V7kR2m",
    "longUrl": "https://www.google.com/search?q=hello+world",
    "clicks": 0,
    "createdAt": "2025-01-18 10:30:00",
    "expiresAt": null
  }
}

# Статистик харах
curl http://localhost:3000/api/stats/V7kR2m

# URL устгах
curl -X DELETE http://localhost:3000/api/urls/V7kR2m
```

## Folder бүтэц

```
partB/
├── src/
│   ├── app.js              # Express setup
│   ├── server.js           # Entry point
│   ├── database.js         # SQLite connection
│   ├── routes/
│   │   ├── urlRoutes.js    # /api/* routes
│   │   └── redirectRoutes.js
│   ├── models/
│   │   └── urlModel.js     # Data access
│   ├── middleware/
│   │   ├── validator.js
│   │   ├── rateLimiter.js
│   │   └── errorHandler.js
│   └── public/
│       └── index.html      # Frontend
├── tests/
│   ├── url.test.js         # API tests
│   ├── redirect.test.js    # Redirect tests
│   └── model.test.js       # Unit tests
└── openapi.yaml            # API spec
```

## Environment Variables

```env
PORT=3000
DB_PATH=./data/urls.db
BASE_URL=http://localhost:3000
RATE_LIMIT_MAX=100
```

## Feature-үүд
1. ✅ URL богиносгох (POST /api/shorten)
2. ✅ 302 Redirect (GET /:code)
3. ✅ Click тоо мөрдөх
4. ✅ URL жагсаах (GET /api/urls)
5. ✅ URL устгах (DELETE /api/urls/:code)
6. ✅ Expiration тохируулах
7. ✅ Rate limiting (100 req/15min)
8. ✅ Input validation
9. ✅ Minimal frontend
