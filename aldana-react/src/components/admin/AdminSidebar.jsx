import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Globe,
  Smartphone,
  Cpu,
  FolderLock,
  Tag,
  ExternalLink,
  X,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export default function AdminSidebar({ isOpen, onClose, stats }) {
  const navItems = [
    {
      title: 'نظرة عامة',
      path: ROUTES.ADMIN_DASHBOARD,
      icon: LayoutDashboard,
      badge: stats?.totalRequests,
      color: 'text-[#5de1fa]',
    },
    {
      title: 'طلبات المواقع',
      path: '/admin/orders',
      icon: Globe,
      badge: stats?.breakdown?.websites?.count,
      color: 'text-[#5de1fa]',
    },
    {
      title: 'طلبات التطبيقات',
      path: '/admin/applications',
      icon: Smartphone,
      badge: stats?.breakdown?.applications?.count,
      color: 'text-[#f59e0b]',
    },
    {
      title: 'حلول الذكاء الاصطناعي',
      path: '/admin/ai-requests',
      icon: Cpu,
      badge: stats?.breakdown?.aiSolutions?.count,
      color: 'text-[#a855f7]',
    },
    {
      title: 'الملفات السحابية',
      path: '/admin/storage',
      icon: FolderLock,
      badge: stats?.totalFilesCount,
      color: 'text-[#10b981]',
    },
    {
      title: 'الباقات والتسعير',
      path: '/admin/pricing',
      icon: Tag,
      color: 'text-[#efb63f]',
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 right-0 h-screen w-72 bg-[#08121f]/95 border-l border-white/10 z-50 flex flex-col transition-transform duration-300 ease-in-out backdrop-blur-xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <Link to={ROUTES.ADMIN_DASHBOARD} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5de1fa]/20 to-[#f59e0b]/20 border border-[#5de1fa]/40 flex items-center justify-center text-[#5de1fa]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-wider text-white flex items-center gap-1.5">
                الدانة <span className="text-[#5de1fa] text-xs font-normal">الأدمن</span>
              </span>
              <p className="text-[11px] text-slate-400">لوحة الإدارة والتحكم الذكية</p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            القائمة الرئيسية
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === ROUTES.ADMIN_DASHBOARD}
                onClick={() => {
                  if (window.innerWidth < 1024) onClose();
                }}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#5de1fa]/15 to-transparent text-[#5de1fa] border-r-2 border-[#5de1fa]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${item.color}`} />
                  <span>{item.title}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-white/10 text-slate-200">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <Link
            to={ROUTES.HOME}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-[#5de1fa]" />
              زيارة موقع الدانة
            </span>
            <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-400">علني</span>
          </Link>

          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">أمان الجلسة مشفر</p>
              <p className="text-[10px] text-slate-400">JWT Token نشط</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
