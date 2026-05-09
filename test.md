# /test — Test Generation

Энэ функц/модулийн unit тест үүсгэ.

## Testing Pyramid дагуу
1. **Unit tests** — функц тус бүрийг тусад нь тестл
2. **Integration tests** — API endpoint-уудыг Supertest-ээр тестл
3. **Edge cases** — хил хязгаарын нөхцөлүүд

## Заавал тусгах edge case-үүд
- Хоосон оролт (null, undefined, '')
- Хамгийн урт/богино утга
- Буруу формат
- Давхардсан өгөгдөл
- Байхгүй resource (404 нөхцөл)
- Хугацаа дууссан нөхцөл

## Jest формат дагуу
```js
describe('FunctionName', () => {
  test('юу хийх ёстой вэ (happy path)', () => { ... });
  test('edge case тайлбар', () => { ... });
});
```

## Шаардлага
- Тест бүр нэг зүйл шалгана (single assertion)
- Mock ашиглавал тайлбарла
- Test нэр нь Монгол хэлээр ойлгомжтой байх
- `expect()` assertion заавал байх
