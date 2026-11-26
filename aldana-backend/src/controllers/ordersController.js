/**
 * src/controllers/ordersController.js
 * طلبات حجز المواقع — مرتبطة بـ Supabase وقاعدة البيانات و Supabase Storage
 */
const { validationResult } = require('express-validator');
const supabase = require('../config/supabase');
const { uploadMultipleFiles } = require('../services/storageService');

const createOrder = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ success: false, errors: errors.array() });
    }

    const {
      name, email, phone, packageName,
      projectType, projectDetails, extras,
      paymentMethod, amount, notes,
    } = req.body;

    // رفع الملفات سحابياً إلى Supabase Storage إذا وُجدت
    let uploadedFiles = [];
    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
      console.log(`[Orders] جاري رفع ${req.files.length} ملف سحابياً إلى Supabase Storage...`);
      uploadedFiles = await uploadMultipleFiles(req.files, 'websites');
      console.log(`[Orders] تم رفع ${uploadedFiles.length} ملف سحابياً بنجاح.`);
    }

    let parsedExtras = [];
    if (extras) {
      if (Array.isArray(extras)) {
        parsedExtras = extras;
      } else if (typeof extras === 'string') {
        try {
          parsedExtras = JSON.parse(extras);
        } catch {
          parsedExtras = [extras];
        }
      }
    }

    const orderNumber = 'WEB-' + Math.floor(100000 + Math.random() * 900000);

    const { data, error } = await supabase
      .from('orders')
      .insert([{
        order_number:    orderNumber,
        name:            name ? name.trim() : '',
        email:           email ? email.trim() : '',
        phone:           phone ? phone.trim() : '',
        package_name:    packageName || '',
        project_type:    projectType || '',
        project_details: projectDetails || '',
        extras:          parsedExtras,
        payment_method:  paymentMethod || '',
        amount:          Number(amount) || 0,
        notes:           notes || '',
        files:           uploadedFiles,
        status:          'بانتظار الدفع',
      }])
      .select()
      .single();

    if (error) {
      console.error('[Orders] Supabase error:', error.message);
      return res.status(500).json({ success: false, message: 'تعذر حفظ الطلب في قاعدة البيانات: ' + error.message });
    }

    console.log(`[Orders] ✅ طلب جديد: ${data.order_number} — ${data.name} — ${uploadedFiles.length} ملفات مرفقة`);

    return res.status(201).json({
      success: true,
      message: 'تم استقبال طلبك بنجاح',
      orderNumber: data.order_number,
      id: data.id,
      filesCount: uploadedFiles.length,
    });
  } catch (err) {
    console.error('[Orders] Unexpected error:', err);
    return res.status(500).json({ success: false, message: 'حدث خطأ في معالجة الطلب: ' + err.message });
  }
};

const getOrders = async (_req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ success: false, message: error.message });
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getOrder = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .or(`id.eq.${req.params.id},order_number.eq.${req.params.id}`)
      .single();

    if (error || !data) return res.status(404).json({ success: false, message: 'الطلب غير موجود' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createOrder, getOrders, getOrder };
