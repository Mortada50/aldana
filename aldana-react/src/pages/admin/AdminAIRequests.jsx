import React, { useEffect, useState, useCallback } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import OrderDetailsModal from '../../components/admin/OrderDetailsModal';
import {
  getAdminAIRequests,
  updateAdminAIRequestStatus,
  deleteAdminAIRequest,
} from '../../services/adminOrdersService';
import {
  Cpu,
  Search,
  Eye,
  FileText,
  Phone,
  Sparkles,
} from 'lucide-react';

export default function AdminAIRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedReq, setSelectedReq] = useState(null);

  const fetchAIRequests = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setIsRefreshing(true);
    try {
      const res = await getAdminAIRequests();
      if (res && res.success) {
        setRequests(res.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch AI requests:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchAIRequests();
  }, [fetchAIRequests]);

  const handleStatusChange = async (id, newStatus) => {
    await updateAdminAIRequestStatus(id, newStatus);
    setRequests((prev) =>
      prev.map((r) =>
        (r.id === id || r.request_number === id) ? { ...r, status: newStatus } : r
      )
    );
  };

  const handleDeleteRequest = async (id) => {
    await deleteAdminAIRequest(id);
    setRequests((prev) => prev.filter((r) => r.id !== id && r.request_number !== id));
  };

  const filteredRequests = requests.filter((r) => {
    const matchesStatus = statusFilter === 'all' || (r.status || 'قيد المراجعة') === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.request_number?.toLowerCase().includes(q) ||
      r.idea?.toLowerCase().includes(q) ||
      r.phone?.includes(q);
    return matchesStatus && matchesSearch;
  });

  const pendingCount = requests.filter((r) => !r.status || r.status === 'قيد المراجعة').length;

  return (
    <AdminLayout
      onRefresh={() => fetchAIRequests(true)}
      isRefreshing={isRefreshing}
      pageTitle="إدارة طلبات وحلول الذكاء الاصطناعي"
    >
      {/* Top Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <p className="text-xs text-slate-400 font-semibold mb-1">إجمالي طلبات الذكاء الاصطناعي</p>
          <p className="text-2xl font-bold text-white">{requests.length}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <p className="text-xs text-slate-400 font-semibold mb-1">أفكار واستشارات قيد الدراسة</p>
          <p className="text-2xl font-bold text-purple-400">{pendingCount}</p>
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
                    ? 'bg-[#a855f7]/20 border-[#a855f7] text-[#a855f7]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {st === 'all' ? 'جميع الأفكار' : st}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="بحث برقم الطلب، الفكرة، الهاتف..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 pr-9 pl-3 py-1.5 text-xs bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#a855f7]/50"
            />
          </div>
        </div>

        {/* AI Requests Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold bg-white/[0.01]">
                <th className="py-3.5 px-4 lg:px-6">رقم الطلب</th>
                <th className="py-3.5 px-4">الفكرة / التحدي المطلوب حله</th>
                <th className="py-3.5 px-4">هاتف التواصل</th>
                <th className="py-3.5 px-4">الملفات المرفقة</th>
                <th className="py-3.5 px-4">الحالة</th>
                <th className="py-3.5 px-4">تاريخ التقديم</th>
                <th className="py-3.5 px-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-400">
                    جاري تحميل استشارات الذكاء الاصطناعي...
                  </td>
                </tr>
              ) : filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-400">
                    لا توجد طلبات ذكاء اصطناعي مطابقة
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => {
                  const filesCount = Array.isArray(req.files) ? req.files.length : (req.file_url ? 1 : 0);
                  return (
                    <tr key={req.id || req.request_number} className="hover:bg-white/[0.02]">
                      <td className="py-4 px-4 lg:px-6 font-mono font-bold text-white">
                        {req.request_number}
                      </td>
                      <td className="py-4 px-4">
                        <p className="text-white font-medium line-clamp-2 max-w-md">
                          {req.idea || '—'}
                        </p>
                      </td>
                      <td className="py-4 px-4 font-mono text-slate-300" dir="ltr">
                        {req.phone || '—'}
                      </td>
                      <td className="py-4 px-4">
                        {filesCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#a855f7]/10 text-[#a855f7] border border-[#a855f7]/30 text-[10px]">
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
                            req.status === 'مكتمل'
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : req.status === 'ملغي'
                              ? 'bg-red-500/15 text-red-400 border-red-500/30'
                              : 'bg-purple-500/15 text-purple-400 border-purple-500/30'
                          }`}
                        >
                          {req.status || 'قيد المراجعة'}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                        {req.created_at ? new Date(req.created_at).toLocaleDateString('ar-SA') : '—'}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => setSelectedReq(req)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#a855f7]/20 text-slate-300 hover:text-[#a855f7] border border-white/10 transition-all font-semibold cursor-pointer"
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
      {selectedReq && (
        <OrderDetailsModal
          item={selectedReq}
          type="ai"
          onClose={() => setSelectedReq(null)}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteRequest}
        />
      )}
    </AdminLayout>
  );
}
