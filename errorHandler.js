/**
 * Central error handler — prevents internal stack traces from leaking to client
 */
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  // Log internally
  console.error('[ERROR]', err.message);

  // Never send stack trace to client
  const statusCode = err.status || err.statusCode || 500;
  const message = statusCode < 500 ? err.message : 'Серверийн алдаа гарлаа';

  res.status(statusCode).json({ success: false, error: message });
}

module.exports = errorHandler;
