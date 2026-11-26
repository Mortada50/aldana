/**
 * src/controllers/applicationsController.js
 * طلبات مشاريع التطبيقات — مرتبطة بـ Supabase وقاعدة البيانات و Supabase Storage
 */
const { validationResult } = require('express-validator');
const supabase = require('../config/supabase');
const { uploadMultipleFiles } = require('../services/storageService');

const createApplication = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ success: false, errors: errors.array() });
    }

    const {
      name, phone, email, appName, idea,
      appType, platform, features,
      design, dashboard, onlinePayment,
      paymentPlan, discount, amount, notes,
    } = req.body;

    // رفع الملفات سحابياً إلى Supabase Storage إذا وُجدت
    let uploadedFiles = [];
    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
      console.log(`[Applications] جاري رفع ${req.files.length} ملف سحابياً إلى Supabase Storage...`);
      uploadedFiles = await uploadMultipleFiles(req.files, 'applications');
      console.log(`[Applications] تم رفع ${uploadedFiles.length} ملف سحابياً بنجاح.`);
    }

    const orderNumber = 'ALD-' + Math.floor(100000 + Math.random() * 900000);

    const { data, error } = await supabase
      .from('applications')
      .insert([{
        order_number:   orderNumber,
        name:           name ? name.trim() : '',
        phone:          phone ? phone.trim() : '',
        email:          email ? email.trim() : '',
        app_name:       appName ? appName.trim() : '',
        idea:           idea ? idea.trim() : '',
        app_type:       appType || '',
        platform:       platform || '',
        features:       features || '',
        design:         design || 'لا',
        dashboard:      dashboard || 'لا',
        online_payment: onlinePayment || 'لا',
        payment_plan:   paymentPlan || 'full',
        discount:       discount || 'لا يوجد',
        amount:         Number(amount) || 0,
        notes:          notes || '',
        files:          uploadedFiles,
        status:         'قيد المراجعة',
      }])
      .select()
      .single();

    if (error) {
      console.error('[Applications] Supabase error:', error.message);
      return res.status(500).json({ success: false, message: 'تعذر حفظ الطلب في قاعدة البيانات: ' + error.message });
    }

    console.log(`[Applications] ✅ طلب جديد: ${data.order_number} — ${data.app_name} — ${uploadedFiles.length} ملفات مرفقة`);

    return res.status(201).json({
      success: true,
      message: 'تم استقبال طلب مشروع التطبيق بنجاح',
      orderNumber: data.order_number,
      id: data.id,
      filesCount: uploadedFiles.length,
    });
  } catch (err) {
    console.error('[Applications] Unexpected error:', err);
    return res.status(500).json({ success: false, message: 'حدث خطأ في معالجة الطلب: ' + err.message });
  }
};

const getApplications = async (_req, res) => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ success: false, message: error.message });
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getApplication = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .or(`id.eq.${req.params.id},order_number.eq.${req.params.id}`)
      .single();

    if (error || !data) return res.status(404).json({ success: false, message: 'الطلب غير موجود' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createApplication, getApplications, getApplication };
