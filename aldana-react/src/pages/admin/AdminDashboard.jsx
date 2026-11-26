import React, { useEffect, useState, useCallback } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import MetricCard from '../../components/admin/MetricCard';
import RecentActivityTable from '../../components/admin/RecentActivityTable';
import { getDashboardStats } from '../../services/adminDashboardService';
import {
  Inbox,
  DollarSign,
  Clock,
  HardDrive,
  Globe,
  Smartphone,
  Cpu,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [data, setData] = useState({
    stats: null,
    recentActivity: [],
  });
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    else setIsRefreshing(true);
    setError(null);

    try {
      const res = await getDashboardStats();
      if (res && res.success) {
        setData({
          stats: res.stats,
          recentActivity: res.recentActivity || [],
        });
      } else {
        setError(res?.message || 'فشل في استرداد بيانات لوحة التحكم');
      }
    } catch (err) {
      console.error('Error fetching admin dashboard stats:', err);
      setError('تعذر الاتصال بالخادم لجلب الإحصائيات الحالية');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const stats = data.stats;

  return (
    <AdminLayout
      stats={stats}
      onRefresh={() => fetchStats(true)}
      isRefreshing={isRefreshing}
      pageTitle="لوحة التحكم والتحليلات"
    >
      {/* Error Alert if any */}
      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={() => fetchStats()}
            className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-xs font-semibold"
          >
            إعادة المحاولة
          </button>
        </div>
      )}

      {/* KPI Cards Grid */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#5de1fa]" />
            مؤشرات الأداء الرئيسية (KPIs)
          </h2>
          <span className="text-xs text-slate-400">تحديث فوري عبر Supabase</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <MetricCard
            title="إجمالي طلبات العملاء"
            value={loading ? '...' : (stats?.totalRequests || 0)}
            subtext="مواقع، تطبيقات، ذكاء اصطناعي"
            icon={Inbox}
            accentColor="#5de1fa"
            badgeText="كافة القنوات"
            badgeType="info"
          />

          <MetricCard
            title="الإيرادات التقديرية"
            value={
              loading
                ? '...'
                : `${(stats?.totalEstimatedRevenue || 0).toLocaleString()} ر.س`
            }
            subtext="مجموع مبالغ الحجوزات"
            icon={DollarSign}
            accentColor="#10b981"
            badgeText="عقود معتمدة"
            badgeType="success"
          />

          <MetricCard
            title="طلبات قيد المراجعة"
            value={loading ? '...' : (stats?.totalPending || 0)}
            subtext="تحتاج متابعة وتواصل"
            icon={Clock}
            accentColor="#f59e0b"
            badgeText="تتطلب إجراء"
            badgeType="warning"
          />

          <MetricCard
            title="الملفات السحابية المرفوعة"
            value={loading ? '...' : (stats?.totalFilesCount || 0)}
            subtext="مستندات وتصاميم العملاء"
            icon={HardDrive}
            accentColor="#a855f7"
            badgeText="Supabase Storage"
            badgeType="purple"
          />
        </div>
      </section>

      {/* Service Breakdown Cards */}
      <section className="mb-8">
        <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#f59e0b]" />
          توزيع الطلبات حسب القطاع
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {/* Websites Card */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#5de1fa]/30 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#5de1fa]/10 text-[#5de1fa] flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">حجز وتطوير المواقع</h3>
                  <p className="text-[11px] text-slate-400">باقات الويب ونماذج الحجز</p>
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#5de1fa]/10 text-[#5de1fa] font-bold">
                {stats?.breakdown?.websites?.count || 0} طلب
              </span>
            </div>
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-300">
              <span>إجمالي القيمة:</span>
              <span className="font-bold text-[#5de1fa] font-mono">
                {(stats?.breakdown?.websites?.revenue || 0).toLocaleString()} ريال
              </span>
            </div>
          </div>

          {/* Applications Card */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#f59e0b]/30 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#f59e0b]/10 text-[#f59e0b] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">مشاريع التطبيقات</h3>
                  <p className="text-[11px] text-slate-400">تطبيقات الجوال والمنصات</p>
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] font-bold">
                {stats?.breakdown?.applications?.count || 0} طلب
              </span>
            </div>
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-300">
              <span>إجمالي القيمة:</span>
              <span className="font-bold text-[#f59e0b] font-mono">
                {(stats?.breakdown?.applications?.revenue || 0).toLocaleString()} ريال
              </span>
            </div>
          </div>

          {/* AI Solutions Card */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#a855f7]/30 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#a855f7]/10 text-[#a855f7] flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">حلول الذكاء الاصطناعي</h3>
                  <p className="text-[11px] text-slate-400">أفكار واستشارات الأتمتة</p>
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#a855f7]/10 text-[#a855f7] font-bold">
                {stats?.breakdown?.aiSolutions?.count || 0} فكرة
              </span>
            </div>
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-300">
              <span>الحالة:</span>
              <span className="font-bold text-[#a855f7]">
                {stats?.breakdown?.aiSolutions?.pending || 0} قيد الدراسة
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Recent Orders & Activities Table */}
      <section>
        <RecentActivityTable
          activities={data.recentActivity}
          loading={loading}
        />
      </section>
    </AdminLayout>
  );
}
