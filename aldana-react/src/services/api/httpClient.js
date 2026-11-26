/**
 * HTTP Client مركزي لربط API
 * يدعم إرسال JSON و FormData وتمرير توكن الأدمن تلقائياً
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

/**
 * دالة مركزية لإرسال طلبات API
 * @param {string} endpoint - مسار الـ endpoint
 * @param {RequestInit} options - خيارات fetch
 * @returns {Promise<any>}
 */
export async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

  const defaultHeaders = {
    'Accept': 'application/json',
  };

  // في حالة FormData نترك المتصفح يحدد Content-Type مع boundary تلقائياً
  if (!isFormData) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

  // إضافة توكن مصادقة الأدمن تلقائياً إذا وُجد
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('aldana_admin_token') : null;
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  let response;
  try {
    response = await fetch(url, config);
  } catch (err) {
    console.error('[API Fetch Error]', err);
    throw new Error('تعذر الاتصال بالخادم. يرجى التأكد من تشغيل خادم الـ Backend على المنفذ 5000.');
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg =
      errorData.message ||
      (errorData.errors && errorData.errors.map((e) => e.msg).join('، ')) ||
      `خطأ في الخادم (${response.status})`;
    throw new Error(errorMsg);
  }

  return response.json();
}
