/**
 * src/services/adminAuthService.js
 * خدمة مصادقة الأدمن وإدارة الجلسات
 */
import { apiRequest } from './api/httpClient';
import { ENDPOINTS } from './api/endpoints';

const TOKEN_KEY = 'aldana_admin_token';
const ADMIN_KEY = 'aldana_admin_info';

export const adminAuthService = {
  /**
   * تسجيل دخول الأدمن
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    const res = await apiRequest(ENDPOINTS.ADMIN_LOGIN, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (res.token) {
      localStorage.setItem(TOKEN_KEY, res.token);
      localStorage.setItem(ADMIN_KEY, JSON.stringify(res.admin));
    }

    return res;
  },

  /**
   * تسجيل خروج الأدمن
   */
  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_KEY);
  },

  /**
   * الحصول على التوكن المخزن
   */
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  /**
   * الحصول على بيانات الأدمن المخزنة
   */
  getStoredAdmin() {
    try {
      const data = localStorage.getItem(ADMIN_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  /**
   * هل الأدمن مسجل الدخول حالياً
   */
  isAuthenticated() {
    return !!this.getToken();
  },

  /**
   * التحقق من صلاحية التوكن مع الخادم
   */
  async verifySession() {
    if (!this.getToken()) return null;
    try {
      const res = await apiRequest(ENDPOINTS.ADMIN_ME, { method: 'GET' });
      return res.admin;
    } catch {
      this.logout();
      return null;
    }
  },
};
