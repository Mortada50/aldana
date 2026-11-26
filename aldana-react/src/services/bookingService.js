/**
 * Booking Service - خدمة حجز المواقع
 * ينفّذ عمليات حجز المواقع من booking.html
 * يدعم رفع الملفات والتصاميم مباشرة إلى الخادم والسحابة
 */

import { apiRequest } from './api/httpClient.js';
import { ENDPOINTS } from './api/endpoints.js';

export const bookingService = {
  /**
   * إنشاء طلب حجز جديد مع الملفات المرفقة
   * @param {object} data - بيانات الطلب
   * @param {File[]} files - الملفات المرفقة
   * @returns {Promise<object>}
   */
  async createBooking(data, files = []) {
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

    return await apiRequest(ENDPOINTS.ORDERS, {
      method: 'POST',
      body: formData,
    });
  },
};
