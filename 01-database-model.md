# AI Session 01 — URL Model & Database

**Огноо:** 2025-01-16  
**Хэрэгсэл:** Claude (Anthropic)  
**Зорилго:** Database schema болон urlModel.js үүсгэх

## Асуусан зүйл
> "SQLite-д URL shortener-ийн schema яаж дизайн хийх вэ? better-sqlite3 ашиглан CRUD функцүүдийг үүсгэхэд тусал."

## AI-ийн гаргасан зүйл (товчилсон)
```sql
CREATE TABLE urls (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  short_code TEXT NOT NULL UNIQUE,
  long_url TEXT NOT NULL,
  clicks INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  expires_at TEXT
);
```

CRUD функцүүд:
- `createUrl(longUrl, expiresAt)` — nanoid ашиглан 6 тэмдэгтийн код үүсгэнэ
- `findByCode(code)` — SELECT by short_code
- `incrementClicks(code)` — UPDATE clicks + 1
- `getAllUrls()` — ORDER BY created_at DESC
- `deleteUrl(code)` — DELETE, changes тоогоор амжилт шалгана

## Миний хийсэн зүйл
- Schema-г зөвлөмжийн дагуу авсан
- Collision retry логик (`while` давталт) өөрөө нэмсэн
- `isExpired()` helper функцийг тусдаа гаргаж авсан — AI нэг функцэд хольж байсан

## Hallucination анзаарсан
AI `nanoid` v4-ийн import syntax ашигласан (`import { nanoid } from 'nanoid'`) гэхдээ
манай project CommonJS ашигладаг. Шалгаад `const { nanoid } = require('nanoid')` болгон засав.

## Үр дүн
urlModel.js амжилттай ажиллаж байна. Тест бүгд pass болсон.
