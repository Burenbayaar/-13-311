# ADR-002: URL Validation — Regex vs Built-in URL Constructor

## Status
Accepted

## Date
2025-01-17

## Context
URL богиносгох API-д хэрэглэгчийн оруулсан URL-ийг validate хийх шаардлагатай.
Хоёр арга харьцуулагдсан:

1. **Regular Expression** — custom regex pattern
2. **Built-in `new URL()` constructor** — browser/Node.js стандарт

AI анхны санал болгосон арга нь regex байсан гэхдээ тест хийхэд аюулгүй байдлын
асуудал илэрсэн тул шийдвэр дахин авах болсон.

## Problem
Regex-ийн анхны хувилбар (`/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})...$/`) нь:
- `javascript:alert(1)` URL-ийг зөвшөөрч байсан → XSS эрсдэл
- `localhost` URL-ийг reject хийж байсан → Development-д ажиллахгүй
- URL query string (`?key=value`) бүтэлгүйтэж байсан

## Decision
**`new URL()` constructor** ашиглах шийдвэр гаргасан.

```js
try {
  const parsed = new URL(trimmed);
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    return res.status(400).json({ error: 'http/https only' });
  }
} catch {
  return res.status(400).json({ error: 'Invalid URL format' });
}
```

## AI-тай ярилцлага (товчилсон)
> Би: "javascript:alert(1) URL нь танай regex-д pass болж байна. Яаж засах вэ?"
> AI: "Regex-ийг илүү нарийн болгож болно гэхдээ `new URL()` нь илүү найдвартай —
> WHATWG URL стандартыг дагадаг тул edge case бага байна."
> Би: "new URL()-г ашиглаад protocol whitelist хийх нь хангалттай юу?"
> AI: "Тийм. `javascript:`, `data:`, `ftp:` зэрэг бүгдийг автоматаар блоклоно."

## Rationale

### Regex-ийн давуу тал
- Хурдтай (no object creation)
- Custom rule хялбар нэмэх боломжтой

### Regex-ийн сул тал
- Буруу бичих магадлал өндөр (AI болон хүн алдаа гаргасан)
- URL стандартын бүх edge case-ийг авах туйлын хэцүү
- Security bypass эрсдэлтэй

### new URL()-ийн давуу тал
- WHATWG URL стандарт дагана — browser-тэй ижил зан үйл
- `javascript:`, `data:` автоматаар ялгана
- Localhost, IPv6, Unicode domain зөв handle хийнэ
- Код 5 мөр (regex 3+ мөрийн нарийн pattern)

### new URL()-ийн сул тал
- Regex-ээс бага зэрэг удаан (практикт мэдрэгдэхгүй)

## Consequences

### Эерэг
- XSS эрсдэл (OWASP A03, A08) буурсан
- Код уншихад хялбар болсон
- URL стандарттай нийцсэн

### Сөрөг
- Custom validation rule нэмэхэд `parsed` object-ийн property ашиглах шаардлагатай

## Lessons Learned
AI-ийн анхны санал нь үргэлж аюулгүй биш. Security-sensitive code-д AI-ийн
санал болгосон regex, validation logic-ийг заавал шалгах хэрэгтэй.
