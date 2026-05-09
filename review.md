# /review — Security & Robustness Review

Энэ файлд байгаа кодыг дараах шалгуурын дагуу шалга:

## Security (OWASP Top 10)
- [ ] A01 Broken Access Control — зөвшөөрөлгүй хандалт байна уу?
- [ ] A02 Cryptographic Failures — нууц мэдээлэл задарч байна уу?
- [ ] A03 Injection — SQL/Command injection боломж байна уу?
- [ ] A04 Insecure Design — архитектурын аюулгүй байдлын алдаа байна уу?
- [ ] A05 Security Misconfiguration — алдаатай тохиргоо байна уу?
- [ ] A07 Identification Failures — authentication/validation дутуу байна уу?
- [ ] A08 Software & Data Integrity — гадны санаас ирсэн өгөгдөл validate хийгдсэн үү?

## Robustness
- [ ] Input validation бүрэн үү?
- [ ] Error handling бүх замд байна уу?
- [ ] Edge case-үүд (null, undefined, хоосон string) зохицуулагдсан уу?
- [ ] Rate limiting хэрэгжсэн үү?
- [ ] Stack trace клиентэд задрахгүй байна уу?

## Output Format
Олдсон асуудал бүрийг:
1. **Ангилал** (Security/Robustness)
2. **Байршил** (файл + мөр)
3. **Тайлбар** (яагаад асуудал вэ)
4. **Засвар** (яаж засах вэ)

гэсэн бүтцээр тайлагна.
