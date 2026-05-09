# AI Usage Report — URL Shortener

**Төсөл:** URL Shortener (Node.js + Express + SQLite)  
**Хугацаа:** 2025-01-15 — 2025-01-21  
**Ашигласан AI:** Claude (Anthropic)

---

## 1. Юуг AI хийсэн, юуг өөрөө хийсэн?

### А хэсэг (Plan)

**AI хийсэн:**
- Stack харьцуулалтын хүснэгт гаргасан (FastAPI vs Express vs Gin)
- Database schema-ийн анхны дизайн санал болгосон (`urls` table, талбаруудын нэр)
- CLAUDE.md-д no-go zones-ийн жишээ өгсөн
- ARCHITECTURE.md-ийн Mermaid diagram-ийн бүтцийг санал болгосон

**Өөрөө хийсэн:**
- Stack-ийн эцсийн шийдвэр гаргасан (AI зөвхөн харьцуулалт хийсэн)
- ADR-001-д үндэслэлийг өөрийн үгээр бичсэн
- Folder бүтцийг өөрийн ойлголтоор тохируулсан
- PROJECT.md-ийн scope, in/out of scope хэсгийг өөрөө тодорхойлсон

### Б хэсэг (Build)

**AI хийсэн:**
- `urlModel.js`-ийн анхны scaffold — функц нэр, параметр, SQL query бүтэц
- Middleware-ийн анхны дизайн — validator, rateLimiter хэрхэн ажиллах загвар
- Jest тестийн анхны бүтэц — `describe`, `test` блокуудын загвар
- Frontend-ийн HTML/CSS layout анхны хувилбар
- OpenAPI spec-ийн бүтэц

**Өөрөө хийсэн:**
- AI-ийн regex validator-ийг `new URL()` болгон бүрэн дахин бичсэн
- Collision retry логик (`while` давталт) нэмсэн — AI мартсан байсан
- `isExpired()` функцийг тусад нь гаргаж авсан
- Тестийн `--runInBand` тохиргоо болон in-memory DB тусгаарлалт шийдсэн
- Frontend-ийн async `await` алдааг зассан
- Error response-уудыг `{ success, data, error }` нэгдсэн форматаар стандартчилсан

### В хэсэг (Reflect)

**AI хийсэн:**
- AI Usage Report-ийн бүтцийн санаа
- ADR-002-ийн форматын загвар

**Өөрөө хийсэн:**
- Бодит туршлагын дүн шинжилгээ бичсэн
- Self-evaluation-д үнэнч хариу өгсөн
- Hallucination жишээнүүдийг өөрөө илрүүлж баримтжуулсан

---

## 2. Hallucination — AI-ийн буруу санал болгосон жишээнүүд

### Жишээ 1: nanoid import syntax

**AI-ийн санал болгосон:**
```js
import { nanoid } from 'nanoid'; // ES Module syntax
```

**Асуудал:**
Манай проект `package.json`-д `"type": "module"` заагаагүй тул CommonJS ашиглана.
ES Module import CommonJS-д ажиллахгүй — `SyntaxError: Cannot use import statement` гарсан.

**Яаж олсон:**
`npm start` ажиллуулахад шууд алдаа гарсан. `package.json`-г шалгаад CommonJS гэдгийг ойлгосон.

**Засвар:**
```js
const { nanoid } = require('nanoid'); // CommonJS syntax
```

**Сургамж:** AI нь syntax сонгохдоо project-ийн module system-ийг үргэлж шалгадаггүй.
Шинэ code оруулах бүрт `package.json` болон бусад файлтай нийцэж байгааг шалгах хэрэгтэй.

---

### Жишээ 2: URL validation regex — аюулгүй байдлын алдаа

**AI-ийн санал болгосон:**
```js
const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
if (!urlRegex.test(url)) return res.status(400).json({ error: 'Invalid URL' });
```

**Асуудал:**
Энэ regex нь хоёр ноцтой алдаатай байсан:
1. `javascript:alert(1)` зэрэг XSS URL-ийг **зөвшөөрч байсан** — аюулгүй байдлын эрсдэл
2. `http://localhost:3000` зэрэг localhost URL-ийг reject хийж байсан — development-д ажиллахгүй
3. URL параметрүүд `?key=value` regex-д тохирохгүй байсан

**Яаж олсон:**
`/review` командаар шалгасан. Мөн `javascript:alert(1)` URL-ийг шууд туршиж үзэхэд
API 201 буцаасан — энэ нь аюулгүй байдлын ноцтой алдаа.

**Засвар:**
AI-ийн regex-ийг бүрэн хаяж, built-in `new URL()` ашигласан:
```js
try {
  const parsed = new URL(trimmed);
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    return res.status(400).json({ error: '...' });
  }
} catch {
  return res.status(400).json({ error: 'URL формат буруу' });
}
```

**Сургамж:** AI-ийн санал болгосон validation code-ийг үргэлж аюулгүй байдлын шалгалтаар
дамжуулах хэрэгтэй. Regex-ийг blind trust хийх аюултай.

---

## 3. Security/License анхаарал — 1 жишээ

### javascript: Protocol XSS эрсдэл

Дээр дурдсан regex hallucination нь зөвхөн техникийн алдаа биш, аюулгүй байдлын эрсдэл байсан.

Хэрэв `javascript:alert(document.cookie)` зэрэг URL хадгалагдаад, хэрэглэгч богино линкийг
дарвал browser нь JavaScript кодыг ажиллуулна — энэ нь XSS (Cross-Site Scripting) халдлагын
нэг хэлбэр.

**OWASP ангилал:** A03 Injection / A08 Software and Data Integrity Failures

**Шийдэл:** `new URL()` constructor нь `javascript:`, `data:`, `vbscript:` зэрэг protocol-ийг
`http:/https:` whitelist шалгалтаар автоматаар блоклодог.

**License талаар:** Ашигласан npm сангууд:
- `express` — MIT License ✅
- `better-sqlite3` — MIT License ✅
- `nanoid` — MIT License ✅
- `express-rate-limit` — MIT License ✅

Бүх dependency нь MIT license-тэй тул commercial болон academic ашиглалтад зөвшөөрөгдсөн.

---

## 4. AI-аар хурдан хийсэн зүйлс (Production benefit)

### Boilerplate код
Express middleware-ийн анхны scaffold (rate limiter, error handler, CORS setup) бичихэд
ихэвчлэн 1-2 цаг зарцуулдаг. AI нь 2 минутын дотор ажиллах хувилбар гаргасан.

### OpenAPI spec
YAML форматаар OpenAPI 3.0 spec бичих нь маш уйтгартай ажил. AI нь route бүхнийг
харгалзсан бүрэн spec 5 минутын дотор гаргасан. Гараар бичвэл 2+ цаг зарцуулах байсан.

### Test scaffold
Jest + Supertest-ийн `describe/test` бүтэц, setup/teardown логик, assertion жишээнүүдийг
AI хурдан гаргасан. Test-driven workflow-д scaffold хурдан байх нь чухал.

### Mermaid diagram
Архитектурын Mermaid diagram-ийг текстээс дүрслэх нь хэцүү. AI нь sequence diagram,
ERD, module diagram-ийг зөв syntax-аар нэн даруй гаргасан.

---

## 5. AI-аар удаан хийсэн зүйлс (Бэрхшээл)

### Context алдагдал
AI нь урт ярилцлагын дараа өмнөх шийдвэрүүдийг "мартдаг". Жишээ нь CommonJS ашиглана
гэж тохирсны дараа дахиад ES Module syntax ашигласан. Контекстыг давтан өгөх шаардлагатай болсон.

### Database тест тусгаарлалт
`process.env.DB_PATH = ':memory:'` тохиргоо хийсэн боловч AI нэг test suite-д нэгээс
олон `require('../src/database')` дуудлага хийсэн. Node.js module cache-ийн улмаас
бүгд нэг instance-г хуваалцаж, тест хоорондоо дата хутгасан. Энэ асуудлыг шийдэхэд
хэдэн iteration шаардлагатай болсон.

### Over-engineering саналууд
AI заримдаа жижиг проектод хэт нарийн шийдэл санал болгодог. Жишээ нь Redis-ийг
rate limiting-д ашиглах, JWT authentication нэмэх зэрэг — энэ проектод шаардлагагүй.
"Яг хэрэгтэй зүйлийг хий" гэж тодорхой зааварчилгаа өгөх шаардлагатай болсон.

---

## 6. Skill atrophy эрсдэлийг яаж зохицуулсан?

### "AI байхгүй" цаг гаргасан уу?

Тийм. Дараах зүйлсийг AI-гүйгээр хийсэн:
- **Database schema** — Өөрөө эхлээд `urls` table-ийн талбаруудыг тодорхойлсон, дараа нь AI-тай харьцуулсан
- **Error handling логик** — `try/catch` болон HTTP status code-уудыг өөрөө шийдсэн
- **Frontend JS** — Fetch API ашиглах логикийг өөрөө бичсэн, AI зөвхөн шалгасан

### Ойлголт баталгаажуулах арга
Code оруулсны дараа мөр бүрийг тайлбарлаж чаддаг эсэхийг шалгасан:
- `db.pragma('journal_mode = WAL')` — WAL mode гэж юу вэ, яагаад ашиглав?
- `nanoid(6)` — 6 тэмдэгтийн олон янзын хослол хэд вэ? (64^6 ≈ 68 тэрбум)
- Rate limit `windowMs`, `max` параметрүүдийг тохируулах шалтгаан

### Шалгалтад бэлтгэл
"Хэрэв шалгалт өнөөдөр болбол" гэсэн асуултыг өөртөө байнга тавьсан.
Мэдэхгүй зүйл олдвол AI-гүйгээр ойлгох оролдлого хийсэн.

---

**Дүгнэлт:** AI нь scaffold, boilerplate, syntax жишээнүүдэд маш хэрэгтэй хэрэгсэл.
Гэхдээ security validation, test isolation, project-specific context-д хүний шалгалт
зайлшгүй шаардлагатай. "Verify, don't trust" зарчим практикт маш чухал байсан.
