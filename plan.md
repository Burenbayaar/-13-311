# AI Planning Session Log — partA

## Session 1: Stack сонголт
**Огноо:** 2025-01-15  
**Хэрэгсэл:** Claude (Anthropic)

### Асуусан зүйл:
> "URL shortener хийхэд Python/FastAPI vs Node.js/Express vs Go/Gin — аль нь тохиромжтой?"

### AI-ийн хариу (товчилсон):
- FastAPI: auto docs сайн, гэхдээ frontend-тэй хос хэл
- Express: frontend/backend нэг хэл, npm экосистем өргөн, SQLite интеграц хялбар
- Go/Gin: хамгийн хурдан, гэхдээ суралцах хугацаа их

**Шийдвэр:** Node.js + Express сонгосон. AI-ийн зөвлөмжтэй давхцсан.

---

## Session 2: Архитектур төлөвлөлт
**Огноо:** 2025-01-15  
**Хэрэгсэл:** Claude (Anthropic)

### Асуусан зүйл:
> "URL shortener-ийн folder бүтэц, database schema, API endpoint-уудыг төлөвлөхөд тусла"

### AI-ийн хариу (товчилсон):
```
Санал болгосон бүтэц:
src/
  routes/    → Express route handlers
  models/    → Data access (URL CRUD)
  middleware/ → Validation, rate limit, error handler
  public/    → Frontend files

Database:
  urls table: id, short_code, long_url, clicks, created_at, expires_at

API:
  POST /api/shorten
  GET  /:code (redirect)
  GET  /api/stats/:code
  GET  /api/urls
  DELETE /api/urls/:code
```

**Ашигласан зүйл:** Бүтцийг бараг тэр хэвээр авсан. `expires_at` талбарыг AI санал болгосон — өөрөө бодоогүй байсан.

**Шалгасан зүйл:** Folder нэрс болон API naming convention-ийг өөрийн ойлголтоор шалгасан. Зөв байсан.

---

## Session 3: CLAUDE.md агуулга
**Огноо:** 2025-01-15  
**Хэрэгсэл:** Claude (Anthropic)

### Асуусан зүйл:
> "CLAUDE.md файлд юу тусгах ёстой вэ? No-go zones гэж юу байж болох вэ?"

### AI-ийн хариу (товчилсон):
- Build commands тодорхой бичих
- Code convention (camelCase, quotes, indentation)
- No-go zones: eval() ашиглахгүй, .env commit хийхгүй, input validation алгасахгүй
- Security checklist нэмэх

**Ашигласан зүйл:** No-go zones болон security checklist-ийн санааг авсан.  
**Өөрчилсөн зүйл:** Зарим convention-ийг өөрийн style-д тохируулан өөрчилсөн.
