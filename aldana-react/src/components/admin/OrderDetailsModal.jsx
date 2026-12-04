import React, { useState } from 'react';
import {
  X,
  Phone,
  Mail,
  Calendar,
  FileText,
  DollarSign,
  Package,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Trash2,
} from 'lucide-react';

export default function OrderDetailsModal({
  item,
  type = 'website', // 'website' | 'application' | 'ai'
  onClose,
  onStatusChange,
  onDelete,
}) {
  if (!item) return null;

  const [currentStatus, setCurrentStatus] = useState(item.status || 'قيد المراجعة');
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const statuses = ['قيد المراجعة', 'قيد التنفيذ', 'مكتمل', 'ملغي'];

  const handleStatusSelect = async (newStatus) => {
    if (newStatus === currentStatus || updating) return;
    setUpdating(true);
    setFeedback(null);
    try {
      await onStatusChange(item.id || item.order_number || item.request_number, newStatus);
      setCurrentStatus(newStatus);
      setFeedback({ type: 'success', text: `تم تحديث الحالة إلى: ${newStatus}` });
    } catch (err) {
      setFeedback({ type: 'error', text: 'فشل تحديث الحالة' });
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('هل أنت متأكد من رغبتك في حذف هذا السجل نهائياً؟')) return;
    setDeleting(true);
    try {
      await onDelete(item.id || item.order_number || item.request_number);
      onClose();
    } catch (err) {
      alert('فشل حذف السجل');
      setDeleting(false);
    }
  };

  // معالجة الملفات المرفقة
  const files = Array.isArray(item.files)
    ? item.files
    : item.file_url
    ? [{ url: item.file_url, name: 'الملف المرفق' }]
    : [];

  const rawPhone = item.phone ? item.phone.replace(/[^0-9+]/g, '') : '';
  const whatsappUrl = rawPhone
    ? `https://wa.me/${rawPhone.startsWith('+') ? rawPhone.slice(1) : (rawPhone.startsWith('0') ? '966' + rawPhone.slice(1) : rawPhone)}`
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
      <div
        dir="rtl"
        className="relative w-full max-w-2xl bg-[#091524] border border-white/15 rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-8 my-4 sm:my-8 text-white max-h-[92vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-5 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono font-bold text-lg text-[#5de1fa]">
                {item.order_number || item.request_number || 'ALD-ORDER'}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-slate-300 font-medium">
                {type === 'website' ? 'طلب موقع' : type === 'application' ? 'مشروع تطبيق' : 'حل ذكاء اصطناعي'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              تاريخ التقديم:{' '}
              {item.created_at ? new Date(item.created_at).toLocaleString('ar-SA') : '—'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div
            className={`my-4 p-3 rounded-xl text-xs font-semibold ${
              feedback.type === 'success'
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : 'bg-red-500/15 text-red-400 border border-red-500/30'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Status Selector */}
        <div className="my-5 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
          <label className="block text-xs font-semibold text-slate-400 mb-2">
            حالة الطلب الحالية:
          </label>
          <div className="flex flex-wrap gap-2">
            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => handleStatusSelect(st)}
                disabled={updating}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  currentStatus === st
                    ? 'bg-[#5de1fa]/20 border-[#5de1fa] text-[#5de1fa]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Client Information */}
        <div className="space-y-4 mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#5de1fa]" />
            بيانات العميل والتواصل
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-slate-400 block mb-1">اسم العميل:</span>
              <span className="font-bold text-white text-sm">
                {item.name || 'عميل غير مسجل الاسم'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-slate-400 block mb-1">رقم الهاتف:</span>
              <div className="flex items-center justify-between">
                <span className="font-mono text-white" dir="ltr">
                  {item.phone || 'غير محدد'}
                </span>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-emerald-400 hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    واتساب
                  </a>
                )}
              </div>
            </div>

            {item.email && (
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 sm:col-span-2">
                <span className="text-slate-400 block mb-1">البريد الإلكتروني:</span>
                <a
                  href={`mailto:${item.email}`}
                  className="font-mono text-[#5de1fa] hover:underline"
                >
                  {item.email}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Project Details */}
        <div className="space-y-4 mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Package className="w-4 h-4 text-[#f59e0b]" />
            تفاصيل المشروع والطلب
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {type === 'website' && (
              <>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-slate-400 block mb-1">الباقة المختارة:</span>
                  <span className="font-bold text-white">{item.package_name || 'غير محدد'}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-slate-400 block mb-1">نوع الموقع:</span>
                  <span className="font-bold text-white">{item.project_type || 'غير محدد'}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-slate-400 block mb-1">طريقة الدفع:</span>
                  <span className="font-bold text-white">{item.payment_method || 'غير محدد'}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-slate-400 block mb-1">المبلغ الإجمالي:</span>
                  <span className="font-bold text-[#5de1fa] font-mono text-sm">
                    {item.amount ? `${Number(item.amount).toLocaleString()} ريال` : 'حسب التقييم'}
                  </span>
                </div>
              </>
            )}

            {type === 'application' && (
              <>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-slate-400 block mb-1">اسم التطبيق:</span>
                  <span className="font-bold text-white">{item.app_name || 'غير محدد'}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-slate-400 block mb-1">منصة التطبيق:</span>
                  <span className="font-bold text-white">{item.platform || 'غير محدد'}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-slate-400 block mb-1">نوع التطبيق:</span>
                  <span className="font-bold text-white">{item.app_type || 'غير محدد'}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-slate-400 block mb-1">خطة الدفع:</span>
                  <span className="font-bold text-white">{item.payment_plan || 'full'}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 sm:col-span-2">
                  <span className="text-slate-400 block mb-1">المبلغ التقديري:</span>
                  <span className="font-bold text-[#f59e0b] font-mono text-sm">
                    {item.amount ? `${Number(item.amount).toLocaleString()} ريال` : 'حسب التقييم'}
                  </span>
                </div>
              </>
            )}

            {type === 'ai' && (
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 sm:col-span-2">
                <span className="text-slate-400 block mb-1">فكرة المشروع أو المشكلة:</span>
                <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                  {item.idea || 'لا يوجد وصف'}
                </p>
              </div>
            )}
          </div>

          {/* Details / Notes / Ideas for websites & apps */}
          {(item.project_details || item.notes || (type === 'application' && item.idea)) && (
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
              <span className="text-slate-400 block mb-1 font-semibold">تفاصيل وملاحظات إضافية:</span>
              <p className="text-slate-200 leading-relaxed whitespace-pre-line">
                {item.project_details || item.notes || item.idea}
              </p>
            </div>
          )}
        </div>

        {/* Attached Files (Cloud Storage) */}
        <div className="space-y-3 mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#10b981]" />
              الملفات السحابية المرفقة ({files.length})
            </span>
            <span className="text-[10px] text-emerald-400">Supabase Storage</span>
          </h4>

          {files.length === 0 ? (
            <p className="text-xs text-slate-500 p-3 rounded-xl bg-white/[0.01] border border-white/5">
              لم يقم العميل بإرفاق أي ملفات في هذا الطلب.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {files.map((f, i) => (
                <a
                  key={i}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-[#5de1fa]/10 border border-white/10 hover:border-[#5de1fa]/30 transition-all text-xs group"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <FileText className="w-4 h-4 text-[#5de1fa] shrink-0" />
                    <span className="truncate text-slate-200 group-hover:text-white">
                      {f.name || `ملف مرفق ${i + 1}`}
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#5de1fa] shrink-0" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="pt-5 border-t border-white/10 flex items-center justify-between">
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-semibold cursor-pointer disabled:opacity-50 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>حذف السجل</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-all cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
