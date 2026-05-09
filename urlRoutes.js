const express = require('express');
const router = express.Router();
const { createUrl, findByCode, getAllUrls, deleteUrl } = require('../models/urlModel');
const { validateUrl, validateCode } = require('../middleware/validator');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

/**
 * POST /api/shorten
 * Body: { url: string, expiresAt?: string }
 * Shorten a long URL
 */
router.post('/shorten', validateUrl, (req, res, next) => {
  try {
    const { url, expiresAt } = req.body;
    const record = createUrl(url, expiresAt || null);

    res.status(201).json({
      success: true,
      data: {
        shortUrl: `${BASE_URL}/${record.shortCode}`,
        code: record.shortCode,
        longUrl: record.longUrl,
        clicks: record.clicks,
        createdAt: record.createdAt,
        expiresAt: record.expiresAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/urls
 * List all shortened URLs
 */
router.get('/urls', (req, res, next) => {
  try {
    const urls = getAllUrls();
    res.json({
      success: true,
      data: urls.map(u => ({
        ...u,
        shortUrl: `${BASE_URL}/${u.shortCode}`,
      })),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/stats/:code
 * Get click stats for a short code
 */
router.get('/stats/:code', validateCode, (req, res, next) => {
  try {
    const record = findByCode(req.params.code);
    if (!record) {
      return res.status(404).json({ success: false, error: 'URL олдсонгүй' });
    }

    res.json({
      success: true,
      data: {
        shortUrl: `${BASE_URL}/${record.shortCode}`,
        longUrl: record.longUrl,
        clicks: record.clicks,
        createdAt: record.createdAt,
        expiresAt: record.expiresAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/urls/:code
 * Delete a shortened URL
 */
router.delete('/urls/:code', validateCode, (req, res, next) => {
  try {
    const deleted = deleteUrl(req.params.code);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'URL олдсонгүй' });
    }
    res.json({ success: true, data: { message: 'URL амжилттай устгагдлаа' } });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
