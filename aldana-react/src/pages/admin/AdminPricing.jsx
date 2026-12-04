import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  fetchAdminPackages,
  updateAdminPackage,
  updateAdminCoupon,
} from '../../services/pricingService';
import { usePricing } from '../../context/PricingContext';
import {
  Tag,
  DollarSign,
  Globe,
  Smartphone,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  Percent,
  Sparkles,
  Layers,
  Crown,
  Eye,
  RefreshCw,
} from 'lucide-react';

export default function AdminPricing() {
  const { refreshPricing } = usePricing();
  const [websites, setWebsites] = useState([]);
  const [applications, setApplications] = useState([]);
  const [coupon, setCoupon] = useState({ code: 'ALDANA10', discountPercent: 10, isActive: true });
  const [activeTab, setActiveTab] = useState('websites'); // 'websites' | 'applications' | 'coupon'
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [savingCoupon, setSavingCoupon] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminPackages();
      if (res && res.success) {
        setWebsites(res.websites || []);
        setApplications(res.applications || []);
        if (res.coupon) setCoupon(res.coupon);
      }
    } catch (err) {
      console.error('Failed to load packages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // تعديل حقل في باقة محددة
  const handleFieldChange = (category, id, field, value) => {
    const setter = category === 'website' ? setWebsites : setApplications;
    setter((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  // إضافة ميزة جديدة لباقة
  const handleAddFeature = (category, id) => {
    const setter = category === 'website' ? setWebsites : setApplications;
    setter((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, features: [...(item.features || []), 'ميزة جديدة'] } : item
      )
    );
  };

  // تعديل نص ميزة
  const handleFeatureTextChange = (category, id, index, text) => {
    const setter = category === 'website' ? setWebsites : setApplications;
    setter((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const newFeats = [...item.features];
        newFeats[index] = text;
        return { ...item, features: newFeats };
      })
    );
  };

  // حذف ميزة
  const handleRemoveFeature = (category, id, index) => {
    const setter = category === 'website' ? setWebsites : setApplications;
    setter((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return { ...item, features: item.features.filter((_, i) => i !== index) };
      })
    );
  };

  // حفظ الباقة
  const handleSavePackage = async (item) => {
    setSavingId(item.id);
    setFeedback(null);
    try {
      await updateAdminPackage(item.id, {
        name: item.name,
        price: Number(item.price),
        originalPrice: item.originalPrice ? Number(item.originalPrice) : null,
        badge: item.badge || null,
        features: item.features || [],
        isActive: item.isActive !== false,
      });
      await refreshPricing(); // تحديث فوري لجميع واجهات الموقع
      setFeedback({ type: 'success', text: `تم حفظ أسعار ومميزات "${item.name}" بنجاح!` });
    } catch (err) {
      setFeedback({ type: 'error', text: 'فشل في حفظ الباقة' });
    } finally {
      setSavingId(null);
    }
  };

  // حفظ الكوبون
  const handleSaveCoupon = async () => {
    setSavingCoupon(true);
    setFeedback(null);
    try {
      await updateAdminCoupon(coupon);
      await refreshPricing();
      setFeedback({ type: 'success', text: 'تم حفظ إعدادات كوبون الخصم بنجاح!' });
    } catch (err) {
      setFeedback({ type: 'error', text: 'فشل في حفظ الكوبون' });
    } finally {
      setSavingCoupon(false);
    }
  };

  const currentList = activeTab === 'websites' ? websites : applications;
  const currentCategory = activeTab === 'websites' ? 'website' : 'application';

  return (
    <AdminLayout pageTitle="إدارة باقات الأسعار والعروض">
      {/* Header Info */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#efb63f]" />
            التحكم الديناميكي في تسعير الباقات
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            أي تعديل تقوم به هنا ينعكس فوراً ومباشرة أمام جميع العملاء في جميع صفحات الموقع ونماذج الحجز
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-white/5 border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab('websites')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'websites'
                ? 'bg-[#5de1fa]/20 text-[#5de1fa] font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>باقات المواقع ({websites.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'applications'
                ? 'bg-[#f59e0b]/20 text-[#f59e0b] font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4 shrink-0" />
            <span>باقات التطبيقات ({applications.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('coupon')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'coupon'
                ? 'bg-[#a855f7]/20 text-[#a855f7] font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Percent className="w-4 h-4 shrink-0" />
            <span>كوبونات الخصم</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mb-6 p-4 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
              : 'bg-red-500/15 text-red-400 border border-red-500/30'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Coupon Settings Tab */}
      {activeTab === 'coupon' ? (
        <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">إعدادات كود الخصم الترويجي</h3>
              <p className="text-xs text-slate-400">يستخدمه العملاء في خطوة الدفع بصفحة "بدء مشروع"</p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">كود الخصم (Coupon Code):</label>
              <input
                type="text"
                value={coupon.code}
                onChange={(e) => setCoupon({ ...coupon, code: e.target.value.toUpperCase() })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-purple-400"
                placeholder="مثال: ALDANA10"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">نسبة الخصم المئوية (%):</label>
              <input
                type="number"
                min="1"
                max="100"
                value={coupon.discountPercent}
                onChange={(e) => setCoupon({ ...coupon, discountPercent: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-purple-400"
                placeholder="10"
              />
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={coupon.isActive}
                  onChange={(e) => setCoupon({ ...coupon, isActive: e.target.checked })}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-slate-300 font-semibold">تفعيل الكوبون في الموقع حالياً</span>
              </label>
            </div>

            <div className="pt-4">
              <button
                onClick={handleSaveCoupon}
                disabled={savingCoupon}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold transition-all cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{savingCoupon ? 'جاري الحفظ...' : 'حفظ إعدادات الكوبون'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Packages Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-3 py-16 text-center text-slate-400">
              جاري تحميل الباقات...
            </div>
          ) : (
            currentList.map((pkg) => (
              <div
                key={pkg.id}
                className="relative flex flex-col p-6 rounded-3xl bg-white/[0.03] hover:bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all backdrop-blur-md"
              >
                {/* Card Top Title & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-slate-400 uppercase">
                    معرف الباقة: {pkg.id}
                  </span>
                  <label className="flex items-center gap-1.5 text-[11px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pkg.isActive !== false}
                      onChange={(e) =>
                        handleFieldChange(currentCategory, pkg.id, 'isActive', e.target.checked)
                      }
                      className="w-3.5 h-3.5 accent-[#5de1fa]"
                    />
                    <span className={pkg.isActive !== false ? 'text-emerald-400' : 'text-slate-500'}>
                      {pkg.isActive !== false ? 'مفعلة بالموقع' : 'معطلة'}
                    </span>
                  </label>
                </div>

                {/* Name & Badge Inputs */}
                <div className="space-y-3 mb-4">
                  <div>
                    <label className="block text-[11px] text-slate-400 font-semibold mb-1">
                      اسم الباقة:
                    </label>
                    <input
                      type="text"
                      value={pkg.name}
                      onChange={(e) =>
                        handleFieldChange(currentCategory, pkg.id, 'name', e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white font-bold text-sm focus:outline-none focus:border-[#5de1fa]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-[#5de1fa] font-semibold mb-1">
                        السعر الفعلي (ريال):
                      </label>
                      <input
                        type="number"
                        value={pkg.price}
                        onChange={(e) =>
                          handleFieldChange(currentCategory, pkg.id, 'price', e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-xl bg-black/40 border border-[#5de1fa]/40 text-[#5de1fa] font-mono font-bold text-base focus:outline-none focus:border-[#5de1fa]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-400 font-semibold mb-1">
                        قبل الخصم (اختياري):
                      </label>
                      <input
                        type="number"
                        value={pkg.originalPrice || ''}
                        onChange={(e) =>
                          handleFieldChange(currentCategory, pkg.id, 'originalPrice', e.target.value)
                        }
                        placeholder="0"
                        className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-slate-400 font-mono text-sm focus:outline-none focus:border-white/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-semibold mb-1">
                      الشارة التسويقية (Badge):
                    </label>
                    <input
                      type="text"
                      value={pkg.badge || ''}
                      onChange={(e) =>
                        handleFieldChange(currentCategory, pkg.id, 'badge', e.target.value)
                      }
                      placeholder="مثال: الأكثر طلباً، عرض خاص..."
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-amber-300 text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Features List */}
                <div className="flex-1 space-y-2 mb-6 pt-3 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-300">
                      مميزات الباقة ({pkg.features?.length || 0}):
                    </span>
                    <button
                      onClick={() => handleAddFeature(currentCategory, pkg.id)}
                      className="flex items-center gap-1 text-[11px] text-[#5de1fa] hover:underline cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>إضافة ميزة</span>
                    </button>
                  </div>

                  <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                    {(pkg.features || []).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={feat}
                          onChange={(e) =>
                            handleFeatureTextChange(currentCategory, pkg.id, idx, e.target.value)
                          }
                          className="flex-1 px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/5 text-slate-200 text-xs focus:outline-none focus:border-[#5de1fa]/50"
                        />
                        <button
                          onClick={() => handleRemoveFeature(currentCategory, pkg.id, idx)}
                          className="p-1.5 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                          title="حذف الميزة"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Save Button */}
                <button
                  onClick={() => handleSavePackage(pkg)}
                  disabled={savingId === pkg.id}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#5de1fa] to-[#38bdf8] text-[#07111c] font-bold text-xs hover:opacity-90 transition-all cursor-pointer disabled:opacity-50 mt-auto"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingId === pkg.id ? 'جاري الحفظ...' : 'حفظ ونشر التعديلات فوراً'}</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </AdminLayout>
  );
}
