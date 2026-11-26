/**
 * AI Service - خدمة حلول الذكاء الاصطناعي
 * ينفّذ عمليات إرسال طلبات الذكاء الاصطناعي من solutions.html
 * يدعم إرفاق ملفات وتصاميم توضيحية للفكرة سحابياً
 */

import { apiRequest } from './api/httpClient.js';
import { ENDPOINTS } from './api/endpoints.js';

export const aiService = {
  /**
   * إرسال طلب حل ذكاء اصطناعي للمراجعة مع الملفات المرفقة
   * @param {object} data - بيانات الطلب { idea, phone }
   * @param {File[]} files - الملفات المرفقة (اختياري)
   * @returns {Promise<object>}
   */
  async submitAIRequest(data, files = []) {
    const formData = new FormData();
    formData.append('idea', data.idea);
    formData.append('phone', data.phone);

    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        formData.append('files', files[i]);
      }
    }

    return await apiRequest(ENDPOINTS.AI_REQUESTS, {
      method: 'POST',
      body: formData,
    });
  },
};
