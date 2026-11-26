// بيانات باقات المواقع - مستخرجة من hagz.html
export const WEB_PACKAGES = [
  {
    id: 'simple',
    name: 'الباقة البسيطة',
    price: 1650,
    colorClass: 'simple',
    features: [
      'تصميم 4 صفحات',
      'تصميم متجاوب مع جميع الأجهزة',
      'رفع المحتوى الأساسي',
      'دعم فني مجاني مرتين فقط',
    ],
  },
  {
    id: 'medium',
    name: 'الباقة المتوسطة',
    price: 3000,
    colorClass: 'medium',
    features: [
      'تصميم 6 صفحات',
      'تصميم متجاوب مع جميع الأجهزة',
      'رفع وتنظيم المحتوى',
      'تحسين محركات البحث SEO',
      'دعم فني لمدة شهر',
    ],
  },
  {
    id: 'pro',
    name: 'الباقة الاحترافية',
    price: 5600,
    colorClass: 'pro',
    badge: 'الأكثر طلباً',
    features: [
      'تصميم صفحات غير محدودة',
      'تصميم متقدم واحترافي',
      'تحسين محركات البحث SEO',
      'ربط تحليلات الموقع',
      'نظام إدارة محتوى متكامل',
      'دعم فني لمدة 3 أشهر',
    ],
  },
];

// الإضافات الاختيارية - مستخرجة من booking.html
export const BOOKING_EXTRAS = [
  { id: 'payment', label: 'دفع إلكتروني', price: 0 },
  { id: 'whatsapp', label: 'ربط واتساب', price: 0 },
  { id: 'booking_sys', label: 'نظام حجز', price: 0 },
  { id: 'database', label: 'قاعدة بيانات', price: 0 },
];

// أنواع المواقع - مستخرجة من booking.html
export const WEBSITE_TYPES = [
  'موقع شركة',
  'متجر إلكتروني',
  'موقع شخصي',
  'منصة إلكترونية',
  'مدونة',
  'أخرى',
];

// طرق الدفع - مستخرجة من booking.html
export const PAYMENT_METHODS = [
  { value: 'apple-pay', label: 'Apple Pay' },
  { value: 'card', label: 'بطاقة بنكية' },
];
