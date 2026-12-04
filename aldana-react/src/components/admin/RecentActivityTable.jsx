import React, { useState } from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Search,
  Filter,
  Download,
  Phone,
  Mail,
} from 'lucide-react';

export default function RecentActivityTable({ activities = [], loading }) {
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = activities.filter((item) => {
    const matchesFilter = filterType === 'all' || item.type === filterType;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.orderNumber?.toLowerCase().includes(q) ||
      item.clientName?.toLowerCase().includes(q) ||
      item.phone?.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'مكتمل':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {status}
          </span>
        );
      case 'ملغي':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/15 text-red-400 border border-red-500/30">
            <AlertCircle className="w-3.5 h-3.5" />
            {status}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <Clock className="w-3.5 h-3.5" />
            {status || 'قيد المراجعة'}
          </span>
        );
    }
  };

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr || '—';
    }
  };

  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-5 lg:p-6 border-b border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>أحدث الطلبات والنشاطات</span>
            <span className="px-2 py-0.5 text-xs rounded-full bg-white/10 text-slate-300 font-normal">
              {filtered.length} طلب
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            موجز موحد للطلبات الواردة عبر نماذج حجز المواقع والتطبيقات وحلول الذكاء الاصطناعي
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterType === 'all'
                  ? 'bg-[#5de1fa]/20 text-[#5de1fa] font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setFilterType('website')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterType === 'website'
                  ? 'bg-[#5de1fa]/20 text-[#5de1fa] font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              مواقع
            </button>
            <button
              onClick={() => setFilterType('application')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterType === 'application'
                  ? 'bg-[#f59e0b]/20 text-[#f59e0b] font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              تطبيقات
            </button>
            <button
              onClick={() => setFilterType('ai')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterType === 'ai'
                  ? 'bg-[#a855f7]/20 text-[#a855f7] font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ذكاء اصطناعي
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-auto">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="بحث برقم الطلب، العميل..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-56 pr-9 pl-3 py-1.5 text-xs bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#5de1fa]/50"
            />
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 font-semibold bg-white/[0.01]">
              <th className="py-3.5 px-4 lg:px-6">رقم الطلب</th>
              <th className="py-3.5 px-4">العميل / التواصل</th>
              <th className="py-3.5 px-4">نوع الخدمة والباقة</th>
              <th className="py-3.5 px-4">المبلغ التقديري</th>
              <th className="py-3.5 px-4">الملفات المرفقة</th>
              <th className="py-3.5 px-4">الحالة</th>
              <th className="py-3.5 px-4">تاريخ التقديم</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading ? (
              <tr>
                <td colSpan="7" className="py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="w-6 h-6 border-2 border-[#5de1fa]/30 border-t-[#5de1fa] rounded-full animate-spin" />
                    <span>جاري تحميل أحدث الطلبات...</span>
                  </div>
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-12 text-center text-slate-400">
                  لا توجد طلبات مطابقة حالياً
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  {/* Order Number */}
                  <td className="py-4 px-4 lg:px-6 font-mono font-bold text-white">
                    {item.orderNumber}
                  </td>

                  {/* Client Info */}
                  <td className="py-4 px-4">
                    <div className="font-semibold text-white">{item.clientName}</div>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400 font-mono">
                      {item.phone && (
                        <span className="flex items-center gap-1" dir="ltr">
                          <Phone className="w-3 h-3 text-slate-500" />
                          {item.phone}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Service Type & Package */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                        style={{
                          backgroundColor: `${item.typeColor}20`,
                          color: item.typeColor,
                        }}
                      >
                        {item.typeLabel}
                      </span>
                    </div>
                    <div className="text-slate-300 font-medium mt-1 truncate max-w-xs">
                      {item.packageName}
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="py-4 px-4">
                    {item.amount !== null && item.amount > 0 ? (
                      <span className="font-bold text-[#5de1fa] font-mono">
                        {item.amount.toLocaleString()} ريال
                      </span>
                    ) : (
                      <span className="text-slate-500">حسب التقييم</span>
                    )}
                  </td>

                  {/* Attached Files */}
                  <td className="py-4 px-4">
                    {item.filesCount > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {item.files?.slice(0, 2).map((file, idx) => (
                          <a
                            key={idx}
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#5de1fa]/10 hover:bg-[#5de1fa]/20 text-[#5de1fa] border border-[#5de1fa]/30 text-[10px] transition-all"
                            title={file.name || 'عرض الملف'}
                          >
                            <FileText className="w-3 h-3" />
                            <span>ملف {idx + 1}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ))}
                        {item.filesCount > 2 && (
                          <span className="px-1.5 py-1 text-[10px] text-slate-400">
                            +{item.filesCount - 2}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-slate-600">لا يوجد</span>
                    )}
                  </td>

                  {/* Status */}
                  <td className="py-4 px-4">{getStatusBadge(item.status)}</td>

                  {/* Date */}
                  <td className="py-4 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                    {formatDate(item.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
