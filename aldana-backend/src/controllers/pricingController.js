/**
 * src/controllers/pricingController.js
 * معالجة طلبات الباقات والأسعار (العامة وللأدمن)
 */
const { getPackages, updatePackageById, updateCouponSettings } = require('../services/pricingService');

/**
 * جلب الباقات للموقع العام وجميع النماذج
 * GET /api/packages
 */
const getPublicPackages = async (req, res) => {
  try {
    const data = await getPackages();
    return res.json({
      success: true,
      websites: (data.websites || []).filter((w) => w.isActive !== false),
      applications: (data.applications || []).filter((a) => a.isActive !== false),
      coupon: data.coupon,
    });
  } catch (error) {
    console.error('❌ خطأ في جلب الباقات العامة:', error);
    return res.status(500).json({ success: false, message: 'فشل في استرداد الباقات', error: error.message });
  }
};

/**
 * جلب جميع الباقات مع تفاصيل التحكم للأدمن
 * GET /api/admin/packages
 */
const getAdminPackages = async (req, res) => {
  try {
    const data = await getPackages();
    return res.json({
      success: true,
      websites: data.websites || [],
      applications: data.applications || [],
      coupon: data.coupon,
    });
  } catch (error) {
    console.error('❌ خطأ في جلب باقات الأدمن:', error);
    return res.status(500).json({ success: false, message: 'فشل في استرداد الباقات', error: error.message });
  }
};

/**
 * تعديل باقة محددة
 * PUT /api/admin/packages/:id
 */
const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updated = await updatePackageById(id, updates);
    return res.json({
      success: true,
      message: 'تم تحديث بيانات الباقة بنجاح',
      package: updated,
    });
  } catch (error) {
    console.error('❌ خطأ في تحديث الباقة:', error);
    return res.status(500).json({ success: false, message: 'فشل في تحديث الباقة', error: error.message });
  }
};

/**
 * تعديل كوبون الخصم
 * PUT /api/admin/packages/coupon
 */
const updateCoupon = async (req, res) => {
  try {
    const coupon = await updateCouponSettings(req.body);
    return res.json({
      success: true,
      message: 'تم تحديث إعدادات الكوبون بنجاح',
      coupon,
    });
  } catch (error) {
    console.error('❌ خطأ في تحديث الكوبون:', error);
    return res.status(500).json({ success: false, message: 'فشل في تحديث الكوبون', error: error.message });
  }
};

module.exports = {
  getPublicPackages,
  getAdminPackages,
  updatePackage,
  updateCoupon,
};
