# AI Session 03 — Frontend & Testing

**Огноо:** 2025-01-18  
**Хэрэгсэл:** Claude (Anthropic)  
**Зорилго:** Vanilla JS frontend болон Jest тест үүсгэх

## Асуусан зүйл
> "URL shortener-ийн энгийн HTML frontend болон Jest + Supertest тест бичихэд тусал. In-memory SQLite ашиглан тест тусгаарлагдсан байх ёстой."

## AI-ийн гаргасан зүйл (товчилсон)

**Frontend:**
- Fetch API ашиглан POST /api/shorten дуудах
- URL жагсаалтыг динамикаар render хийх
- Copy to clipboard функц

**Testing:**
- `process.env.DB_PATH = ':memory:'` тохиргооны арга
- `beforeAll` / `afterAll` lifecycle hooks
- Supertest-ээр HTTP request дуурайлгах

## Анзаарсан зүйл

**Frontend алдаа:** AI `fetch` дуудлагад `await` мартсан байсан:
```js
// AI-ийн буруу хувилбар
const res = fetch('/api/urls');
const data = res.json(); // undefined!

// Засвар
const res = await fetch('/api/urls');
const data = await res.json();
```

**Test тусгаарлалт:** AI тест бүрийн хооронд database-г цэвэрлэхгүй байсан.
`:memory:` тохиргоо нэг process-д нэг instance үүсгэдэг тул
тест order-аас хамаарч fail болж байсан. `--runInBand` flag нэмж шийдсэн.

## Үр дүн
- 16 тест бичигдэж бүгд pass болсон
- Frontend ажиллаж байна
- Coverage: 87%

## Ерөнхий үнэлгээ энэ session-д
AI нь test scaffold-ийг хурдан гаргасан гэхдээ async алдаа, тест тусгаарлалтыг 
анхаарахгүй байсан. Өөрийн шалгалт чухал байсан.
