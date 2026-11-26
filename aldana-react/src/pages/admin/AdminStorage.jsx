import React, { useEffect, useState, useCallback } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  getAdminStorageFiles,
  deleteAdminStorageFile,
  downloadAdminExport,
} from '../../services/adminStorageService';
import {
  FolderLock,
  Search,
  Download,
  ExternalLink,
  Trash2,
  FileText,
  Copy,
  Check,
  FileSpreadsheet,
  Globe,
  Smartphone,
  Cpu,
  HardDrive,
  Sparkles,
} from 'lucide-react';

export default function AdminStorage() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [folderFilter, setFolderFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedPath, setCopiedPath] = useState(null);
  const [exportingType, setExportingType] = useState(null);

  const fetchFiles = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setIsRefreshing(true);
    try {
      const res = await getAdminStorageFiles();
      if (res && res.success) {
        setFiles(res.files || []);
      }
    } catch (err) {
      console.error('Failed to fetch storage files:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  const handleDeleteFile = async (storagePath) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الملف سحابياً من حاوية التخزين؟')) return;
    try {
      await deleteAdminStorageFile(storagePath);
      setFiles((prev) => prev.filter((f) => f.storagePath !== storagePath));
    } catch (err) {
      alert('فشل حذف الملف من التخزين السحابي');
    }
  };

  const handleCopyLink = (url, storagePath) => {
    navigator.clipboard.writeText(url);
    setCopiedPath(storagePath);
    setTimeout(() => setCopiedPath(null), 2000);
  };

  const handleExport = async (type) => {
    setExportingType(type);
    try {
      await downloadAdminExport(type);
    } catch (err) {
      alert('فشل في تصدير البيانات كملف CSV');
    } finally {
      setExportingType(null);
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return '0 بايت';
    const k = 1024;
    const sizes = ['بايت', 'ك.ب', 'م.ب', 'ج.ب'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredFiles = files.filter((f) => {
    const matchesFolder = folderFilter === 'all' || f.folder === folderFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = !q || f.name?.toLowerCase().includes(q) || f.folder?.toLowerCase().includes(q);
    return matchesFolder && matchesSearch;
  });

  const websitesCount = files.filter((f) => f.folder === 'websites').length;
  const appsCount = files.filter((f) => f.folder === 'applications').length;
  const aiCount = files.filter((f) => f.folder === 'ai-solutions').length;

  return (
    <AdminLayout
      onRefresh={() => fetchFiles(true)}
      isRefreshing={isRefreshing}
      pageTitle="مركز إدارة الملفات السحابية والتصدير"
    >
      {/* Top Storage Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-semibold">إجمالي الملفات السحابية</span>
            <HardDrive className="w-5 h-5 text-[#5de1fa]" />
          </div>
          <p className="text-2xl font-bold text-white">{files.length}</p>
          <p className="text-[11px] text-slate-500 mt-1">حاوية aldana-files</p>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-semibold">ملفات المواقع (Websites)</span>
            <Globe className="w-5 h-5 text-[#5de1fa]" />
          </div>
          <p className="text-2xl font-bold text-[#5de1fa]">{websitesCount}</p>
          <p className="text-[11px] text-slate-500 mt-1">مجلد websites/</p>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-semibold">ملفات التطبيقات (Apps)</span>
            <Smartphone className="w-5 h-5 text-[#f59e0b]" />
          </div>
          <p className="text-2xl font-bold text-[#f59e0b]">{appsCount}</p>
          <p className="text-[11px] text-slate-500 mt-1">مجلد applications/</p>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-semibold">ملفات الذكاء الاصطناعي</span>
            <Cpu className="w-5 h-5 text-[#a855f7]" />
          </div>
          <p className="text-2xl font-bold text-[#a855f7]">{aiCount}</p>
          <p className="text-[11px] text-slate-500 mt-1">مجلد ai-solutions/</p>
        </div>
      </div>

      {/* Data Export Center */}
      <section className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-white/[0.04] to-white/[0.01] border border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-2.5 mb-2">
          <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-bold text-white">مركز تصدير البيانات (Excel / CSV)</h3>
        </div>
        <p className="text-xs text-slate-400 mb-5">
          تصدير سجلات وحجوزات العملاء مباشرة بترميز UTF-8 المتوافق بالكامل مع مايكروسوفت إكسل باللغة العربية
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => handleExport('orders')}
            disabled={exportingType === 'orders'}
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-[#5de1fa]/15 text-slate-200 hover:text-white border border-white/10 hover:border-[#5de1fa]/40 transition-all text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <span className="flex items-center gap-2">
              <Download className="w-4 h-4 text-[#5de1fa]" />
              تصدير طلبات المواقع
            </span>
            <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded text-slate-400">CSV</span>
          </button>

          <button
            onClick={() => handleExport('applications')}
            disabled={exportingType === 'applications'}
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-[#f59e0b]/15 text-slate-200 hover:text-white border border-white/10 hover:border-[#f59e0b]/40 transition-all text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <span className="flex items-center gap-2">
              <Download className="w-4 h-4 text-[#f59e0b]" />
              تصدير طلبات التطبيقات
            </span>
            <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded text-slate-400">CSV</span>
          </button>

          <button
            onClick={() => handleExport('ai-requests')}
            disabled={exportingType === 'ai-requests'}
            className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-[#a855f7]/15 text-slate-200 hover:text-white border border-white/10 hover:border-[#a855f7]/40 transition-all text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <span className="flex items-center gap-2">
              <Download className="w-4 h-4 text-[#a855f7]" />
              تصدير حلول الذكاء الاصطناعي
            </span>
            <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded text-slate-400">CSV</span>
          </button>
        </div>
      </section>

      {/* Storage Files Table Section */}
      <section className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden">
        {/* Controls */}
        <div className="p-5 border-b border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'جميع المجلدات' },
              { id: 'websites', label: 'المواقع (websites)' },
              { id: 'applications', label: 'التطبيقات (apps)' },
              { id: 'ai-solutions', label: 'الذكاء الاصطناعي (ai)' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFolderFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  folderFilter === f.id
                    ? 'bg-[#10b981]/20 border-[#10b981] text-[#10b981]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="بحث باسم الملف أو المجلد..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 pr-9 pl-3 py-1.5 text-xs bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#10b981]/50"
            />
          </div>
        </div>

        {/* Files Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold bg-white/[0.01]">
                <th className="py-3.5 px-4 lg:px-6">اسم الملف</th>
                <th className="py-3.5 px-4">المجلد</th>
                <th className="py-3.5 px-4">الحجم التقديري</th>
                <th className="py-3.5 px-4">تاريخ الرفع</th>
                <th className="py-3.5 px-4 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-400">
                    جاري تحميل ملفات التخزين السحابي...
                  </td>
                </tr>
              ) : filteredFiles.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-400">
                    لا توجد ملفات مرفوعة في هذا المجلد
                  </td>
                </tr>
              ) : (
                filteredFiles.map((file) => (
                  <tr key={file.storagePath} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-4 lg:px-6 font-medium text-white">
                      <div className="flex items-center gap-2.5 max-w-sm truncate">
                        <FileText className="w-4 h-4 text-[#5de1fa] shrink-0" />
                        <span className="truncate" title={file.name}>
                          {file.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className="px-2 py-0.5 rounded text-[10px] font-semibold"
                        style={{
                          backgroundColor: `${file.folderColor}20`,
                          color: file.folderColor,
                        }}
                      >
                        {file.folderLabel}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-300 font-mono">
                      {formatFileSize(file.size)}
                    </td>
                    <td className="py-4 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                      {file.createdAt ? new Date(file.createdAt).toLocaleString('ar-SA') : '—'}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-[#5de1fa]/20 text-slate-300 hover:text-[#5de1fa] transition-all"
                          title="معاينة وفتح الملف"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <button
                          onClick={() => handleCopyLink(file.url, file.storagePath)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                          title="نسخ الرابط العام"
                        >
                          {copiedPath === file.storagePath ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          onClick={() => handleDeleteFile(file.storagePath)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all cursor-pointer"
                          title="حذف الملف نهائياً"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}
