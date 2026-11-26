/**
 * src/controllers/adminController.js
 * مصادقة وإحصائيات وإدارة طلبات وتخزين سحابي للوحة تحكم الأدمن
 */
const jwt = require('jsonwebtoken');
const supabase = require('../config/supabase');
const { listAllBucketFiles, deleteBucketFile } = require('../services/storageService');

const JWT_SECRET = process.env.JWT_SECRET || 'aldana_default_jwt_secret_fallback';

/**
 * تسجيل دخول الأدمن
 * POST /api/admin/login
 */
const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'يرجى إدخال البريد الإلكتروني وكلمة المرور',
    });
  }

  const expectedEmail = (process.env.ADMIN_EMAIL || 'admin@aldana.sa').trim().toLowerCase();
  const expectedPassword = (process.env.ADMIN_PASSWORD || 'admin123456').trim();

  const enteredEmail = email.trim().toLowerCase();
  const enteredPassword = password.trim();

  if (enteredEmail !== expectedEmail || enteredPassword !== expectedPassword) {
    return res.status(401).json({
      success: false,
      message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
    });
  }

  const payload = {
    email: enteredEmail,
    role: 'admin',
    loginTime: new Date().toISOString(),
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

  return res.json({
    success: true,
    message: 'تم تسجيل الدخول بنجاح',
    token,
    admin: {
      email: enteredEmail,
      role: 'admin',
      name: 'مدير النظام ALDANA',
    },
  });
};

/**
 * التحقق من صلاحية الجلسة الحالية
 * GET /api/admin/me
 */
const getMe = (req, res) => {
  res.json({
    success: true,
    admin: {
      email: req.admin.email,
      role: req.admin.role,
      name: 'مدير النظام ALDANA',
    },
  });
};

/**
 * جلب إحصائيات لوحة التحكم والنشاطات الأخيرة
 * GET /api/admin/stats
 */
const getDashboardStats = async (req, res) => {
  try {
    const { data: orders } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: apps } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: aiReqs } = await supabase
      .from('ai_requests')
      .select('*')
      .order('created_at', { ascending: false });

    const safeOrders = orders || [];
    const safeApps = apps || [];
    const safeAI = aiReqs || [];

    const ordersCount = safeOrders.length;
    const appsCount = safeApps.length;
    const aiCount = safeAI.length;
    const totalRequests = ordersCount + appsCount + aiCount;

    const ordersRevenue = safeOrders.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    const appsRevenue = safeApps.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    const totalEstimatedRevenue = ordersRevenue + appsRevenue;

    const pendingOrders = safeOrders.filter(
      (o) => !o.status || o.status === 'قيد المراجعة' || o.status === 'جديد'
    ).length;
    const pendingApps = safeApps.filter(
      (a) => !a.status || a.status === 'قيد المراجعة' || a.status === 'جديد'
    ).length;
    const pendingAI = safeAI.filter(
      (ai) => !ai.status || ai.status === 'قيد المراجعة' || ai.status === 'جديد'
    ).length;
    const totalPending = pendingOrders + pendingApps + pendingAI;

    let totalFilesCount = 0;
    const countFiles = (list) => {
      list.forEach((item) => {
        if (Array.isArray(item.files)) {
          totalFilesCount += item.files.length;
        } else if (item.file_url) {
          totalFilesCount += 1;
        }
      });
    };
    countFiles(safeOrders);
    countFiles(safeApps);
    countFiles(safeAI);

    const formatActivity = (item, type, label, typeColor) => ({
      id: item.id || item.order_number || item.request_number,
      orderNumber: item.order_number || item.request_number || 'ALD-000',
      clientName: item.name || item.idea?.slice(0, 30) || 'عميل غير مسجل الاسم',
      phone: item.phone || '',
      email: item.email || '',
      type,
      typeLabel: label,
      typeColor,
      packageName: item.package_name || item.app_name || item.idea || 'طلب قياسي',
      amount: item.amount ? Number(item.amount) : null,
      status: item.status || 'قيد المراجعة',
      filesCount: Array.isArray(item.files) ? item.files.length : (item.file_url ? 1 : 0),
      files: Array.isArray(item.files) ? item.files : (item.file_url ? [{ url: item.file_url, name: 'ملف مرفق' }] : []),
      createdAt: item.created_at || new Date().toISOString(),
    });

    const recentWebsites = safeOrders.slice(0, 5).map((i) => formatActivity(i, 'website', 'حجز موقع', '#5de1fa'));
    const recentApps = safeApps.slice(0, 5).map((i) => formatActivity(i, 'application', 'مشروع تطبيق', '#f59e0b'));
    const recentAI = safeAI.slice(0, 5).map((i) => formatActivity(i, 'ai', 'حل ذكاء اصطناعي', '#a855f7'));

    const unifiedRecentActivity = [...recentWebsites, ...recentApps, ...recentAI]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);

    return res.json({
      success: true,
      stats: {
        totalRequests,
        totalEstimatedRevenue,
        totalPending,
        totalFilesCount,
        breakdown: {
          websites: { count: ordersCount, revenue: ordersRevenue, pending: pendingOrders },
          applications: { count: appsCount, revenue: appsRevenue, pending: pendingApps },
          aiSolutions: { count: aiCount, revenue: 0, pending: pendingAI },
        },
      },
      recentActivity: unifiedRecentActivity,
    });
  } catch (error) {
    console.error('❌ خطأ في جلب إحصائيات لوحة التحكم:', error);
    return res.status(500).json({
      success: false,
      message: 'فشل في استرداد بيانات وإحصائيات لوحة التحكم',
      error: error.message,
    });
  }
};

/* ==========================================================================
   إدارة طلبات المواقع (Orders)
   ========================================================================== */

const getOrders = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return res.json({ success: true, count: data?.length || 0, data: data || [] });
  } catch (error) {
    console.error('❌ خطأ في جلب طلبات المواقع:', error);
    return res.status(500).json({ success: false, message: 'فشل في جلب طلبات المواقع', error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'يرجى تحديد الحالة الجديدة' });
    }

    let query = supabase.from('orders').update({ status });
    if (/^\d+$/.test(id)) {
      query = query.eq('id', Number(id));
    } else {
      query = query.eq('order_number', id);
    }

    const { data, error } = await query.select();
    if (error) throw error;

    return res.json({ success: true, message: 'تم تحديث حالة الطلب بنجاح', data: data?.[0] });
  } catch (error) {
    console.error('❌ خطأ في تحديث حالة طلب الموقع:', error);
    return res.status(500).json({ success: false, message: 'فشل في تحديث حالة الطلب', error: error.message });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    let query = supabase.from('orders').delete();
    if (/^\d+$/.test(id)) {
      query = query.eq('id', Number(id));
    } else {
      query = query.eq('order_number', id);
    }

    const { error } = await query;
    if (error) throw error;

    return res.json({ success: true, message: 'تم حذف الطلب بنجاح' });
  } catch (error) {
    console.error('❌ خطأ في حذف طلب الموقع:', error);
    return res.status(500).json({ success: false, message: 'فشل في حذف الطلب', error: error.message });
  }
};

/* ==========================================================================
   إدارة طلبات التطبيقات (Applications)
   ========================================================================== */

const getApplications = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return res.json({ success: true, count: data?.length || 0, data: data || [] });
  } catch (error) {
    console.error('❌ خطأ في جلب طلبات التطبيقات:', error);
    return res.status(500).json({ success: false, message: 'فشل في جلب طلبات التطبيقات', error: error.message });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'يرجى تحديد الحالة الجديدة' });
    }

    let query = supabase.from('applications').update({ status });
    if (/^\d+$/.test(id)) {
      query = query.eq('id', Number(id));
    } else {
      query = query.eq('order_number', id);
    }

    const { data, error } = await query.select();
    if (error) throw error;

    return res.json({ success: true, message: 'تم تحديث حالة طلب التطبيق بنجاح', data: data?.[0] });
  } catch (error) {
    console.error('❌ خطأ في تحديث حالة طلب التطبيق:', error);
    return res.status(500).json({ success: false, message: 'فشل في تحديث حالة طلب التطبيق', error: error.message });
  }
};

const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;
    let query = supabase.from('applications').delete();
    if (/^\d+$/.test(id)) {
      query = query.eq('id', Number(id));
    } else {
      query = query.eq('order_number', id);
    }

    const { error } = await query;
    if (error) throw error;

    return res.json({ success: true, message: 'تم حذف طلب التطبيق بنجاح' });
  } catch (error) {
    console.error('❌ خطأ في حذف طلب التطبيق:', error);
    return res.status(500).json({ success: false, message: 'فشل في حذف طلب التطبيق', error: error.message });
  }
};

/* ==========================================================================
   إدارة طلبات الذكاء الاصطناعي (AI Requests)
   ========================================================================== */

const getAIRequests = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('ai_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return res.json({ success: true, count: data?.length || 0, data: data || [] });
  } catch (error) {
    console.error('❌ خطأ في جلب طلبات الذكاء الاصطناعي:', error);
    return res.status(500).json({ success: false, message: 'فشل في جلب طلبات الذكاء الاصطناعي', error: error.message });
  }
};

const updateAIRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'يرجى تحديد الحالة الجديدة' });
    }

    let query = supabase.from('ai_requests').update({ status });
    if (/^\d+$/.test(id)) {
      query = query.eq('id', Number(id));
    } else {
      query = query.eq('request_number', id);
    }

    const { data, error } = await query.select();
    if (error) throw error;

    return res.json({ success: true, message: 'تم تحديث حالة فكرة الذكاء الاصطناعي بنجاح', data: data?.[0] });
  } catch (error) {
    console.error('❌ خطأ في تحديث حالة طلب الذكاء الاصطناعي:', error);
    return res.status(500).json({ success: false, message: 'فشل في تحديث حالة طلب الذكاء الاصطناعي', error: error.message });
  }
};

const deleteAIRequest = async (req, res) => {
  try {
    const { id } = req.params;
    let query = supabase.from('ai_requests').delete();
    if (/^\d+$/.test(id)) {
      query = query.eq('id', Number(id));
    } else {
      query = query.eq('request_number', id);
    }

    const { error } = await query;
    if (error) throw error;

    return res.json({ success: true, message: 'تم حذف طلب الذكاء الاصطناعي بنجاح' });
  } catch (error) {
    console.error('❌ خطأ في حذف طلب الذكاء الاصطناعي:', error);
    return res.status(500).json({ success: false, message: 'فشل في حذف طلب الذكاء الاصطناعي', error: error.message });
  }
};

/* ==========================================================================
   إدارة التخزين السحابي (Cloud Storage)
   ========================================================================== */

const getStorageFiles = async (req, res) => {
  try {
    const files = await listAllBucketFiles();
    return res.json({ success: true, count: files.length, files });
  } catch (error) {
    console.error('❌ خطأ في جلب ملفات التخزين السحابي:', error);
    return res.status(500).json({ success: false, message: 'فشل في جلب ملفات التخزين السحابي', error: error.message });
  }
};

const deleteStorageFileController = async (req, res) => {
  try {
    const { storagePath } = req.body;
    if (!storagePath) {
      return res.status(400).json({ success: false, message: 'مسار الملف في الحاوية مطلوب' });
    }

    await deleteBucketFile(storagePath);
    return res.json({ success: true, message: 'تم حذف الملف من التخزين السحابي بنجاح' });
  } catch (error) {
    console.error('❌ خطأ في حذف الملف السحابي:', error);
    return res.status(500).json({ success: false, message: 'فشل في حذف الملف السحابي', error: error.message });
  }
};

/* ==========================================================================
   تصدير البيانات (Data Export CSV)
   ========================================================================== */

const exportData = async (req, res) => {
  try {
    const { type } = req.params; // 'orders' | 'applications' | 'ai-requests'

    let csvContent = '\uFEFF'; // UTF-8 BOM for proper Arabic display in Excel

    if (type === 'orders') {
      const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      csvContent += 'رقم الطلب,الاسم,البريد الإلكتروني,الهاتف,الباقة,نوع المشروع,المبلغ,طريقة الدفع,الحالة,تاريخ التقديم\n';
      (data || []).forEach((row) => {
        csvContent += `"${row.order_number || ''}","${row.name || ''}","${row.email || ''}","${row.phone || ''}","${row.package_name || ''}","${row.project_type || ''}","${row.amount || 0}","${row.payment_method || ''}","${row.status || 'قيد المراجعة'}","${row.created_at || ''}"\n`;
      });
    } else if (type === 'applications') {
      const { data } = await supabase.from('applications').select('*').order('created_at', { ascending: false });
      csvContent += 'رقم الطلب,اسم التطبيق,العميل,الهاتف,البريد,المنصة,نوع التطبيق,المبلغ,خطة الدفع,الحالة,تاريخ التقديم\n';
      (data || []).forEach((row) => {
        csvContent += `"${row.order_number || ''}","${row.app_name || ''}","${row.name || ''}","${row.phone || ''}","${row.email || ''}","${row.platform || ''}","${row.app_type || ''}","${row.amount || 0}","${row.payment_plan || ''}","${row.status || 'قيد المراجعة'}","${row.created_at || ''}"\n`;
      });
    } else if (type === 'ai-requests') {
      const { data } = await supabase.from('ai_requests').select('*').order('created_at', { ascending: false });
      csvContent += 'رقم الطلب,الفكرة أو التحدي,الهاتف,الحالة,تاريخ التقديم\n';
      (data || []).forEach((row) => {
        const cleanIdea = (row.idea || '').replace(/"/g, '""').replace(/\n/g, ' ');
        csvContent += `"${row.request_number || ''}","${cleanIdea}","${row.phone || ''}","${row.status || 'قيد المراجعة'}","${row.created_at || ''}"\n`;
      });
    } else {
      return res.status(400).json({ success: false, message: 'نوع التصدير غير صالح' });
    }

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=aldana-${type}-${Date.now()}.csv`);
    return res.status(200).send(csvContent);
  } catch (error) {
    console.error('❌ خطأ في تصدير البيانات:', error);
    return res.status(500).json({ success: false, message: 'فشل في تصدير البيانات', error: error.message });
  }
};

module.exports = {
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
};
