// بيانات باقات التطبيقات - مستخرجة من تطبيقات.html
export const APP_PACKAGES = [
  {
    id: 'basic',
    name: 'الباقة الأساسية',
    price: '6,500 ريال',
    colorClass: 'basic',
    features: [
      '6–10 شاشات',
      'Android + iOS',
      'تسجيل دخول',
      'قاعدة بيانات',
      'إشعارات',
    ],
  },
  {
    id: 'popular',
    name: 'الباقة المتوسطة',
    price: '9,000 ريال',
    colorClass: 'popular',
    popular: true,
    popularLabel: 'الأكثر شيوعاً',
    features: [
      '10–20 شاشة',
      'Backend',
      'لوحة تحكم',
      'دفع إلكتروني',
      'إشعارات',
      'Android + iOS',
    ],
  },
  {
    id: 'advanced',
    name: 'الباقة المتقدمة',
    price: '15,000 ريال',
    colorClass: 'advanced',
    features: [
      'تطبيق متكامل',
      'لوحة تحكم متقدمة',
      'دفع',
      'خرائط / تتبع',
      'أدوار مستخدمين',
      'تكاملات',
    ],
  },
];

// بيانات أنواع التطبيقات - مستخرجة من start.html
export const APP_TYPES = [
  'تطبيق رياضي',
  'تطبيق مطاعم',
  'تطبيق تعليمي',
  'تطبيق شركات',
  'تطبيق تجارة إلكترونية',
  'تطبيق آخر',
];

// بيانات المنصات - مستخرجة من start.html
export const PLATFORMS = [
  'iOS',
  'Android',
  'iOS + Android',
];

// السعر الأساسي لنموذج start - ثابت في المشروع الأصلي
export const BASE_APP_PRICE = 9000;

// كود الخصم - مستخرج من start.html
export const COUPON_CODE = 'da77';
export const COUPON_DISCOUNT = 0.30;
