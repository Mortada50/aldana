# ALDANA Backend — Node.js + Express

## التشغيل السريع

```bash
# 1. تثبيت التبعيات
npm install

# 2. إنشاء ملف .env
cp .env.example .env

# 3. تشغيل بيئة التطوير (مع nodemon)
npm run dev

# 4. تشغيل الإنتاج
npm start
```

الخادم يعمل على: **http://localhost:5000**

---

## بنية المشروع

```
aldana-backend/
├── src/
│   ├── server.js           ← نقطة الدخول
│   ├── app.js              ← إعداد Express
│   ├── routes/
│   │   ├── orders.js       ← POST /api/orders
│   │   ├── applications.js ← POST /api/applications
│   │   └── aiRequests.js   ← POST /api/ai-requests
│   ├── controllers/
│   │   ├── ordersController.js
│   │   ├── applicationsController.js
│   │   └── aiRequestsController.js
│   └── middleware/
│       ├── validators.js   ← express-validator
│       ├── upload.js       ← multer (رفع ملفات)
│       └── errorHandler.js ← 404 + أخطاء عامة
├── uploads/                ← الملفات المرفوعة (يُنشأ تلقائياً)
├── .env                    ← متغيرات البيئة
├── .env.example
└── package.json
```

---

## Endpoints

### GET /api/health
فحص حالة الخادم.

```json
{ "status": "ok", "service": "ALDANA Backend", "timestamp": "..." }
```

---

### POST /api/orders
إنشاء طلب حجز موقع جديد.

**Body (JSON أو multipart/form-data):**

| الحقل | النوع | مطلوب | الوصف |
|-------|-------|-------|-------|
| `name` | string | ✅ | الاسم الكامل |
| `email` | string | ✅ | البريد الإلكتروني |
| `phone` | string | ✅ | 05XXXXXXXX |
| `packageName` | string | ✅ | اسم الباقة |
| `projectType` | string | — | نوع المشروع |
| `projectDetails` | string | — | تفاصيل المشروع |
| `extras` | array | — | الإضافات المختارة |
| `paymentMethod` | string | — | طريقة الدفع |
| `amount` | number | — | المبلغ الإجمالي |
| `notes` | string | — | ملاحظات |
| `files` | files | — | ملفات المشروع (حتى 10) |

**Response (201):**
```json
{
  "success": true,
  "message": "تم استقبال طلبك بنجاح",
  "orderNumber": "WEB-123456",
  "id": "uuid"
}
```

---

### POST /api/applications
إنشاء طلب مشروع تطبيق جديد.

**Body:**

| الحقل | النوع | مطلوب |
|-------|-------|-------|
| `name` | string | ✅ |
| `phone` | string | ✅ |
| `email` | string | ✅ |
| `appName` | string | ✅ |
| `idea` | string | ✅ (min 5 chars) |
| `appType` | string | — |
| `platform` | string | — |
| `features` | string | — |
| `design` | string | — |
| `dashboard` | string | — |
| `onlinePayment` | string | — |
| `paymentPlan` | `full` \| `half` | — |
| `discount` | string | — |
| `amount` | number | — |
| `notes` | string | — |
| `files` | files | — |

**Response (201):**
```json
{
  "success": true,
  "message": "تم استقبال طلب مشروع التطبيق بنجاح",
  "orderNumber": "ALD-123456",
  "id": "uuid"
}
```

---

### POST /api/ai-requests
إرسال طلب حل ذكاء اصطناعي.

**Body:**

| الحقل | النوع | مطلوب |
|-------|-------|-------|
| `idea` | string | ✅ (min 5 chars) |
| `phone` | string | ✅ |

**Response (201):**
```json
{
  "success": true,
  "message": "تم استقبال طلبك بنجاح، سيتواصل معك فريقنا قريباً",
  "requestNumber": "AI-123456",
  "id": "uuid"
}
```

---

## أخطاء التحقق (422)

```json
{
  "success": false,
  "errors": [
    { "field": "phone", "msg": "رقم الجوال يجب أن يبدأ بـ 05 ويكون 10 أرقام" }
  ]
}
```

---

## الربط مع قاعدة البيانات

البيانات تُخزَّن حالياً **في الذاكرة** (تُفقد عند إعادة تشغيل الخادم).

لربط قاعدة بيانات (MySQL / PostgreSQL / MongoDB):
1. أضف بيانات الاتصال في `.env`
2. افتح `src/controllers/ordersController.js`
3. استبدل `ordersStore.push(order)` بالاستعلام المناسب
4. افعل نفس الشيء في `applicationsController.js` و `aiRequestsController.js`

---

## رفع الملفات

- الملفات تُحفظ في `uploads/`
- الحد الأقصى: **10 ملفات — 10 MB لكل ملف**
- الأنواع المسموحة: صور / PDF / Word / Excel / ZIP / RAR
- تُخدَّم على: `http://localhost:5000/uploads/<filename>`
