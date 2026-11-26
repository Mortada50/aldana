/**
 * Application Service - خدمة طلبات التطبيقات
 * ينفّذ عمليات بدء مشاريع التطبيقات من start.html
 * يدعم رفع الملفات والتصاميم مباشرة إلى الخادم والسحابة
 */

import { apiRequest } from './api/httpClient.js';
import { ENDPOINTS } from './api/endpoints.js';

export const applicationService = {
  /**
   * إنشاء طلب تطبيق جديد مع الملفات المرفقة
   * @param {object} data - بيانات الطلب
   * @param {File[]} files - الملفات والتصاميم المرفقة
   * @returns {Promise<{ orderNumber: string }>}
   */
  async createApplication(data, files = []) {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      const val = data[key];
      if (val !== undefined && val !== null) {
        if (Array.isArray(val) || typeof val === 'object') {
          formData.append(key, JSON.stringify(val));
        } else {
          formData.append(key, String(val));
        }
      }
    });

    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        formData.append('files', files[i]);
      }
    }

    return await apiRequest(ENDPOINTS.APPLICATIONS, {
      method: 'POST',
      body: formData,
    });
  },
};
