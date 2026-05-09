const MAX_URL_LENGTH = 2048;

/**
 * Validate URL format and length
 */
function validateUrl(req, res, next) {
  const { url } = req.body;

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ success: false, error: 'URL шаардлагатай' });
  }

  const trimmed = url.trim();

  if (trimmed.length === 0) {
    return res.status(400).json({ success: false, error: 'URL хоосон байж болохгүй' });
  }

  if (trimmed.length > MAX_URL_LENGTH) {
    return res.status(400).json({
      success: false,
      error: `URL хэт урт байна (дээд тал нь ${MAX_URL_LENGTH} тэмдэгт)`,
    });
  }

  // Must start with http:// or https://
  try {
    const parsed = new URL(trimmed);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return res.status(400).json({
        success: false,
        error: 'URL нь http:// эсвэл https:// -ээр эхлэх ёстой',
      });
    }
  } catch {
    return res.status(400).json({ success: false, error: 'URL формат буруу байна' });
  }

  // Sanitize: store trimmed version
  req.body.url = trimmed;
  next();
}

/**
 * Validate short code param (alphanumeric + URL-safe chars)
 */
function validateCode(req, res, next) {
  const { code } = req.params;
  if (!code || !/^[A-Za-z0-9_-]{3,20}$/.test(code)) {
    return res.status(400).json({ success: false, error: 'Код формат буруу байна' });
  }
  next();
}

module.exports = { validateUrl, validateCode };
