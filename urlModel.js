const db = require('../database');
const { nanoid } = require('nanoid');

const CODE_LENGTH = 6;

/**
 * Create a new short URL
 * @param {string} longUrl - The original URL
 * @param {string|null} expiresAt - ISO date string or null
 * @returns {{ shortCode, longUrl, clicks, createdAt, expiresAt }}
 */
function createUrl(longUrl, expiresAt = null) {
  let shortCode;
  let attempts = 0;

  // Retry if collision (extremely rare)
  while (attempts < 5) {
    shortCode = nanoid(CODE_LENGTH);
    const existing = db.prepare('SELECT id FROM urls WHERE short_code = ?').get(shortCode);
    if (!existing) break;
    attempts++;
  }

  const stmt = db.prepare(
    'INSERT INTO urls (short_code, long_url, expires_at) VALUES (?, ?, ?)'
  );
  stmt.run(shortCode, longUrl, expiresAt);

  return findByCode(shortCode);
}

/**
 * Find URL by short code
 * @param {string} code
 * @returns {object|null}
 */
function findByCode(code) {
  const row = db.prepare(
    'SELECT short_code, long_url, clicks, created_at, expires_at FROM urls WHERE short_code = ?'
  ).get(code);

  if (!row) return null;

  return {
    shortCode: row.short_code,
    longUrl: row.long_url,
    clicks: row.clicks,
    createdAt: row.created_at,
    expiresAt: row.expires_at || null,
  };
}

/**
 * Check if a URL is expired
 * @param {object} urlRecord
 * @returns {boolean}
 */
function isExpired(urlRecord) {
  if (!urlRecord.expiresAt) return false;
  return new Date(urlRecord.expiresAt) < new Date();
}

/**
 * Increment click count
 * @param {string} code
 */
function incrementClicks(code) {
  db.prepare('UPDATE urls SET clicks = clicks + 1 WHERE short_code = ?').run(code);
}

/**
 * Get all URLs (newest first)
 * @returns {Array}
 */
function getAllUrls() {
  const rows = db.prepare(
    'SELECT short_code, long_url, clicks, created_at, expires_at FROM urls ORDER BY created_at DESC'
  ).all();

  return rows.map(row => ({
    shortCode: row.short_code,
    longUrl: row.long_url,
    clicks: row.clicks,
    createdAt: row.created_at,
    expiresAt: row.expires_at || null,
  }));
}

/**
 * Delete URL by short code
 * @param {string} code
 * @returns {boolean} true if deleted
 */
function deleteUrl(code) {
  const result = db.prepare('DELETE FROM urls WHERE short_code = ?').run(code);
  return result.changes > 0;
}

module.exports = { createUrl, findByCode, isExpired, incrementClicks, getAllUrls, deleteUrl };
