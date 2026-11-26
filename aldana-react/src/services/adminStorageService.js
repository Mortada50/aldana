/**
 * src/services/adminStorageService.js
 * خدمات التخزين السحابي Supabase Storage وتصدير البيانات للأدمن
 */
import { apiRequest } from './api/httpClient';
import { ENDPOINTS } from './api/endpoints';

/**
 * جلب جميع الملفات السحابية من الـ Bucket
 */
export const getAdminStorageFiles = async () => {
  return await apiRequest(ENDPOINTS.ADMIN_STORAGE_FILES, { method: 'GET' });
};

/**
 * حذف ملف سحابي من الـ Bucket
 */
export const deleteAdminStorageFile = async (storagePath) => {
  return await apiRequest(ENDPOINTS.ADMIN_STORAGE_DELETE, {
    method: 'DELETE',
    body: JSON.stringify({ storagePath }),
  });
};

/**
 * تحميل ملف CSV مصدر للبيانات
 */
export const downloadAdminExport = async (type) => {
  const token = localStorage.getItem('aldana_admin_token');
  const response = await fetch(ENDPOINTS.ADMIN_EXPORT(type), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('فشل في تصدير البيانات');
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `aldana-${type}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
};
