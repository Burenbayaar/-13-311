# /security — OWASP Top 10 Security Audit

Кодыг OWASP Top 10 (2021) жагсаалтын дагуу шалга.

## Шалгах жагсаалт

### A01: Broken Access Control
- Хэрэглэгч зөвшөөрөлгүй нөөцөд хандаж болох уу?
- Admin endpoint нийтэд нээлттэй байна уу?

### A02: Cryptographic Failures
- Нууц мэдээлэл (API key, password) plaintext хадгалагдаж байна уу?
- HTTPS ашиглагдаж байна уу?

### A03: Injection
- SQL query-д user input шууд оролцуулсан уу? (parameterized query ашиглаагүй бол)
- `eval()`, `exec()` ашигласан уу?

### A04: Insecure Design
- Rate limiting хэрэгжсэн үү?
- Short code нь predict хийж болохуйц sequential байна уу?

### A05: Security Misconfiguration
- Default credentials байна уу?
- Error message-д stack trace задарч байна уу?
- CORS бүх origin-г зөвшөөрч байна уу? (`*`)

### A06: Vulnerable Components
- `npm audit` ажиллуулаад vulnerability байна уу?

### A07: Auth Failures
- Brute force халдлагаас хамгаалсан уу?

### A08: Data Integrity
- Гаднаас ирсэн URL validate хийгдсэн үү?
- `javascript:` эсвэл `data:` URL-ийг блоклосон уу?

## Output
Асуудал олдвол: **[OWASP код] Тайлбар → Засварын зөвлөмж**
Асуудал олдоогүй бол: ✅ гэж тэмдэглэ
