/**
 * src/middleware/upload.js
 * إعداد رفع الملفات باستخدام Multer وتخزينها بالذاكرة المؤقتة للرفع السحابي
 */
const multer = require('multer');

// استخدام memoryStorage للاحتفاظ بالملف في الذاكرة ومباشرة رفعه إلى Supabase Storage
const storage = multer.memoryStorage();

/** أنواع الملفات المسموح بها */
const ALLOWED_TYPES = [
  'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/zip',
  'application/x-zip-compressed',
  'application/x-rar-compressed',
  'application/vnd.rar',
  'application/octet-stream',
  'text/plain',
];

/** الحجم الأقصى: 20 MB لكل ملف */
const MAX_SIZE = 20 * 1024 * 1024;

const fileFilter = (_req, file, cb) => {
  if (ALLOWED_TYPES.includes(file.mimetype) || file.originalname.match(/\.(jpg|jpeg|png|gif|webp|svg|pdf|doc|docx|xls|xlsx|zip|rar|txt)$/i)) {
    cb(null, true);
  } else {
    cb(new Error(`نوع الملف غير مدعوم: ${file.originalname}`), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_SIZE, files: 10 },
});

module.exports = upload;
