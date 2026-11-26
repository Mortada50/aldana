/**
 * src/middleware/auth.js
 * التحقق من توثيق وصلاحيات الأدمن عبر JWT
 */
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'aldana_default_jwt_secret_fallback';

const verifyAdminToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: 'لم يتم العثور على رمز التفويض، يرجى تسجيل الدخول كأدمن',
    });
  }

  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : authHeader.trim();

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'رمز التفويض غير متوفر أو غير مكتمل',
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    console.warn('[Auth] Token verification failed:', err.message);
    return res.status(401).json({
      success: false,
      message: 'انتهت صلاحية جلسة الأدمن، يرجى تسجيل الدخول مجدداً',
    });
  }
};

module.exports = {
  verifyAdminToken,
};
