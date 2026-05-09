# ADR-001: Stack сонголт — Node.js + Express + SQLite

## Status
Accepted

## Date
2025-01-15

## Context
URL Shortener проектийн технологийн stack-ийг сонгох шаардлагатай болсон.
Гурван хувилбарыг харьцуулсан: Python/FastAPI, Node.js/Express, Go/Gin.

Шаардлага:
- REST API + minimal frontend
- Random short code үүсгэх
- Click тоо мөрдөх
- Хугацаа дуусах тохируулах
- Unit test бичих боломжтой
- 2 долоо хоногт дуусгах

## Decision
**Node.js + Express + SQLite (better-sqlite3)** сонгосон.

## Rationale (Үндэслэл)

### 1. Нэг хэл — давхар ашиг
JavaScript-ийг frontend болон backend-д адилхан ашиглана.
Хэлний шилжилт байхгүй тул хөгжүүлэлтийн хурд нэмэгдэнэ.

### 2. better-sqlite3 — synchronous, хялбар
Synchronous API нь async complexity-г бууруулна.
Жижиг проектод PostgreSQL шаардлагагүй — SQLite хангалттай.

### 3. nanoid — аюулгүй random код
`nanoid` npm сан нь cryptographically secure random string үүсгэдэг.
URL-safe тэмдэгтүүд ашигладаг тул redirect алдаа гарахгүй.

### 4. Jest + Supertest — хялбар API тест
Express app-ийг шууд Supertest-ээр тестлэх боломжтой.
Server-ийг эхлүүлэхгүйгээр тест ажиллуулна.

### 5. express-rate-limit — нэг мөрийн шийдэл
Rate limiting-ийг нэг сангаар шийднэ.
OWASP-ийн API4 (Resource Consumption) эрсдэлийг бууруулна.

## Alternatives Considered

### Python + FastAPI
- ✅ Auto-generated Swagger docs
- ❌ Frontend-тэй хос хэл хэрэглэнэ
- ❌ Жижиг проектод Pydantic overhead их

### Go + Gin
- ✅ Хамгийн өндөр performance
- ❌ Learning curve хамгийн өндөр
- ❌ 2 долоо хоногт хийхэд эрсдэлтэй

## Consequences

### Эерэг
- Хурдан MVP хөгжүүлэлт
- Frontend/Backend кодын давхардал бага
- npm экосистем өргөн
- Jest тест бичихэд хялбар

### Сөрөг
- TypeScript-гүй тул type safety дутуу
- Node.js-ийн async алдаа зохицуулалт анхаарал шаардана
- SQLite нь concurrent write-д хязгаарлагдмал (энэ проектод хамаагүй)

## Notes
AI (Claude) энэ харьцуулалтад оролцсон. STACK-COMPARISON.md-д chat summary хадгалсан.
