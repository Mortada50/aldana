/**
 * src/middleware/errorHandler.js
 * معالجة الأخطاء المركزية
 */

/**
 * 404 — المسار غير موجود
 */
const notFound = (req, res, _next) => {
  res.status(404).json({
    success: false,
    message: `المسار غير موجود: ${req.method} ${req.originalUrl}`,
  });
};

/**
 * معالج الأخطاء العام
 */
const errorHandler = (err, _req, res, _next) => {
  console.error('[Error]', err.message);

  // أخطاء Multer
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ success: false, message: 'حجم الملف تجاوز الحد المسموح به (10 MB)' });
  }
  if (err.code === 'LIMIT_FILE_COUNT') {
    return res.status(413).json({ success: false, message: 'تجاوزت الحد المسموح به من الملفات (10 ملفات)' });
  }
  if (err.message && err.message.includes('نوع الملف')) {
    return res.status(400).json({ success: false, message: err.message });
  }

  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'حدث خطأ داخلي في الخادم',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = { notFound, errorHandler };
