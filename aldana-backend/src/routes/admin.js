/**
 * src/routes/admin.js
 * مسارات لوحة تحكم الأدمن
 */
const express = require('express');
const router = express.Router();
const {
  login,
  getMe,
  getDashboardStats,
  // Orders
  getOrders,
  updateOrderStatus,
  deleteOrder,
  // Applications
  getApplications,
  updateApplicationStatus,
  deleteApplication,
  // AI Requests
  getAIRequests,
  updateAIRequestStatus,
  deleteAIRequest,
  // Cloud Storage
  getStorageFiles,
  deleteStorageFileController,
  // Export
  exportData,
} = require('../controllers/adminController');
const {
  getAdminPackages,
  updatePackage,
  updateCoupon,
} = require('../controllers/pricingController');
const { verifyAdminToken } = require('../middleware/auth');

// POST /api/admin/login — تسجيل الدخول (عام)
router.post('/login', login);

// GET /api/admin/me — التحقق من صحة التوكن والجلسة (محمي)
router.get('/me', verifyAdminToken, getMe);

// GET /api/admin/stats — إحصائيات لوحة التحكم والنشاط الأخير (محمي)
router.get('/stats', verifyAdminToken, getDashboardStats);

/* ================== مسارات إدارة طلبات المواقع ================== */
router.get('/orders', verifyAdminToken, getOrders);
router.patch('/orders/:id/status', verifyAdminToken, updateOrderStatus);
router.delete('/orders/:id', verifyAdminToken, deleteOrder);

/* ================== مسارات إدارة طلبات التطبيقات ================== */
router.get('/applications', verifyAdminToken, getApplications);
router.patch('/applications/:id/status', verifyAdminToken, updateApplicationStatus);
router.delete('/applications/:id', verifyAdminToken, deleteApplication);

/* ================== مسارات إدارة طلبات الذكاء الاصطناعي ================== */
router.get('/ai-requests', verifyAdminToken, getAIRequests);
router.patch('/ai-requests/:id/status', verifyAdminToken, updateAIRequestStatus);
router.delete('/ai-requests/:id', verifyAdminToken, deleteAIRequest);

/* ================== مسارات التخزين السحابي ================== */
router.get('/storage/files', verifyAdminToken, getStorageFiles);
router.delete('/storage/files', verifyAdminToken, deleteStorageFileController);

/* ================== مسارات تصدير البيانات ================== */
router.get('/export/:type', verifyAdminToken, exportData);

/* ================== مسارات إدارة الباقات والأسعار والكوبونات ================== */
router.get('/packages', verifyAdminToken, getAdminPackages);
router.put('/packages/coupon', verifyAdminToken, updateCoupon);
router.put('/packages/:id', verifyAdminToken, updatePackage);

module.exports = router;
