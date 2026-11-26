import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

export default function AdminLayout({ children, stats, onRefresh, isRefreshing, pageTitle }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#07111c] text-white font-['Cairo',sans-serif] relative flex flex-col"
    >
      {/* Background Decorative Ambient Gradients */}
      <div className="fixed top-0 right-1/4 w-[500px] h-[500px] bg-[#5de1fa]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-10 left-10 w-[450px] h-[450px] bg-[#f59e0b]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed top-1/2 left-1/3 w-[400px] h-[400px] bg-[#a855f7]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Sidebar (Fixed on Right in RTL) */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        stats={stats}
      />

      {/* Main Content Area (Offset by Sidebar width on lg+ screens) */}
      <div className="flex-1 flex flex-col lg:mr-72 relative z-10 transition-all">
        {/* Header */}
        <AdminHeader
          onOpenSidebar={() => setSidebarOpen(true)}
          onRefresh={onRefresh}
          isRefreshing={isRefreshing}
          title={pageTitle}
        />

        {/* Page Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Admin Footer */}
        <footer className="px-6 py-4 border-t border-white/5 text-center text-xs text-slate-500">
          منصة الدانة التقنية للحلول الرقمية والذكاء الاصطناعي — جميع الحقوق محفوظة {new Date().getFullYear()} ©
        </footer>
      </div>
    </div>
  );
}
