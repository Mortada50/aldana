// دوال التحقق من المدخلات - مستخرجة من المشروع الأصلي

/**
 * التحقق من صحة البريد الإلكتروني
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/**
 * التحقق من صحة رقم الجوال السعودي
 * المصدر: solutions.html pattern="05[0-9]{8}"
 * @param {string} phone
 * @returns {boolean}
 */
export function isValidSaudiPhone(phone) {
  return /^05[0-9]{8}$/.test(phone);
}

/**
 * التحقق من أن الحقل غير فارغ
 * @param {string} value
 * @returns {boolean}
 */
export function isNotEmpty(value) {
  return value && value.trim().length > 0;
}

/**
 * التحقق من أن النص أطول من حد أدنى
 * @param {string} value
 * @param {number} minLength
 * @returns {boolean}
 */
export function isMinLength(value, minLength) {
  return value && value.trim().length >= minLength;
}

/**
 * التحقق من صحة بيانات نموذج الحجز (booking.html)
 * @param {object} data
 * @returns {{ valid: boolean, message: string }}
 */
export function validateBookingForm(data) {
  const { name, phone, email, business, type, details } = data;

  if (!isNotEmpty(name) || !isNotEmpty(phone) || !isNotEmpty(email) ||
      !isNotEmpty(business) || !isNotEmpty(type) || !isNotEmpty(details)) {
    return { valid: false, message: 'فضلاً أكمل جميع البيانات المطلوبة.' };
  }

  return { valid: true, message: '' };
}

/**
 * التحقق من صحة بيانات المرحلة الأولى في start.html
 * @param {object} data
 * @returns {{ valid: boolean, message: string }}
 */
export function validateStartStep1(data) {
  const { name, phone, email, appName, idea } = data;

  const required = [
    { value: name, label: 'الاسم' },
    { value: phone, label: 'رقم الجوال' },
    { value: email, label: 'البريد الإلكتروني' },
    { value: appName, label: 'اسم التطبيق' },
    { value: idea, label: 'فكرة التطبيق' },
  ];

  for (const field of required) {
    if (!isNotEmpty(field.value)) {
      return { valid: false, message: 'فضلاً أكمل جميع البيانات المطلوبة.' };
    }
  }

  if (!isValidEmail(email)) {
    return { valid: false, message: 'فضلاً أدخل بريدًا إلكترونيًا صحيحًا، مثل: example@gmail.com' };
  }

  return { valid: true, message: '' };
}

/**
 * التحقق من صحة نموذج AI Solutions (solutions.html)
 * @param {string} idea
 * @param {string} phone
 * @returns {{ valid: boolean, message: string, color: string }}
 */
export function validateAIForm(idea, phone) {
  if (!isMinLength(idea, 3)) {
    return { valid: false, message: 'يرجى كتابة فكرتك بشكل أوضح (3 أحرف على الأقل).', color: '#ff8585' };
  }

  const cleaned = (phone || '').replace(/[\s-]/g, '').replace(/^(\+966|00966|966)/, '0');
  if (!isValidSaudiPhone(cleaned)) {
    return { valid: false, message: 'يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05 (مثال: 0512345678).', color: '#ff8585' };
  }

  return {
    valid: true,
    message: '',
    color: '#82d3e2'
  };
}
