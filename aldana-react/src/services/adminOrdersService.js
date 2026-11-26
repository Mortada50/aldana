/**
 * src/services/adminOrdersService.js
 * خدمات جلب وتعديل وحذف طلبات المواقع والتطبيقات والذكاء الاصطناعي للأدمن
 */
import { apiRequest } from './api/httpClient';
import { ENDPOINTS } from './api/endpoints';

/* ================== طلبات المواقع ================== */
export const getAdminOrders = async () => {
  return await apiRequest(ENDPOINTS.ADMIN_ORDERS, { method: 'GET' });
};

export const updateAdminOrderStatus = async (id, status) => {
  return await apiRequest(ENDPOINTS.ADMIN_ORDER_STATUS(id), {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
};

export const deleteAdminOrder = async (id) => {
  return await apiRequest(ENDPOINTS.ADMIN_ORDER_DELETE(id), { method: 'DELETE' });
};

/* ================== طلبات التطبيقات ================== */
export const getAdminApplications = async () => {
  return await apiRequest(ENDPOINTS.ADMIN_APPLICATIONS, { method: 'GET' });
};

export const updateAdminApplicationStatus = async (id, status) => {
  return await apiRequest(ENDPOINTS.ADMIN_APPLICATION_STATUS(id), {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
};

export const deleteAdminApplication = async (id) => {
  return await apiRequest(ENDPOINTS.ADMIN_APPLICATION_DELETE(id), { method: 'DELETE' });
};

/* ================== طلبات الذكاء الاصطناعي ================== */
export const getAdminAIRequests = async () => {
  return await apiRequest(ENDPOINTS.ADMIN_AI_REQUESTS, { method: 'GET' });
};

export const updateAdminAIRequestStatus = async (id, status) => {
  return await apiRequest(ENDPOINTS.ADMIN_AI_REQUEST_STATUS(id), {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
};

export const deleteAdminAIRequest = async (id) => {
  return await apiRequest(ENDPOINTS.ADMIN_AI_REQUEST_DELETE(id), { method: 'DELETE' });
};
