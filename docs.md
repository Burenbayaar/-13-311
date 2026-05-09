# /docs — Documentation Generator

Энэ функц/модулийн JSDoc болон README хэсэг үүсгэ.

## JSDoc формат
```js
/**
 * [Функцийн тайлбар — нэг өгүүлбэр]
 *
 * @param {type} paramName - Параметрийн тайлбар
 * @param {type} [optionalParam] - Заавал биш параметр
 * @returns {type} Буцаах утгын тайлбар
 * @throws {Error} Хэзээ алдаа гарах вэ
 *
 * @example
 * const result = myFunction('input');
 * // => { success: true, data: ... }
 */
```

## README хэсэг формат
```markdown
## FunctionName / Endpoint

Товч тайлбар.

### Parameters / Request Body
| Нэр | Төрөл | Шаардлага | Тайлбар |
|-----|-------|-----------|---------|
| url | string | Тийм | Богиносгох URL |

### Returns / Response
```json
{ "success": true, "data": { ... } }
```

### Example
```bash
curl -X POST ...
```
```

## Шаардлага
- Монгол болон Англи холимог бичихгүй — нэг хэл дагана
- Жишээ код заавал байх
- Type мэдэгдэл бүрэн байх
