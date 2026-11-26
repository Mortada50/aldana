/**
 * src/middleware/validators.js
 * قواعد التحقق من صحة البيانات باستخدام express-validator
 */
const { body, validationResult } = require('express-validator');

// ======================================================
// مساعد: إرجاع أخطاء التحقق
// ======================================================
const validate = (validations) => async (req, res, next) => {
  await Promise.all(validations.map((v) => v.run(req)));
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ success: false, errors: errors.array() });
  }
  next();
};

// ======================================================
// تنظيف والتحقق من رقم الجوال
// يقبل: 05xxxxxxxx أو +9665xxxxxxxx أو 009665xxxxxxxx مع إزالة المسافات
// ======================================================
const saudiPhone = (field) =>
  body(field)
    .trim()
    .notEmpty().withMessage('رقم الجوال مطلوب')
    .customSanitizer((val) => {
      if (typeof val !== 'string') return val;
      // إزالة أي مسافات أو شرطات
      let cleaned = val.replace(/[\s-]/g, '');
      // استبدال مقدمة الدولة بـ 0
      cleaned = cleaned.replace(/^(\+966|00966|966)/, '0');
      return cleaned;
    })
    .matches(/^05[0-9]{8}$/).withMessage('رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام (مثال: 0512345678)');

// ======================================================
// 1. تحقق طلب حجز الموقع (POST /api/orders)
// ======================================================
const validateOrder = validate([
  body('name').trim().notEmpty().withMessage('الاسم مطلوب').isLength({ max: 100 }),
  body('email').trim().notEmpty().withMessage('البريد الإلكتروني مطلوب').isEmail().withMessage('صيغة البريد الإلكتروني غير صحيحة'),
  saudiPhone('phone'),
  body('packageName').trim().notEmpty().withMessage('اسم الباقة مطلوب'),
  body('amount')
    .optional()
    .isNumeric().withMessage('المبلغ يجب أن يكون رقماً')
    .isFloat({ min: 0 }).withMessage('المبلغ يجب أن يكون موجباً'),
]);

// ======================================================
// 2. تحقق طلب مشروع تطبيق (POST /api/applications)
// ======================================================
const validateApplication = validate([
  body('name').trim().notEmpty().withMessage('الاسم مطلوب').isLength({ max: 100 }),
  saudiPhone('phone'),
  body('email').trim().notEmpty().withMessage('البريد الإلكتروني مطلوب').isEmail().withMessage('صيغة البريد الإلكتروني غير صحيحة'),
  body('appName').trim().notEmpty().withMessage('اسم التطبيق مطلوب').isLength({ max: 100 }),
  body('idea').trim().notEmpty().withMessage('فكرة التطبيق مطلوبة').isLength({ min: 3, max: 5000 }).withMessage('فكرة التطبيق يجب ألا تقل عن 3 أحرف'),
  body('paymentPlan').optional().isIn(['full', 'half']).withMessage('خطة الدفع غير صحيحة'),
  body('amount').optional().isNumeric().withMessage('المبلغ يجب أن يكون رقماً'),
]);

// ======================================================
// 3. تحقق طلب حل ذكاء اصطناعي (POST /api/ai-requests)
// ======================================================
const validateAIRequest = validate([
  body('idea').trim().notEmpty().withMessage('الفكرة مطلوبة').isLength({ min: 3, max: 5000 }).withMessage('الفكرة يجب ألا تقل عن 3 أحرف'),
  saudiPhone('phone'),
]);

module.exports = { validateOrder, validateApplication, validateAIRequest };
