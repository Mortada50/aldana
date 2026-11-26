/**
 * API Endpoints
 * توثيق جميع مسارات الـ API
 */
export const ENDPOINTS = {
  // باقات الموقع والتسعير العام
  PACKAGES: '/api/packages',

  // طلبات المواقع (booking.html)
  ORDERS: '/api/orders',

  // طلبات التطبيقات (start.html)
  APPLICATIONS: '/api/applications',

  // طلبات حلول الذكاء الاصطناعي (solutions.html)
  AI_REQUESTS: '/api/ai-requests',

  // لوحة تحكم الأدمن
  ADMIN_LOGIN: '/api/admin/login',
  ADMIN_ME: '/api/admin/me',
  ADMIN_STATS: '/api/admin/stats',

  // إدارة الطلبات التفصيلية
  ADMIN_ORDERS: '/api/admin/orders',
  ADMIN_ORDER_STATUS: (id) => `/api/admin/orders/${id}/status`,
  ADMIN_ORDER_DELETE: (id) => `/api/admin/orders/${id}`,

  ADMIN_APPLICATIONS: '/api/admin/applications',
  ADMIN_APPLICATION_STATUS: (id) => `/api/admin/applications/${id}/status`,
  ADMIN_APPLICATION_DELETE: (id) => `/api/admin/applications/${id}`,

  ADMIN_AI_REQUESTS: '/api/admin/ai-requests',
  ADMIN_AI_REQUEST_STATUS: (id) => `/api/admin/ai-requests/${id}/status`,
  ADMIN_AI_REQUEST_DELETE: (id) => `/api/admin/ai-requests/${id}`,

  // التخزين السحابي والتصدير
  ADMIN_STORAGE_FILES: '/api/admin/storage/files',
  ADMIN_STORAGE_DELETE: '/api/admin/storage/files',
  ADMIN_EXPORT: (type) => `/api/admin/export/${type}`,

  // إدارة الباقات والتسعير والكوبونات
  ADMIN_PACKAGES: '/api/admin/packages',
  ADMIN_PACKAGE_UPDATE: (id) => `/api/admin/packages/${id}`,
  ADMIN_COUPON_UPDATE: '/api/admin/packages/coupon',
};
