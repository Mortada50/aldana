/**
 * src/services/pricingService.js
 * خدمة إدارة الباقات والأسعار مع دعم الحفظ المتزامن (Supabase + Local JSON Fallback)
 */
const fs = require('fs');
const path = require('path');
const supabase = require('../config/supabase');

const DATA_FILE = path.join(__dirname, '../data/packages.json');

// قراءة البيانات من الملف المحلي
function readLocalPackages() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('❌ خطأ في قراءة packages.json:', err.message);
    return { websites: [], applications: [], coupon: { code: 'ALDANA10', discountPercent: 10, isActive: true } };
  }
}

// حفظ البيانات في الملف المحلي
function writeLocalPackages(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('❌ خطأ في حفظ packages.json:', err.message);
  }
}

/**
 * جلب جميع الباقات النشطة (للموقع العام والواجهات)
 */
async function getPackages() {
  let localData = readLocalPackages();

  // محاولة القراءة من Supabase إذا كان جدول packages موجوداً
  try {
    const { data, error } = await supabase.from('packages').select('*').order('created_at', { ascending: true });
    if (!error && Array.isArray(data) && data.length > 0) {
      const websites = data
        .filter((p) => p.category === 'website')
        .map((p) => ({
          id: p.id,
          category: p.category,
          name: p.name,
          price: Number(p.price),
          originalPrice: p.original_price ? Number(p.original_price) : null,
          colorClass: p.color_class || p.id,
          badge: p.badge,
          isActive: p.is_active ?? true,
          features: Array.isArray(p.features) ? p.features : [],
        }));

      const applications = data
        .filter((p) => p.category === 'application')
        .map((p) => ({
          id: p.id,
          category: p.category,
          name: p.name,
          price: Number(p.price),
          originalPrice: p.original_price ? Number(p.original_price) : null,
          colorClass: p.color_class || p.id,
          badge: p.badge,
          popular: p.id === 'popular' || !!p.badge,
          popularLabel: p.badge,
          isActive: p.is_active ?? true,
          features: Array.isArray(p.features) ? p.features : [],
        }));

      if (websites.length > 0 || applications.length > 0) {
        localData.websites = websites;
        localData.applications = applications;
        writeLocalPackages(localData);
      }
    }
  } catch (err) {
    // تجاهل الخطأ واستخدام البيانات المحلية
  }

  return localData;
}

/**
 * تحديث بيانات باقة محددة
 */
async function updatePackageById(id, updates) {
  const localData = readLocalPackages();
  let updatedItem = null;
  let category = null;

  // البحث في باقات المواقع
  const webIdx = localData.websites.findIndex((p) => p.id === id);
  if (webIdx !== -1) {
    localData.websites[webIdx] = {
      ...localData.websites[webIdx],
      ...updates,
      price: updates.price !== undefined ? Number(updates.price) : localData.websites[webIdx].price,
      originalPrice: updates.originalPrice !== undefined ? Number(updates.originalPrice) : localData.websites[webIdx].originalPrice,
    };
    updatedItem = localData.websites[webIdx];
    category = 'website';
  } else {
    // البحث في باقات التطبيقات
    const appIdx = localData.applications.findIndex((p) => p.id === id);
    if (appIdx !== -1) {
      localData.applications[appIdx] = {
        ...localData.applications[appIdx],
        ...updates,
        price: updates.price !== undefined ? Number(updates.price) : localData.applications[appIdx].price,
        originalPrice: updates.originalPrice !== undefined ? Number(updates.originalPrice) : localData.applications[appIdx].originalPrice,
        popularLabel: updates.badge !== undefined ? updates.badge : localData.applications[appIdx].popularLabel,
      };
      updatedItem = localData.applications[appIdx];
      category = 'application';
    }
  }

  if (!updatedItem) {
    throw new Error(`الباقة بالمعرف ${id} غير موجودة`);
  }

  // حفظ محلياً
  writeLocalPackages(localData);

  // محاولة التحديث في Supabase إذا كان الجدول متاحاً
  try {
    const sbRecord = {
      id: updatedItem.id,
      category,
      name: updatedItem.name,
      price: updatedItem.price,
      original_price: updatedItem.originalPrice,
      features: updatedItem.features,
      badge: updatedItem.badge,
      color_class: updatedItem.colorClass,
      is_active: updatedItem.isActive,
      updated_at: new Date().toISOString(),
    };
    await supabase.from('packages').upsert(sbRecord);
  } catch (err) {
    console.warn('[PricingService] تنبيه: تعذر التحديث في Supabase، تم الحفظ محلياً بنجاح');
  }

  return updatedItem;
}

/**
 * تحديث إعدادات كوبون الخصم
 */
async function updateCouponSettings(couponData) {
  const localData = readLocalPackages();
  localData.coupon = {
    ...localData.coupon,
    ...couponData,
    discountPercent: Number(couponData.discountPercent) || localData.coupon.discountPercent,
  };
  writeLocalPackages(localData);
  return localData.coupon;
}

module.exports = {
  getPackages,
  updatePackageById,
  updateCouponSettings,
};
