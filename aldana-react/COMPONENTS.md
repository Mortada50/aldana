# توثيق المكونات والصفحات والوظائف — ALDANA React

## الصفحات

### 1. Home — الصفحة الرئيسية
**المسار:** `/`  
**المصدر:** `index.html`

**الأقسام:**
- `Navbar` — شريط التنقل مع كشف القسم النشط عند التمرير
- `HeroSection` — صورة البطل (hero.jpg)
- `ServicesSection` — 3 بطاقات خدمات (ويب/تطبيقات/ذكاء اصطناعي)
- `ExperienceSection` — 3 بطاقات خبرات (دعم 24/7 / 5 سنوات / 50 عميل)
- `ContactBar` — شريط التواصل (واتساب + بريد + أيقونات اجتماعية)
- `Footer` — 3 أعمدة (روابط سريعة / خدماتنا / اتصل بنا)

---

### 2. About — من نحن
**المسار:** `/about`  
**المصدر:** `about.html`

**العناصر:**
- زر العودة (دائري) مع تلميح hover
- منطقة الشعار (logo.png)
- 3 فقرات نصية بالعربية
- موجات ديكورية في الأسفل (3 موجات CSS)
- ديكورات ✦ مع خطوط ذهبية

---

### 3. WebsitePackages — باقات المواقع
**المسار:** `/website-packages`  
**المصدر:** `hagz.html`

**البطاقات:**
| الباقة | السعر | الميزة |
|--------|-------|--------|
| البسيطة | 1,650 SR | حدود زرقاء |
| المتوسطة | 3,000 SR | حدود رمادية |
| الاحترافية | 5,600 SR | حدود ذهبية + شارة "الأكثر طلباً" |

**عند الضغط على "احجز الآن":**  
ينتقل لـ `/website-booking?package=...&price=...`

---

### 4. WebsiteBooking — نموذج حجز الموقع
**المسار:** `/website-booking?package=...&price=...`  
**المصدر:** `booking.html`

**الأقسام:**
1. عرض الباقة المختارة (من Query Params)
2. بيانات العميل (اسم / جوال / بريد / مشروع)
3. تفاصيل المشروع (نوع / portfolio / وصف)
4. ملفات المشروع (رفع متعدد)
5. الإضافات (4 خيارات بسعر 0)
6. ملخص الطلب (الباقة + السعر + الإجمالي)
7. طريقة الدفع (Apple Pay / بطاقة بنكية)
8. زر "تأكيد الطلب"
9. بطاقة نجاح الحجز

---

### 5. AppPackages — باقات التطبيقات
**المسار:** `/app-packages`  
**المصدر:** `تطبيقات.html`

**البطاقات:**
| الباقة | السعر |
|--------|-------|
| الأساسية | 6,500 ريال |
| المتوسطة (الأكثر شيوعًا) | 9,000 ريال |
| المتقدمة | 15,000 |

**عند الضغط:** ينتقل لـ `/start-project`

---

### 6. StartProject — بدء مشروع تطبيق
**المسار:** `/start-project`  
**المصدر:** `start.html`

**4 خطوات:**

| الخطوة | المحتوى |
|--------|---------|
| 1 | بيانات المشروع (اسم/جوال/بريد/اسم التطبيق/الفكرة/النوع/المنصات/الخصائص/الملفات/ملاحظات) |
| 2 | البنود 9 بنود + الموافقة + طريقة الدفع + كوبون الخصم |
| 3 | ملخص الطلب بجميع البيانات |
| 4 | تأكيد المشروع + شاشة نجاح برقم الطلب |

**نظام الكوبون:** كود `da77` → خصم 30%

---

### 7. AISolutions — حلول الذكاء الاصطناعي
**المسار:** `/ai-solutions`  
**المصدر:** `solutions.html`

**العناصر:**
- 6 أيقونات تقنية عائمة (Chatbot/ML/Data Analysis/Vision Sensor/AI Network/Data Science)
- نموذج: textarea للفكرة + حقل الجوال
- زر "إرسال للمراجعة" مع تحقق
- زر "أمثلة للحلول" يملأ الحقل بمثال
- بطاقة "قيد المراجعة"
- رسائل التحقق (خطأ/نجاح)

---

## المكونات المشتركة

| المكوّن | الملف | الاستخدام |
|---------|-------|-----------|
| Navbar | `components/common/Navbar.jsx` | الصفحة الرئيسية فقط |
| NavbarLogo | `components/common/NavbarLogo.jsx` | hagz + booking |
| NavbarText | `components/common/NavbarText.jsx` | solutions |
| Footer | `components/common/Footer.jsx` | الصفحة الرئيسية |
| ContactBar | `components/home/ContactBar.jsx` | الصفحة الرئيسية |
| WebPackageCard | `components/pricing/WebPackageCard.jsx` | WebsitePackages |
| AppPlanCard | `components/pricing/AppPlanCard.jsx` | AppPackages |

---

## الوظائف المنفذة vs تحتاج Backend

### ✅ وظائف منفذة بالكامل (Frontend)

| الوظيفة | الملف |
|---------|-------|
| Active nav على التمرير | `Navbar.jsx` |
| تمرير بيانات الباقة عبر Query Params | `WebsitePackages.jsx` → `WebsiteBooking.jsx` |
| قراءة Query Params وعرض الباقة | `WebsiteBooking.jsx` |
| حساب إجمالي الإضافات | `WebsiteBooking.jsx` |
| التحقق من حقول نموذج الحجز | `utils/validation.js` |
| عرض بطاقة نجاح الحجز | `WebsiteBooking.jsx` |
| نموذج 4 خطوات | `StartProject.jsx` |
| التحقق من بيانات المرحلة الأولى | `utils/validation.js` |
| التحقق من الموافقة على البنود | `StartProject.jsx` |
| اختيار طريقة الدفع (كاملة/نصفية) | `StartProject.jsx` |
| نظام كوبون الخصم `da77` | `StartProject.jsx` |
| حساب السعر مع/بدون خصم | `StartProject.jsx` |
| عرض ملخص الطلب | `StartProject.jsx` |
| توليد رقم طلب محلي | `applicationService.js` |
| التحقق من رقم الجوال (solutions) | `utils/validation.js` |
| التحقق من طول الفكرة (solutions) | `utils/validation.js` |
| زر "أمثلة للحلول" | `AISolutions.jsx` |
| RTL كامل لجميع الصفحات | `index.html` |
| Responsive Design كامل | CSS في كل مكوّن |

### ⏳ وظائف تحتاج Backend

| الوظيفة | الملف الجاهز | ما يحتاجه |
|---------|-------------|----------|
| حفظ طلب حجز الموقع في DB | `bookingService.js` | ربط `ENDPOINTS.ORDERS` |
| إرسال طلب تطبيق جديد | `applicationService.js` | ربط `ENDPOINTS.APPLICATIONS` |
| إرسال طلب حل ذكاء اصطناعي | `aiService.js` | ربط `ENDPOINTS.AI_REQUESTS` |
| بوابة الدفع (Apple Pay / بطاقة) | `WebsiteBooking.jsx` | ربط Payment Gateway |
| التحقق من كوبونات الخصم من DB | `StartProject.jsx` | استبدال الكوبون الثابت |
| استقبال الملفات المرفوعة | `WebsiteBooking.jsx` + `StartProject.jsx` | إرسال للخادم |

### طريقة ربط Backend مستقبلاً

1. أضف `VITE_API_BASE_URL` في ملف `.env`
2. افتح `src/services/bookingService.js`
3. أزل التعليق عن الكود داخل `createBooking()`
4. افعل نفس الشيء في `applicationService.js` و `aiService.js`

```javascript
// مثال في bookingService.js
async createBooking(data) {
  // ألغِ التعليق عن هذا:
  return await apiRequest(ENDPOINTS.ORDERS, {
    method: 'POST',
    body: JSON.stringify({ ... }),
  });
}
```
