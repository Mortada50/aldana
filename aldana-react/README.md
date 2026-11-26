# ALDANA React — إعادة بناء المشروع بـ React + Vite + Tailwind CSS

## نظرة عامة

هذا المشروع هو إعادة بناء كاملة لموقع **ALDANA SOFTWARE** باستخدام:
- **React 19** + **Vite 8**
- **Tailwind CSS 3**
- **React Router DOM 6**
- **JavaScript**

مع الحفاظ التام على التصميم الأصلي والمحتوى والوظائف.

---

## التثبيت والتشغيل

```bash
# تثبيت التبعيات
npm install

# تشغيل بيئة التطوير
npm run dev

# بناء الإنتاج
npm run build

# معاينة بناء الإنتاج
npm run preview
```

بعد تشغيل `npm run dev` يمكنك فتح: **http://localhost:5173**

---

## متغيرات البيئة

انسخ ملف `.env.example` وأعد تسميته `.env`:

```bash
cp .env.example .env
```

```env
VITE_API_BASE_URL=   # رابط الـ Backend عند الربط مستقبلاً
```

---

## بنية المشروع

```
aldana-react/
├── public/
│   └── assets/
│       ├── logo.png
│       ├── hero.jpg
│       ├── app-background.jpg
│       └── rav.png
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── NavbarLogo.jsx
│   │   │   ├── NavbarText.jsx
│   │   │   └── Footer.jsx
│   │   ├── home/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ServicesSection.jsx
│   │   │   ├── ExperienceSection.jsx
│   │   │   └── ContactBar.jsx
│   │   └── pricing/
│   │       ├── WebPackageCard.jsx
│   │       └── AppPlanCard.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── WebsitePackages.jsx
│   │   ├── WebsiteBooking.jsx
│   │   ├── AppPackages.jsx
│   │   ├── StartProject.jsx
│   │   └── AISolutions.jsx
│   │
│   ├── routes/AppRoutes.jsx
│   ├── services/
│   │   ├── api/httpClient.js
│   │   ├── api/endpoints.js
│   │   ├── bookingService.js
│   │   ├── applicationService.js
│   │   └── aiService.js
│   │
│   ├── constants/
│   │   ├── routes.js
│   │   ├── webPackages.js
│   │   └── appPackages.js
│   │
│   ├── utils/validation.js
│   ├── styles/index.css
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example
├── tailwind.config.js
└── vite.config.js
```

---

## الصفحات والمسارات

| المسار | الصفحة | المصدر الأصلي |
|--------|--------|--------------|
| `/` | الصفحة الرئيسية | `index.html` |
| `/about` | من نحن | `about.html` |
| `/website-packages` | باقات المواقع | `hagz.html` |
| `/website-booking` | نموذج حجز الموقع | `booking.html` |
| `/app-packages` | باقات التطبيقات | `تطبيقات.html` |
| `/start-project` | بدء مشروع تطبيق | `start.html` |
| `/ai-solutions` | حلول الذكاء الاصطناعي | `solutions.html` |

### تمرير بيانات الباقة لصفحة الحجز

```
/website-booking?package=الباقة الاحترافية&price=5600
```

---

## التقنيات والمكتبات

| المكتبة | الإصدار | الغرض |
|---------|---------|-------|
| React | 19.x | مكتبة الواجهة |
| Vite | 8.x | أداة البناء |
| Tailwind CSS | 3.x | التنسيق |
| React Router DOM | 6.x | التنقل بين الصفحات |

---

## ملاحظات

- الـ HTML يحتوي `lang="ar" dir="rtl"` بشكل صحيح
- خط **Cairo** يتم تحميله عبر Google Fonts في `index.html`
- كوبون الخصم في صفحة `start-project` هو `da77` بخصم 30%
