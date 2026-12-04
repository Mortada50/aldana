import React from 'react';
import { Menu, RefreshCw, LogOut, Shield, Database, Radio } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export default function AdminHeader({ onOpenSidebar, onRefresh, isRefreshing, title }) {
  const { admin, logout } = useAdminAuth();

  return (
    <header className="sticky top-0 z-30 bg-[#07111c]/80 backdrop-blur-md border-b border-white/10 px-3 sm:px-4 lg:px-8 py-3.5 flex items-center justify-between gap-2">
      {/* Right Side: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-white/10 shrink-0"
          aria-label="فتح القائمة"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-base sm:text-lg lg:text-xl font-bold text-white truncate">
            {title || 'لوحة التحكم والتحليلات'}
          </h1>
          <p className="hidden sm:block text-xs text-slate-400 mt-0.5 truncate">
            متابعة فورية للطلبات، العقود، والملفات السحابية
          </p>
        </div>
      </div>

      {/* Left Side: System Status, Refresh, and User Profile */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {/* Supabase Status Pill */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Supabase Cloud متصل</span>
        </div>

        {/* Live Refresh Button */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-all flex items-center gap-2 text-xs font-semibold disabled:opacity-50 cursor-pointer"
          title="تحديث البيانات فوراً"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#5de1fa]' : ''}`} />
          <span className="hidden sm:inline">تحديث</span>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-2.5 pl-2 border-r border-white/10 pr-2 sm:pr-4">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#5de1fa]/20 to-[#f59e0b]/20 border border-[#5de1fa]/40 flex items-center justify-center text-[#5de1fa]">
            <Shield className="w-4 h-4" />
          </div>
          <div className="hidden xl:block text-right">
            <p className="text-xs font-bold text-white leading-tight">
              {admin?.name || 'المدير العام'}
            </p>
            <p className="text-[10px] text-slate-400">{admin?.email}</p>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          title="تسجيل الخروج"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">خروج</span>
        </button>
      </div>
    </header>
  );
}
