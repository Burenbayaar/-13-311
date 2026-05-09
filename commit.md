# /commit — Conventional Commit Message Generator

Staged changes-ийг харж, Conventional Commits форматаар commit message үүсгэ.

## Формат
```
<type>(<scope>): <description>

[body — optional]

[footer — optional]
Co-Authored-By: Claude <noreply@anthropic.com>
```

## Type сонголт
| Type | Хэзээ |
|------|-------|
| `feat` | Шинэ feature нэмсэн |
| `fix` | Алдаа зассан |
| `docs` | Зөвхөн документ өөрчилсөн |
| `test` | Тест нэмсэн/өөрчилсөн |
| `refactor` | Функцлал өөрчлөгдөөгүй, код цэвэрлэсэн |
| `chore` | Тохиргоо, dependencies өөрчилсөн |
| `style` | Formatting, цэг таслал |

## Дүрэм
- Description: 72 тэмдэгтээс хэтрэхгүй
- Imperitive mood: "add feature" (биш "added feature")
- AI тусалсан бол footer-т `Co-Authored-By: Claude <noreply@anthropic.com>` нэм
- Scope: утга бүхий файл/модулийн нэр (жш: `urlModel`, `validator`, `api`)

## Жишээ
```
feat(api): add URL expiration support

Users can now set an expiry date when shortening URLs.
Expired URLs return 410 Gone instead of redirecting.

Co-Authored-By: Claude <noreply@anthropic.com>
```
