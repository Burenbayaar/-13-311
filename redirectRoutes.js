const express = require('express');
const router = express.Router();
const { findByCode, isExpired, incrementClicks } = require('../models/urlModel');
const { validateCode } = require('../middleware/validator');

/**
 * GET /:code
 * Redirect to original URL based on short code
 */
router.get('/:code', validateCode, (req, res, next) => {
  try {
    const record = findByCode(req.params.code);

    if (!record) {
      return res.status(404).json({ success: false, error: 'URL олдсонгүй' });
    }

    if (isExpired(record)) {
      return res.status(410).json({ success: false, error: 'URL-ийн хугацаа дуусчээ' });
    }

    incrementClicks(req.params.code);
    res.redirect(302, record.longUrl);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
