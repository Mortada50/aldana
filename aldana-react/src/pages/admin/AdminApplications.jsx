import React, { useEffect, useState, useCallback } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import OrderDetailsModal from '../../components/admin/OrderDetailsModal';
import {
  getAdminApplications,
  updateAdminApplicationStatus,
  deleteAdminApplication,
} from '../../services/adminOrdersService';
import {
  Smartphone,
  Search,
  Eye,
  FileText,
  DollarSign,
  Layers,
} from 'lucide-react';

export default function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);

  const fetchApps = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setIsRefreshing(true);
    try {
      const res = await getAdminApplications();
      if (res && res.success) {
        setApplications(res.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch applications:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchApps();
  }, [fetchApps]);

  const handleStatusChange = async (id, newStatus) => {
    await updateAdminApplicationStatus(id, newStatus);
    setApplications((prev) =>
      prev.map((a) =>
        (a.id === id || a.order_number === id) ? { ...a, status: newStatus } : a
      )
    );
  };

  const handleDeleteApp = async (id) => {
    await deleteAdminApplication(id);
    setApplications((prev) => prev.filter((a) => a.id !== id && a.order_number !== id));
  };

  const filteredApps = applications.filter((a) => {
    const matchesStatus = statusFilter === 'all' || (a.status || 'قيد المراجعة') === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      a.order_number?.toLowerCase().includes(q) ||
      a.app_name?.toLowerCase().includes(q) ||
      a.name?.toLowerCase().includes(q) ||
      a.phone?.includes(q);
    return matchesStatus && matchesSearch;
  });

  const totalRevenue = applications.reduce((sum, a) => sum + (Number(a.amount) || 0), 0);
  const pendingCount = applications.filter((a) => !a.status || a.status === 'قيد المراجعة').length;

  return (
    <AdminLayout
      onRefresh={() => fetchApps(true)}
      isRefreshing={isRefreshing}
      pageTitle="إدارة مشاريع وتطبيقات الجوال"
    >
      {/* Top Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <p className="text-xs text-slate-400 font-semibold mb-1">إجمالي طلبات التطبيقات</p>
          <p className="text-2xl font-bold text-white">{applications.length}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <p className="text-xs text-slate-400 font-semibold mb-1">طلبات قيد المراجعة</p>
          <p className="text-2xl font-bold text-amber-400">{pendingCount}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <p className="text-xs text-slate-400 font-semibold mb-1">إجمالي المبالغ التقديرية</p>
          <p className="text-2xl font-bold text-[#f59e0b] font-mono">{totalRevenue.toLocaleString()} ريال</p>
        </div>
      </div>

      {/* Table Section */}
      <div className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden">
        {/* Filter & Search Bar */}
        <div className="p-5 border-b border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {['all', 'قيد المراجعة', 'قيد التنفيذ', 'مكتمل', 'ملغي'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  statusFilter === st
                    ? 'bg-[#f59e0b]/20 border-[#f59e0b] text-[#f59e0b]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {st === 'all' ? 'جميع التطبيقات' : st}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="بحث برقم الطلب، اسم التطبيق، العميل..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 pr-9 pl-3 py-1.5 text-xs bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#f59e0b]/50"
            />
          </div>
        </div>

        {/* Applications Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold bg-white/[0.01]">
                <th className="py-3.5 px-4 lg:px-6">رقم الطلب</th>
                <th className="py-3.5 px-4">اسم التطبيق</th>
                <th className="py-3.5 px-4">العميل / الهاتف</th>
                <th className="py-3.5 px-4">المنصة والنوع</th>
                <th className="py-3.5 px-4">المبلغ</th>
                <th className="py-3.5 px-4">الملفات</th>
                <th className="py-3.5 px-4">الحالة</th>
                <th className="py-3.5 px-4">التاريخ</th>
                <th className="py-3.5 px-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan="9" className="py-12 text-center text-slate-400">
                    جاري تحميل طلبات التطبيقات...
                  </td>
                </tr>
              ) : filteredApps.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-12 text-center text-slate-400">
                    لا توجد مشاريع مطابقة
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => {
                  const filesCount = Array.isArray(app.files) ? app.files.length : (app.file_url ? 1 : 0);
                  return (
                    <tr key={app.id || app.order_number} className="hover:bg-white/[0.02]">
                      <td className="py-4 px-4 lg:px-6 font-mono font-bold text-white">
                        {app.order_number}
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-white text-sm">{app.app_name || 'بدون اسم'}</div>
                        <div className="text-[10px] text-slate-400 truncate max-w-xs">{app.idea}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-slate-200">{app.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5" dir="ltr">
                          {app.phone}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-300">
                        <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono">
                          {app.platform || 'iOS / Android'}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono font-bold text-[#f59e0b]">
                        {app.amount ? `${Number(app.amount).toLocaleString()} ر.س` : '—'}
                      </td>
                      <td className="py-4 px-4">
                        {filesCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30 text-[10px]">
                            <FileText className="w-3 h-3" />
                            {filesCount} ملف
                          </span>
                        ) : (
                          <span className="text-slate-600">—</span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                            app.status === 'مكتمل'
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : app.status === 'ملغي'
                              ? 'bg-red-500/15 text-red-400 border-red-500/30'
                              : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                          }`}
                        >
                          {app.status || 'قيد المراجعة'}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                        {app.created_at ? new Date(app.created_at).toLocaleDateString('ar-SA') : '—'}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => setSelectedApp(app)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#f59e0b]/20 text-slate-300 hover:text-[#f59e0b] border border-white/10 transition-all font-semibold cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>عرض</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details & Status Modal */}
      {selectedApp && (
        <OrderDetailsModal
          item={selectedApp}
          type="application"
          onClose={() => setSelectedApp(null)}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteApp}
        />
      )}
    </AdminLayout>
  );
}
