/**
 * src/services/adminDashboardService.js
 * خدمات استدعاء إحصائيات وبيانات لوحة تحكم الأدمن
 */
import { apiRequest } from './api/httpClient';
import { ENDPOINTS } from './api/endpoints';

export const getDashboardStats = async () => {
  return await apiRequest(ENDPOINTS.ADMIN_STATS, {
    method: 'GET',
  });
};
