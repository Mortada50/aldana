import React, { useEffect, useState, useCallback } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import OrderDetailsModal from '../../components/admin/OrderDetailsModal';
import {
  getAdminOrders,
  updateAdminOrderStatus,
  deleteAdminOrder,
} from '../../services/adminOrdersService';
import {
  Globe,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  DollarSign,
  Phone,
} from 'lucide-react';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setIsRefreshing(true);
    try {
      const res = await getAdminOrders();
      if (res && res.success) {
        setOrders(res.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleStatusChange = async (id, newStatus) => {
    await updateAdminOrderStatus(id, newStatus);
    setOrders((prev) =>
      prev.map((o) =>
        (o.id === id || o.order_number === id) ? { ...o, status: newStatus } : o
      )
    );
  };

  const handleDeleteOrder = async (id) => {
    await deleteAdminOrder(id);
    setOrders((prev) => prev.filter((o) => o.id !== id && o.order_number !== id));
  };

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === 'all' || (o.status || 'قيد المراجعة') === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      o.order_number?.toLowerCase().includes(q) ||
      o.name?.toLowerCase().includes(q) ||
      o.phone?.includes(q) ||
      o.package_name?.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
  const pendingCount = orders.filter((o) => !o.status || o.status === 'قيد المراجعة').length;

  return (
    <AdminLayout
      onRefresh={() => fetchOrders(true)}
      isRefreshing={isRefreshing}
      pageTitle="إدارة طلبات المواقع الإلكترونية"
    >
      {/* Top Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <p className="text-xs text-slate-400 font-semibold mb-1">إجمالي طلبات المواقع</p>
          <p className="text-2xl font-bold text-white">{orders.length}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <p className="text-xs text-slate-400 font-semibold mb-1">طلبات قيد المراجعة</p>
          <p className="text-2xl font-bold text-amber-400">{pendingCount}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <p className="text-xs text-slate-400 font-semibold mb-1">إجمالي مبالغ الباقات</p>
          <p className="text-2xl font-bold text-[#5de1fa] font-mono">{totalRevenue.toLocaleString()} ريال</p>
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
                    ? 'bg-[#5de1fa]/20 border-[#5de1fa] text-[#5de1fa]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {st === 'all' ? 'جميع الطلبات' : st}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="بحث برقم الطلب، الاسم، الهاتف..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 pr-9 pl-3 py-1.5 text-xs bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#5de1fa]/50"
            />
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold bg-white/[0.01]">
                <th className="py-3.5 px-4 lg:px-6">رقم الطلب</th>
                <th className="py-3.5 px-4">العميل</th>
                <th className="py-3.5 px-4">الباقة المختارة</th>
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
                  <td colSpan="8" className="py-12 text-center text-slate-400">
                    جاري تحميل طلبات المواقع...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-slate-400">
                    لا توجد طلبات مطابقة
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const filesCount = Array.isArray(order.files) ? order.files.length : (order.file_url ? 1 : 0);
                  return (
                    <tr key={order.id || order.order_number} className="hover:bg-white/[0.02]">
                      <td className="py-4 px-4 lg:px-6 font-mono font-bold text-white">
                        {order.order_number}
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-white">{order.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5" dir="ltr">
                          {order.phone}
                        </div>
                      </td>
                      <td className="py-4 px-4 font-medium text-slate-300">
                        {order.package_name || 'غير محدد'}
                      </td>
                      <td className="py-4 px-4 font-mono font-bold text-[#5de1fa]">
                        {order.amount ? `${Number(order.amount).toLocaleString()} ر.س` : '—'}
                      </td>
                      <td className="py-4 px-4">
                        {filesCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#5de1fa]/10 text-[#5de1fa] border border-[#5de1fa]/30 text-[10px]">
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
                            order.status === 'مكتمل'
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : order.status === 'ملغي'
                              ? 'bg-red-500/15 text-red-400 border-red-500/30'
                              : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                          }`}
                        >
                          {order.status || 'قيد المراجعة'}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                        {order.created_at ? new Date(order.created_at).toLocaleDateString('ar-SA') : '—'}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#5de1fa]/20 text-slate-300 hover:text-[#5de1fa] border border-white/10 transition-all font-semibold cursor-pointer"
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
      {selectedOrder && (
        <OrderDetailsModal
          item={selectedOrder}
          type="website"
          onClose={() => setSelectedOrder(null)}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteOrder}
        />
      )}
    </AdminLayout>
  );
}
