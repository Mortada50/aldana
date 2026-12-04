import { useEffect, useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Paperclip, CreditCard, Smartphone } from 'lucide-react';
import { ROUTES } from '../constants/routes';
import { BOOKING_EXTRAS, WEBSITE_TYPES, PAYMENT_METHODS } from '../constants/webPackages';
import { usePricing } from '../context/PricingContext';
import { validateBookingForm } from '../utils/validation';
import { bookingService } from '../services/bookingService';

/**
 * صفحة تفاصيل الحجز
 * المصدر: booking.html
 * تدعم جلب الباقة وسعرها المحدث ديناميكياً من لوحة الأدمن
 */
export default function WebsiteBooking() {
  const [searchParams] = useSearchParams();
  const { getWebPackageByName } = usePricing();

  const packageName = searchParams.get('package') || 'الباقة الاحترافية';
  const matchedPkg = getWebPackageByName(packageName);
  const packagePrice = searchParams.get('price')
    ? Number(searchParams.get('price'))
    : matchedPkg?.price || 5600;

  const [extras, setExtras] = useState({});
  const [total, setTotal] = useState(packagePrice);
  const [payment, setPayment] = useState('apple-pay');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [cardData, setCardData] = useState(null);

  const [form, setForm] = useState({
    fullName: '', phone: '', email: '', business: '',
    websiteType: '', portfolio: '', details: '',
  });

  const successRef = useRef(null);

  useEffect(() => {
    document.title = 'ALDANA | تفاصيل الحجز';
    document.body.className = 'body-booking';
    return () => { document.body.className = ''; };
  }, []);

  // حساب الإجمالي عند تغيير الإضافات
  useEffect(() => {
    let t = packagePrice;
    BOOKING_EXTRAS.forEach((e) => {
      if (extras[e.id]) t += e.price;
    });
    setTotal(t);
  }, [extras, packagePrice]);

  function handleExtraChange(id) {
    setExtras((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleFormChange(e) {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  }

  async function handleSubmit() {
    const validation = validateBookingForm({
      name: form.fullName, phone: form.phone, email: form.email,
      business: form.business, type: form.websiteType, details: form.details,
    });

    if (!validation.valid) {
      alert(validation.message);
      return;
    }

    setSubmitting(true);

    const selectedExtras = BOOKING_EXTRAS.filter((e) => extras[e.id]).map((e) => e.label);

    const projectDetails = `
اسم النشاط / المشروع:
${form.business}

نوع الموقع:
${form.websiteType}

رابط الموقع / Portfolio:
${form.portfolio || 'لم يتم إدخاله'}

تفاصيل المشروع:
${form.details}

الإضافات المطلوبة:
${selectedExtras.length ? selectedExtras.join('، ') : 'لا توجد إضافات'}

طريقة الدفع:
${payment}

حالة الدفع:
بانتظار إتمام الدفع
`;

    try {
      await bookingService.createBooking({
        name: form.fullName,
        email: form.email,
        phone: form.phone,
        packageName,
        projectType: form.websiteType,
        projectDetails,
        extras: selectedExtras,
        paymentMethod: payment,
        amount: total,
      }, selectedFiles);

      setCardData({
        packageName, name: form.fullName, phone: form.phone,
        email: form.email, business: form.business, price: total,
      });
      setSubmitted(true);

      setTimeout(() => {
        successRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      alert(err.message || 'تعذر إرسال الطلب.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputStyle = {
    width: '100%', border: '1px solid #47627b', background: '#081c30',
    color: '#fff', borderRadius: '12px', padding: '14px 15px',
    fontFamily: 'Cairo, sans-serif', fontSize: '15px', outline: 'none',
  };

  const sectionTitleStyle = { color: '#5de1fa', fontSize: '24px', marginBottom: '25px', fontWeight: 800 };

  return (
    <>
      {/* Header */}
      <header className="booking-header" style={{ position: 'relative', zIndex: 2, padding: '25px 45px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px' }}>
        <img src="/assets/logo.png" style={{ width: '185px', height: 'auto' }} alt="ALDANA" />
        <Link to={ROUTES.WEBSITE_PACKAGES} style={{ color: '#5ee4fa', textDecoration: 'none', fontSize: '17px', display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}>
          <ArrowRight size={18} />
          <span>العودة للباقات</span>
        </Link>
      </header>

      {/* Page Title */}
      <div className="booking-hero" style={{ textAlign: 'center', margin: '25px 20px 35px' }}>
        <h1 style={{ fontSize: '38px' }}>تفاصيل الحجز</h1>
        <p style={{ color: '#bbb', marginTop: '8px' }}>أدخل بيانات مشروعك وتفاصيل طلبك للبدء في تنفيذ موقعك</p>
      </div>

      <main style={{ width: 'min(1100px, 94%)', margin: 'auto', paddingBottom: '45px', position: 'relative', zIndex: 1 }}>

        {/* الباقة المختارة */}
        <div style={{ border: '1px solid #eab23f', borderRadius: '22px', background: 'rgba(8,25,42,.9)', padding: '25px 30px', marginBottom: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }} className="selected-box booking-card-box">
          <div>
            <h2 style={{ color: '#efb63f', fontSize: '23px' }}>{packageName}</h2>
            <p>الباقة المختارة لمشروعك</p>
          </div>
          <div className="selected-price" style={{ color: '#efb63f', fontSize: '32px', fontWeight: 800 }}>
            {packagePrice} SR
          </div>
        </div>

        {/* بيانات العميل */}
        <div className="booking-card-box" style={{ border: '1px solid #334b63', borderRadius: '22px', background: 'rgba(7,23,40,.9)', padding: '35px', marginBottom: '25px' }}>
          <div style={sectionTitleStyle} className="booking-sec-title">بيانات العميل</div>
          <div className="form-grid">
            {[
              { id: 'fullName', label: 'الاسم الكامل *', type: 'text', placeholder: 'اكتب اسمك الكامل' },
              { id: 'phone', label: 'رقم الجوال *', type: 'tel', placeholder: '05xxxxxxxx' },
              { id: 'email', label: 'البريد الإلكتروني *', type: 'email', placeholder: 'example@email.com' },
              { id: 'business', label: 'اسم النشاط / المشروع *', type: 'text', placeholder: 'اسم مشروعك' },
            ].map((f) => (
              <div key={f.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={{ marginBottom: '8px', fontWeight: 600 }}>{f.label}</label>
                <input id={f.id} type={f.type} placeholder={f.placeholder} value={form[f.id]} onChange={handleFormChange} style={inputStyle} />
              </div>
            ))}
          </div>
        </div>

        {/* تفاصيل المشروع */}
        <div className="booking-card-box" style={{ border: '1px solid #334b63', borderRadius: '22px', background: 'rgba(7,23,40,.9)', padding: '35px', marginBottom: '25px' }}>
          <div style={sectionTitleStyle} className="booking-sec-title">تفاصيل المشروع</div>
          <div className="form-grid">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '8px', fontWeight: 600 }}>نوع الموقع *</label>
              <select id="websiteType" value={form.websiteType} onChange={handleFormChange} style={inputStyle}>
                <option value="">اختر نوع الموقع</option>
                {WEBSITE_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '8px', fontWeight: 600 }}>رابط موقعك / Portfolio</label>
              <input id="portfolio" type="url" placeholder="https://" value={form.portfolio} onChange={handleFormChange} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gridColumn: '1 / -1' }}>
              <label style={{ marginBottom: '8px', fontWeight: 600 }}>اشرح لنا المطلوب بالتفصيل *</label>
              <textarea id="details" placeholder="اكتب فكرتك، الصفحات المطلوبة، الألوان، الوظائف، وأي تفاصيل أخرى..." value={form.details} onChange={handleFormChange}
                style={{ ...inputStyle, minHeight: '150px', resize: 'vertical' }} />
            </div>
          </div>
        </div>

        {/* ملفات المشروع */}
        <div className="booking-card-box" style={{ border: '1px solid #334b63', borderRadius: '22px', background: 'rgba(7,23,40,.9)', padding: '35px', marginBottom: '25px' }}>
          <div style={sectionTitleStyle} className="booking-sec-title">ملفات المشروع</div>
          <label style={{ marginBottom: '8px', fontWeight: 600, display: 'block' }}>ارفع الملفات والصور واللوقو</label>
          <input
            type="file"
            multiple
            accept="image/*,.pdf,.doc,.docx,.zip,.rar"
            style={{ ...inputStyle, padding: '11px', cursor: 'pointer' }}
            onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
          />
          {selectedFiles.length > 0 && (
            <p style={{ color: '#5de1fa', marginTop: '12px', fontSize: '13px', display: 'flex', alignItems: 'flex-start', gap: '6px', overflowWrap: 'anywhere' }}>
              <Paperclip size={16} color="#5de1fa" style={{ flexShrink: 0, marginTop: '3px' }} />
              <span>تم اختيار {selectedFiles.length} ملف: {selectedFiles.map((f) => f.name).join('، ')}</span>
            </p>
          )}
          <p style={{ color: '#999', textAlign: 'center', marginTop: '15px', fontSize: '13px' }}>يمكنك اختيار أكثر من ملف في نفس الوقت.</p>
        </div>

        {/* الإضافات */}
        <div className="booking-card-box" style={{ border: '1px solid #334b63', borderRadius: '22px', background: 'rgba(7,23,40,.9)', padding: '35px', marginBottom: '25px' }}>
          <div style={sectionTitleStyle} className="booking-sec-title">الإضافات المطلوبة</div>
          <div className="options-grid">
            {BOOKING_EXTRAS.map((extra) => (
              <div key={extra.id} style={{ border: '1px solid #3c566e', borderRadius: '12px', padding: '13px', background: '#091c31' }}>
                <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <input type="checkbox" checked={!!extras[extra.id]} onChange={() => handleExtraChange(extra.id)} style={{ width: 'auto', marginLeft: '8px' }} />
                  {extra.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* ملخص الطلب */}
        <div className="booking-card-box" style={{ border: '1px solid #eab23f', borderRadius: '22px', background: '#08192b', padding: '30px', marginBottom: '25px' }}>
          <div style={sectionTitleStyle} className="booking-sec-title">ملخص الطلب</div>
          {[
            { label: 'الباقة', value: packageName },
            { label: 'سعر الباقة', value: `${packagePrice} SR` },
            { label: 'الإجمالي', value: `${total} SR`, isTotal: true },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', padding: '13px 0', borderBottom: row.isTotal ? 'none' : '1px solid #283c50' }}>
              <span>{row.label}</span>
              <strong style={row.isTotal ? { fontSize: '26px', fontWeight: 800, color: '#efb63f' } : {}}>{row.value}</strong>
            </div>
          ))}
        </div>

        {/* طريقة الدفع */}
        <div className="booking-card-box" style={{ border: '1px solid #3e5870', borderRadius: '22px', padding: '30px', background: '#081a2d', marginBottom: '30px' }}>
          <div style={sectionTitleStyle} className="booking-sec-title">طريقة الدفع</div>
          <div className="pay-methods-wrap" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {PAYMENT_METHODS.map((m) => (
              <label key={m.value} className="pay-method-label" style={{ flex: '1 1 200px', border: '1px solid #3e5870', padding: '17px', borderRadius: '13px', cursor: 'pointer', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <input type="radio" name="payment" value={m.value} checked={payment === m.value} onChange={() => setPayment(m.value)} style={{ width: 'auto', marginLeft: '8px' }} />
                {m.value === 'card' ? <CreditCard size={18} color="#5ee4fa" /> : <Smartphone size={18} color="#5ee4fa" />}
                <span>{m.label}</span>
              </label>
            ))}
          </div>
          <p style={{ color: '#999', textAlign: 'center', marginTop: '15px', fontSize: '13px' }}>
            سيتم ربط الدفع الفعلي عبر بوابة دفع تدعم Apple Pay عند تجهيز حساب التاجر.
          </p>
        </div>

        {/* زر الإرسال */}
        <button
          onClick={handleSubmit}
          disabled={submitting || submitted}
          className="booking-submit-btn"
          style={{
            width: '100%', border: 0, borderRadius: '15px', padding: '17px',
            background: '#efb63f', color: '#101820', fontFamily: 'inherit',
            fontSize: '22px', fontWeight: 800, cursor: submitted ? 'default' : 'pointer',
            opacity: submitting ? 0.7 : 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          }}
        >
          {submitted ? (
            <>
              <CheckCircle2 size={24} color="#101820" />
              <span>تم إرسال الطلب بنجاح</span>
            </>
          ) : submitting ? 'جاري إرسال الطلب...' : 'تأكيد الطلب والمتابعة للدفع'}
        </button>

        {/* رسالة النجاح */}
        {submitted && cardData && (
          <div
            ref={successRef}
            className="booking-success-wrap"
            style={{
              textAlign: 'center', border: '1px solid #55dff7', borderRadius: '22px',
              padding: '45px', marginBottom: '50px', background: '#081a2d', marginTop: '30px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
              <CheckCircle2 size={54} color="#5ee4fa" />
            </div>
            <h2 style={{ color: '#5ee4fa', marginBottom: '15px' }}>تم تجهيز طلبك بنجاح</h2>
            <p>هذه بطاقة الحجز الخاصة بك</p>
            <div className="booking-card" style={{ margin: '25px auto', maxWidth: '600px', background: '#f4efdf', color: '#17202a', borderRadius: '18px', padding: '30px', textAlign: 'right' }}>
              <img src="/assets/logo.png" alt="ALDANA" style={{ display: 'block', width: '130px', margin: '0 auto 20px' }} />
              <h3 style={{ textAlign: 'center', fontSize: '24px', marginBottom: '20px' }}>تأكيد الحجز</h3>
              {[
                { label: 'الباقة', value: cardData.packageName },
                { label: 'العميل', value: cardData.name },
                { label: 'الجوال', value: cardData.phone },
                { label: 'البريد', value: cardData.email },
                { label: 'المشروع', value: cardData.business },
                { label: 'السعر', value: `${cardData.price} SR` },
                { label: 'حالة الحجز', value: 'بانتظار إتمام الدفع' },
              ].map((row) => (
                <p key={row.label} style={{ padding: '8px 0', borderBottom: '1px solid #ddd', overflowWrap: 'anywhere' }}>
                  <strong>{row.label}:</strong> {row.value}
                </p>
              ))}
            </div>
          </div>
        )}
      </main>

      <style>{`
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        .selected-box {
          flex-wrap: wrap;
        }
        input:focus, select:focus, textarea:focus {
          border-color: #5ee4fa !important;
          box-shadow: 0 0 0 2px rgba(94,228,250,.1);
        }
        @media (max-width: 700px) {
          .booking-header { padding: 18px 16px !important; }
          .booking-header img { width: 130px !important; }
          .booking-header a { font-size: 14px !important; }
          .booking-hero { margin: 15px 16px 25px !important; }
          .booking-hero h1 { font-size: 28px !important; }
          .booking-card-box { padding: 20px 16px !important; border-radius: 16px !important; }
          .booking-sec-title { font-size: 20px !important; margin-bottom: 18px !important; }
          .form-grid { grid-template-columns: 1fr !important; gap: 14px !important; }
          .form-grid > div:last-child { grid-column: auto !important; }
          .options-grid { grid-template-columns: 1fr !important; }
          .selected-box { flex-direction: column; gap: 10px; text-align: center; }
          .selected-price { font-size: 26px !important; }
          .pay-method-label { min-width: 100% !important; }
          .booking-submit-btn { font-size: 17px !important; padding: 14px !important; }
          .booking-success-wrap { padding: 24px 16px !important; }
        }
      `}</style>
    </>
  );
}
