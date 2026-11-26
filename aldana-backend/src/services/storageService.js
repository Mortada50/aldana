/**
 * src/services/storageService.js
 * خدمة رفع وإدارة الملفات السحابية في Supabase Storage
 */
const supabase = require('../config/supabase');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const BUCKET_NAME = 'aldana-files';

/**
 * رفع ملف واحد إلى حاوية التخزين السحابي
 */
async function uploadToSupabase(file, folder = 'general') {
  if (!file || !file.buffer) {
    throw new Error('بيانات الملف غير متوفرة');
  }

  const ext = path.extname(file.originalname).toLowerCase();
  const baseName = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
  const filePath = `${folder}/${Date.now()}_${uuidv4().substring(0, 8)}_${baseName}${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: true,
    });

  if (error) {
    console.error(`[StorageService] خطأ في رفع الملف ${file.originalname}:`, error.message);
    throw new Error(`تعذر رفع الملف ${file.originalname} سحابياً: ${error.message}`);
  }

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filePath);

  return {
    originalName: file.originalname,
    url: urlData.publicUrl,
    storagePath: filePath,
    size: file.size,
    mimetype: file.mimetype,
  };
}

/**
 * رفع عدة ملفات متتابعة إلى Supabase Storage
 */
async function uploadMultipleFiles(files, folder = 'general') {
  if (!files || !Array.isArray(files) || files.length === 0) {
    return [];
  }

  const results = [];
  for (const file of files) {
    try {
      const uploaded = await uploadToSupabase(file, folder);
      results.push(uploaded);
    } catch (err) {
      console.error(`[StorageService] تجاوز ملف فشل رفعه: ${file.originalname}`, err.message);
    }
  }

  return results;
}

/**
 * جلب قائمة الملفات السحابية من جميع المجلدات في Supabase Storage
 */
async function listAllBucketFiles() {
  const folders = [
    { key: 'websites', label: 'المواقع الإلكترونية', color: '#5de1fa' },
    { key: 'applications', label: 'مشاريع التطبيقات', color: '#f59e0b' },
    { key: 'ai-solutions', label: 'حلول الذكاء الاصطناعي', color: '#a855f7' },
  ];

  let allFiles = [];

  for (const f of folders) {
    try {
      const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .list(f.key, { limit: 100, sortBy: { column: 'created_at', order: 'desc' } });

      if (error) {
        console.warn(`[StorageService] تنبيه أثناء قراءة مجلد ${f.key}:`, error.message);
        continue;
      }

      if (data && Array.isArray(data)) {
        // تصفية العناصر الفارغة أو .emptyFolderPlaceholder
        const cleanFiles = data.filter((item) => item.name && !item.name.startsWith('.'));
        cleanFiles.forEach((file) => {
          const filePath = `${f.key}/${file.name}`;
          const { data: urlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

          allFiles.push({
            id: file.id || filePath,
            name: file.name,
            folder: f.key,
            folderLabel: f.label,
            folderColor: f.color,
            size: file.metadata?.size || 0,
            mimetype: file.metadata?.mimetype || 'application/octet-stream',
            createdAt: file.created_at || new Date().toISOString(),
            storagePath: filePath,
            url: urlData.publicUrl,
          });
        });
      }
    } catch (err) {
      console.error(`[StorageService] خطأ في قراءة مجلد ${f.key}:`, err.message);
    }
  }

  // ترتيب الملفات تنازلياً حسب وقت الإنشاء
  return allFiles.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

/**
 * حذف ملف سحابي من الحاوية
 */
async function deleteBucketFile(storagePath) {
  if (!storagePath) throw new Error('مسار الملف مطلوب');
  const { error } = await supabase.storage.from(BUCKET_NAME).remove([storagePath]);
  if (error) throw error;
  return true;
}

module.exports = {
  uploadToSupabase,
  uploadMultipleFiles,
  listAllBucketFiles,
  deleteBucketFile,
};
