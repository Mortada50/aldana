/**
 * src/controllers/aiRequestsController.js
 * طلبات الذكاء الاصطناعي — مرتبطة بـ Supabase وقاعدة البيانات و Supabase Storage
 */
const { validationResult } = require('express-validator');
const supabase = require('../config/supabase');
const { uploadMultipleFiles } = require('../services/storageService');

const createAIRequest = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ success: false, errors: errors.array() });
    }

    const { idea, phone } = req.body;

    // رفع الملفات سحابياً إلى Supabase Storage إذا وُجدت
    let uploadedFiles = [];
    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
      console.log(`[AI Requests] جاري رفع ${req.files.length} ملف سحابياً إلى Supabase Storage...`);
      uploadedFiles = await uploadMultipleFiles(req.files, 'ai-solutions');
      console.log(`[AI Requests] تم رفع ${uploadedFiles.length} ملف سحابياً بنجاح.`);
    }

    const requestNumber = 'AI-' + Math.floor(100000 + Math.random() * 900000);

    const record = {
      request_number: requestNumber,
      idea:           idea ? idea.trim() : '',
      phone:          phone ? phone.trim() : '',
      files:          uploadedFiles,
      status:         'قيد المراجعة',
    };

    let { data, error } = await supabase
      .from('ai_requests')
      .insert([record])
      .select()
      .single();

    // في حال لم يكن عمود files مضافاً بعد في جدول ai_requests، نحاول الحفظ بدونه
    if (error && error.message.includes('files')) {
      console.warn('[AI Requests] عمود files غير موجود في جدول ai_requests، جاري الحفظ بدونه...');
      delete record.files;
      const retry = await supabase
        .from('ai_requests')
        .insert([record])
        .select()
        .single();
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      console.error('[AI Requests] Supabase error:', error.message);
      return res.status(500).json({ success: false, message: 'تعذر حفظ الطلب في قاعدة البيانات: ' + error.message });
    }

    console.log(`[AI Requests] ✅ طلب جديد: ${data.request_number} — ${data.phone} — ${uploadedFiles.length} ملفات مرفقة`);

    return res.status(201).json({
      success: true,
      message: 'تم استقبال طلبك بنجاح، سيتواصل معك فريقنا قريباً',
      requestNumber: data.request_number,
      id: data.id,
      filesCount: uploadedFiles.length,
    });
  } catch (err) {
    console.error('[AI Requests] Unexpected error:', err);
    return res.status(500).json({ success: false, message: 'حدث خطأ في معالجة الطلب: ' + err.message });
  }
};

const getAIRequests = async (_req, res) => {
  try {
    const { data, error } = await supabase
      .from('ai_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ success: false, message: error.message });
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createAIRequest, getAIRequests };
