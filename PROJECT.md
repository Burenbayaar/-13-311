# PROJECT.md — URL Shortener

## Сонгосон сэдэв
**URL Shortener** — REST API + Minimal Frontend

## Товч тодорхойлолт
Урт URL-ийг богино, санах амархан кодоор солих веб аппликейшн. Хэрэглэгч URL оруулж,
богино холбоос авч, click тоог харах боломжтой.

## Зорилго
- Урт URL-ийг богино код (6 тэмдэгт) болгох
- Click тоог мөрдөх
- Хугацаа дуусах (expiration) тохируулах
- Энгийн frontend-ээс ашиглах

## Scope (хамрах хүрээ)

### Хамрагдах (In Scope)
- POST /api/shorten — URL богиносгох
- GET /:code — богино кодоор redirect хийх
- GET /api/stats/:code — click статистик харах
- GET /api/urls — бүх URL жагсаах
- DELETE /api/urls/:code — URL устгах
- Minimal HTML frontend
- Rate limiting
- Input validation
- Unit tests

### Хамрагдахгүй (Out of Scope)
- Хэрэглэгчийн authentication/login
- Custom short code сонгох
- QR code үүсгэх
- Analytics dashboard
- Bulk URL import

## Техник стек
- **Backend:** Node.js + Express
- **Database:** SQLite (better-sqlite3)
- **Testing:** Jest + Supertest
- **Frontend:** Vanilla HTML/CSS/JS (no framework)

## Хугацааны төлөвлөлт
| Өдөр | Ажил |
|------|------|
| 1 | А хэсэг — Plan, CLAUDE.md, Architecture |
| 2-3 | Б хэсэг — Core API routes |
| 4-5 | Б хэсэг — Frontend + Tests |
| 6-7 | В хэсэг — Reflect, AI Usage Report |
