# AI Session 02 — Middleware & Validation

**Огноо:** 2025-01-17  
**Хэрэгсэл:** Claude (Anthropic)  
**Зорилго:** Input validation болон rate limiting middleware үүсгэх

## Асуусан зүйл
> "Express middleware-ээр URL validation хэрхэн хийх вэ? javascript: болон data: protocol-ийг блоклох хэрэгтэй."

## AI-ийн гаргасан зүйл (товчилсон)
```js
// AI санал болгосон анхны хувилбар
function validateUrl(req, res, next) {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL required' });
  
  // AI-ийн regex шалгалт — буруу байсан!
  const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
  if (!urlRegex.test(url)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }
  next();
}
```

## Асуудал олдсон
AI-ийн regex нь:
1. `http://localhost:3000` зэрэг localhost URL-ийг reject хийж байсан
2. `javascript:alert(1)` зэрэг XSS URL-ийг **зөвшөөрч байсан** — аюул!
3. URL параметрүүд (`?q=test`) бүтэлгүйтэж байсан

## Миний засвар
AI-ийн regex-ийг хаяж, built-in `new URL()` constructor ашигласан:
```js
try {
  const parsed = new URL(trimmed);
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    return res.status(400).json({ error: '...' });
  }
} catch { /* invalid URL */ }
```

Энэ нь:
- `javascript:`, `data:`, `ftp:` автоматаар блоклоно
- Browser стандартаар validate хийнэ
- Regex алдаа байхгүй

## Үр дүн
Validator middleware хамгийн найдвартай аргаар хэрэгжсэн.
AI-ийн аюулгүй байдлын алдааг /review командаар олж засав.
