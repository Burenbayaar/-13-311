# STACK-COMPARISON.md — Технологийн харьцуулалт

## AI-тай хийсэн харьцуулалт (товчилсон)

**Асуусан:** "URL shortener хийхэд аль stack тохиромжтой вэ: Python/FastAPI, Node.js/Express, эсвэл Go/Gin?"

---

## Харьцуулалт

| Шалгуур | Python + FastAPI | **Node.js + Express** | Go + Gin |
|---------|-----------------|----------------------|---------|
| Хурд (performance) | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Суралцах хялбар байдал | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ |
| Экосистем / npm | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| SQLite интеграц | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Frontend хамт | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ |
| Хөгжүүлэлтийн хурд | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Deploy хялбар | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## Stack 1: Python + FastAPI + SQLite

**Давуу тал:**
- Автоматаар OpenAPI docs үүсгэдэг (Swagger UI)
- Type hint-ийн тусламжтайгаар алдаа эрт илрүүлдэг
- Pydantic-аар input validation хялбар

**Сул тал:**
- Frontend-тэй интеграц хийхэд нэмэлт тохиргоо хэрэгтэй
- Node.js-тэй харьцуулахад npm-н экосистем тийм ч өргөн биш
- Async/await суралцахад нэмэлт цаг шаардлагатай

---

## Stack 2: Node.js + Express + SQLite ✅ СОНГОСОН

**Давуу тал:**
- Frontend болон Backend нэг хэлээр (JavaScript)
- npm дээр маш их сан байдаг (express-rate-limit, nanoid, supertest...)
- SQLite-тэй `better-sqlite3` сан маш тохиромжтой
- Jest + Supertest тестэд хялбар
- `nodemon`-оор hot reload хялбар

**Сул тал:**
- Callback hell болон async алдаа зохицуулалт анхаарал шаардана
- TypeScript-гүй бол type safety дутуу

---

## Stack 3: Go + Gin + SQLite

**Давуу тал:**
- Маш өндөр performance
- Single binary deploy хялбар
- Memory хэрэглээ бага

**Сул тал:**
- Суралцах муруй (learning curve) хамгийн өндөр
- Frontend-тэй хамтран ажиллахад илүү хүчин чармайлт шаардлагатай
- Жижиг проектод over-engineering болох эрсдэлтэй

---

## Сонголт: Node.js + Express + SQLite

**Шалтгаан:**
1. JavaScript нэг хэл — frontend болон backend-д давхардал байхгүй
2. `better-sqlite3` нь synchronous API-тай тул async complexity бага
3. `nanoid` сан богино, аюулгүй random code үүсгэхэд хамгийн тохиромжтой
4. Jest + Supertest хамтдаа ажиллаж, API тест бичихэд хялбар
5. Богино хугацаанд ажилладаг MVP хийхэд хамгийн хурдан stack

**AI-ийн зөвлөмж:** Node.js + Express нь энэ хэмжээний проектод хамгийн тэнцвэртэй сонголт — хурдан хөгжүүлэлт, хялбар тест, өргөн экосистем.
