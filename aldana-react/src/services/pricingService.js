/**
 * src/services/pricingService.js
 * خدمات جلب وتعديل الباقات والتسعير
 */
import { apiRequest } from './api/httpClient';
import { ENDPOINTS } from './api/endpoints';

/**
 * جلب الباقات العامة للموقع
 */
export const fetchPublicPackages = async () => {
  return await apiRequest(ENDPOINTS.PACKAGES, { method: 'GET' });
};

/**
 * جلب جميع الباقات للأدمن
 */
export const fetchAdminPackages = async () => {
  return await apiRequest(ENDPOINTS.ADMIN_PACKAGES, { method: 'GET' });
};

/**
 * تحديث باقة في لوحة الأدمن
 */
export const updateAdminPackage = async (id, data) => {
  return await apiRequest(ENDPOINTS.ADMIN_PACKAGE_UPDATE(id), {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

/**
 * تحديث كوبون الخصم
 */
export const updateAdminCoupon = async (data) => {
  return await apiRequest(ENDPOINTS.ADMIN_COUPON_UPDATE, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};
