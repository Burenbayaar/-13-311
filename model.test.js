process.env.DB_PATH = ':memory:';

const { createUrl, findByCode, isExpired, incrementClicks, getAllUrls, deleteUrl } = require('../src/models/urlModel');

describe('urlModel — createUrl()', () => {
  test('URL үүсгэхэд 6 тэмдэгтийн код гарна', () => {
    const record = createUrl('https://example.com');
    expect(record.shortCode).toHaveLength(6);
    expect(record.longUrl).toBe('https://example.com');
    expect(record.clicks).toBe(0);
  });

  test('Өөр өөр URL-д өөр өөр код үүснэ', () => {
    const a = createUrl('https://a.com');
    const b = createUrl('https://b.com');
    expect(a.shortCode).not.toBe(b.shortCode);
  });
});

describe('urlModel — findByCode()', () => {
  test('Байгаа код олдоно', () => {
    const created = createUrl('https://find-test.com');
    const found = findByCode(created.shortCode);
    expect(found).not.toBeNull();
    expect(found.longUrl).toBe('https://find-test.com');
  });

  test('Байхгүй код null буцаана', () => {
    const result = findByCode('zzz000');
    expect(result).toBeNull();
  });
});

describe('urlModel — isExpired()', () => {
  test('Хугацаагүй URL дуусаагүй', () => {
    const r = createUrl('https://no-expiry.com');
    expect(isExpired(r)).toBe(false);
  });

  test('Ирээдүйн хугацаатай URL дуусаагүй', () => {
    const r = createUrl('https://future.com', '2099-01-01T00:00:00');
    expect(isExpired(r)).toBe(false);
  });

  test('Өнгөрсөн хугацаатай URL дууссан', () => {
    const r = createUrl('https://past.com', '2000-01-01T00:00:00');
    expect(isExpired(r)).toBe(true);
  });
});

describe('urlModel — incrementClicks()', () => {
  test('Click тоо нэмэгдэнэ', () => {
    const r = createUrl('https://click-test.com');
    incrementClicks(r.shortCode);
    incrementClicks(r.shortCode);
    const updated = findByCode(r.shortCode);
    expect(updated.clicks).toBe(2);
  });
});

describe('urlModel — getAllUrls()', () => {
  test('Array буцаана', () => {
    const all = getAllUrls();
    expect(Array.isArray(all)).toBe(true);
  });
});

describe('urlModel — deleteUrl()', () => {
  test('URL устгах — true буцаана', () => {
    const r = createUrl('https://delete-test.com');
    const result = deleteUrl(r.shortCode);
    expect(result).toBe(true);
    expect(findByCode(r.shortCode)).toBeNull();
  });

  test('Байхгүй URL устгах — false буцаана', () => {
    const result = deleteUrl('notfound');
    expect(result).toBe(false);
  });
});
