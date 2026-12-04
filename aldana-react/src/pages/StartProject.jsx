import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Paperclip } from 'lucide-react';
import { ROUTES } from '../constants/routes';
import { APP_TYPES, PLATFORMS, BASE_APP_PRICE, COUPON_CODE, COUPON_DISCOUNT } from '../constants/appPackages';
import { usePricing } from '../context/PricingContext';
import { validateStartStep1 } from '../utils/validation';
import { applicationService } from '../services/applicationService';

/**
 * صفحة بدء مشروع تطبيق - نموذج 4 خطوات
 * تدعم التسعير الديناميكي المحدث من لوحة الأدمن
 */
export default function StartProject() {
  const { appPackages, coupon: dynamicCoupon } = usePricing();
  const [currentPage, setCurrentPage] = useState(1);

  // السعر الأساسي ديناميكياً من باقة التطبيقات الأساسية المحدثة
  const baseAppPrice = appPackages[0]?.price || BASE_APP_PRICE;
  const couponDiscountRate = (dynamicCoupon?.discountPercent || 10) / 100;
  const validCouponCode = (dynamicCoupon?.code || COUPON_CODE).toLowerCase();

  // بيانات المرحلة الأولى
  const [form, setForm] = useState({
    name: '', phone: '', email: '', appName: '', idea: '',
    appType: APP_TYPES[0], platform: PLATFORMS[0],
    features: '', design: 'لا', dashboard: 'لا', onlinePayment: 'لا', notes: '',
  });

  // بيانات الدفع
  const [paymentPlan, setPaymentPlan] = useState('full');
  const [coupon, setCoupon] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const [couponColor, setCouponColor] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [projectFiles, setProjectFiles] = useState([]);

  // النجاح
  const [orderNumber, setOrderNumber] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'بدء مشروع تطبيق | ALDANA SOFTWARE';
    document.body.className = 'body-start';
    return () => { document.body.className = ''; };
  }, []);

  // حساب السعر - ديناميكي ومحدث من لوحة الأدمن
  function calculatePrice() {
    let total = discountApplied ? baseAppPrice * (1 - couponDiscountRate) : baseAppPrice;
    return paymentPlan === 'half' ? total / 2 : total;
  }

  function formatSAR(amount) {
    return amount.toLocaleString('ar-SA') + ' ريال';
  }

  function handleFormChange(e) {
    setForm((prev) => ({ ...prev, [e.target.id || e.target.name]: e.target.value }));
  }

  function goToTerms() {
    const v = validateStartStep1(form);
    if (!v.valid) { alert(v.message); return; }
    showPage(2);
  }

  function goToSummary() {
    if (!agreed) { alert('فضلاً اقرأ البنود ووافق عليها قبل المتابعة.'); return; }
    showPage(3);
  }

  function showPage(n) {
    setCurrentPage(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function applyCoupon() {
    const isValid = coupon.trim().toLowerCase() === validCouponCode;
    setDiscountApplied(isValid);
    const percentDisplay = Math.round(couponDiscountRate * 100);
    setCouponMessage(isValid ? `تم تطبيق خصم ${percentDisplay}% بنجاح.` : coupon ? 'كود الخصم غير صحيح.' : '');
    setCouponColor(isValid ? '#62e09b' : '#ff9b9b');
  }

  async function confirmProject() {
    setSubmitting(true);
    try {
      const result = await applicationService.createApplication({
        ...form, paymentPlan,
        discount: discountApplied ? '30%' : 'لا يوجد',
        amount: calculatePrice(),
      }, projectFiles);
      setOrderNumber(result.orderNumber);
      setShowSuccess(true);
    } catch (err) {
      alert(err.message || 'تعذر إرسال الطلب.');
    } finally {
      setSubmitting(false);
    }
  }

  const price = formatSAR(calculatePrice());

  const stepLabels = ['1. بيانات المشروع', '2. البنود والدفع', '3. ملخص الطلب', '4. تأكيد المشروع'];

  const inputStyle = {
    width: '100%', padding: '13px', borderRadius: '9px',
    border: '1px solid rgba(180,205,225,.3)', background: 'rgba(5,15,28,.7)',
    color: 'white', outline: 'none', fontSize: '14px', fontFamily: 'inherit',
  };

  const cardStyle = {
    background: 'rgba(20,31,45,.84)', border: '1px solid rgba(180,205,225,.3)',
    borderRadius: '18px', padding: '30px', backdropFilter: 'blur(12px)',
    boxShadow: '0 15px 40px rgba(0,0,0,.3)',
  };

  return (
    <>
      <Link to={ROUTES.APP_PACKAGES} className="start-back-btn" style={{
        position: 'fixed', top: '22px', right: '25px', width: '45px', height: '45px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: '50%', background: 'rgba(15,30,50,.85)',
        border: '1px solid rgba(255,255,255,.2)', color: 'white',
        backdropFilter: 'blur(8px)',
        textDecoration: 'none', zIndex: 10,
      }}>
        <ArrowRight size={22} color="#fff" strokeWidth={2.5} />
      </Link>

      <div className="start-container" style={{ width: '92%', maxWidth: '980px', margin: 'auto', padding: '40px 0 60px' }}>
        {/* Header */}
        <div className="start-header" style={{ textAlign: 'center', marginBottom: '28px', paddingInline: '55px' }}>
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>ابدأ مشروع تطبيقك</h1>
          <p style={{ color: '#b9c8d8' }}>أدخل بيانات مشروعك وسنبدأ معك خطوة بخطوة</p>
        </div>

        {/* Steps */}
        <div className="start-steps" style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '25px', flexWrap: 'wrap' }}>
          {stepLabels.map((label, i) => (
            <div key={i} className="start-step-pill" style={{
              padding: '9px 15px', borderRadius: '20px', fontSize: '13px',
              background: currentPage === i + 1 ? '#74d5ff' : 'rgba(255,255,255,.08)',
              color: currentPage === i + 1 ? '#07131f' : '#9daebe',
            }}>{label}</div>
          ))}
        </div>

        <div className="start-card" style={cardStyle}>
          {/* ======= الخطوة الأولى: بيانات المشروع ======= */}
          {currentPage === 1 && (
            <section>
              <h2 style={{ fontSize: '22px', marginBottom: '24px' }}>بيانات المشروع</h2>
              <div className="start-grid">
                {[
                  { id: 'name', label: 'الاسم *', type: 'text', placeholder: 'أدخل اسمك' },
                  { id: 'phone', label: 'رقم الجوال *', type: 'tel', placeholder: '05xxxxxxxx' },
                  { id: 'email', label: 'البريد الإلكتروني *', type: 'email', placeholder: 'example@gmail.com' },
                  { id: 'appName', label: 'اسم التطبيق *', type: 'text', placeholder: 'اسم التطبيق' },
                ].map((f) => (
                  <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '14px', color: '#d5e0eb' }}>{f.label}</label>
                    <input id={f.id} type={f.type} placeholder={f.placeholder} value={form[f.id]} onChange={handleFormChange} style={inputStyle} />
                  </div>
                ))}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '14px', color: '#d5e0eb' }}>فكرة التطبيق *</label>
                  <textarea id="idea" placeholder="اكتب فكرة التطبيق بالتفصيل" value={form.idea} onChange={handleFormChange}
                    style={{ ...inputStyle, minHeight: '105px', resize: 'vertical' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', color: '#d5e0eb' }}>نوع التطبيق</label>
                  <select id="appType" value={form.appType} onChange={handleFormChange} style={inputStyle}>
                    {APP_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', color: '#d5e0eb' }}>المنصات المطلوبة</label>
                  <select id="platform" value={form.platform} onChange={handleFormChange} style={inputStyle}>
                    {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '14px', color: '#d5e0eb' }}>أهم الخصائص المطلوبة</label>
                  <textarea id="features" placeholder="مثال: تسجيل دخول، دفع إلكتروني، إشعارات، خرائط..." value={form.features} onChange={handleFormChange}
                    style={{ ...inputStyle, minHeight: '105px', resize: 'vertical' }} />
                </div>

                {[
                  { name: 'design', label: 'هل لديك تصميم جاهز؟' },
                  { name: 'dashboard', label: 'هل تحتاج لوحة تحكم؟' },
                ].map((radio) => (
                  <div key={radio.name} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '14px', color: '#d5e0eb' }}>{radio.label}</label>
                    <div style={{ display: 'flex', gap: '25px', marginTop: '8px' }}>
                      {['نعم', 'لا'].map((val) => (
                        <label key={val} style={{ display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer' }}>
                          <input type="radio" name={radio.name} value={val} checked={form[radio.name] === val}
                            onChange={() => setForm((p) => ({ ...p, [radio.name]: val }))} style={{ width: 'auto' }} />
                          {val}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '14px', color: '#d5e0eb' }}>هل يحتاج التطبيق دفع إلكتروني؟</label>
                  <div style={{ display: 'flex', gap: '25px', marginTop: '8px' }}>
                    {['نعم', 'لا'].map((val) => (
                      <label key={val} style={{ display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer' }}>
                        <input type="radio" name="onlinePayment" value={val} checked={form.onlinePayment === val}
                          onChange={() => setForm((p) => ({ ...p, onlinePayment: val }))} style={{ width: 'auto' }} />
                        {val}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '14px', color: '#d5e0eb' }}>إرفاق الملفات والتصاميم</label>
                  <div style={{ padding: '16px', borderRadius: '10px', border: '1px dashed rgba(180,205,225,.4)', background: 'rgba(5,15,28,.4)' }}>
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf,.doc,.docx,.zip,.rar"
                      style={{ border: 'none', background: 'transparent', padding: 0, color: 'white', width: '100%', cursor: 'pointer' }}
                      onChange={(e) => setProjectFiles(Array.from(e.target.files || []))}
                    />
                  </div>
                  {projectFiles.length > 0 && (
                    <small style={{ color: '#74d5ff', marginTop: '6px', fontSize: '13px', display: 'flex', alignItems: 'flex-start', gap: '6px', overflowWrap: 'anywhere' }}>
                      <Paperclip size={15} color="#74d5ff" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>تم اختيار {projectFiles.length} ملف: {projectFiles.map((f) => f.name).join('، ')}</span>
                    </small>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '14px', color: '#d5e0eb' }}>ملاحظات إضافية</label>
                  <textarea id="notes" placeholder="أي ملاحظات إضافية" value={form.notes} onChange={handleFormChange}
                    style={{ ...inputStyle, minHeight: '105px', resize: 'vertical' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
                <button onClick={goToTerms} style={{ flex: 1, padding: '14px', borderRadius: '10px', border: 'none', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', background: '#74d5ff', color: '#07131f' }}>
                  متابعة
                </button>
              </div>
            </section>
          )}

          {/* ======= الخطوة الثانية: البنود والدفع ======= */}
          {currentPage === 2 && (
            <section>
              <h2 style={{ fontSize: '22px', marginBottom: '24px' }}>البنود وطريقة الدفع</h2>

              <div style={{ padding: '13px', borderRadius: '10px', background: 'rgba(116,213,255,.08)', color: '#c9d9e7', lineHeight: '1.7', fontSize: '13px', marginBottom: '20px' }}>
                يرجى قراءة البنود والموافقة عليها قبل متابعة الطلب.
              </div>

              <div className="start-inner-box" style={{ marginTop: '25px', padding: '22px', borderRadius: '14px', background: 'rgba(5,15,28,.32)', border: '1px solid rgba(255,255,255,.12)' }}>
                <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>بنود تنفيذ المشروع</h3>
                <div style={{ color: '#d8e3ee', lineHeight: '1.8', fontSize: '14px' }}>
                  {[
                    ['1. تنفيذ المشروع:', 'يتم تنفيذ المشروع وفق الباقة المختارة والبيانات والمتطلبات المقدمة من العميل.'],
                    ['2. صحة البيانات:', 'يقر العميل بصحة جميع البيانات والمعلومات والملفات التي يقدمها.'],
                    ['3. قيمة المشروع:', 'قيمة المشروع حسب الباقة المختارة، وأي إضافات خارج نطاقها يتم الاتفاق عليها بشكل مستقل.'],
                    ['4. الدفع:', 'يمكن اختيار الدفع كاملًا قبل بدء التنفيذ أو على دفعتين بنسبة 50% + 50%.'],
                    ['5. التأخر في السداد:', 'يحق للطرف الأول تعليق العمل مؤقتًا عند تأخر أي دفعة مستحقة، ولا يتحمل مسؤولية التأخير الناتج عن ذلك.'],
                    ['6. متطلبات المشروع:', 'يلتزم العميل بتوفير المحتوى والملفات والتصاميم والموافقات المطلوبة. ويحق تمديد مدة التنفيذ بقدر مدة التأخير في توفيرها.'],
                    ['7. التعديلات والإضافات:', 'أي طلبات خارج نطاق الباقة قد تخضع لتكلفة ومدة إضافية بعد الاتفاق عليها.'],
                    ['8. التسليم:', 'يتم التسليم وفق المتطلبات المتفق عليها وبعد استكمال الالتزامات المالية المستحقة.'],
                    ['9. فسخ الاتفاق:', 'يحق لأي طرف طلب فسخ الاتفاق بإشعار كتابي قبل 15 يومًا، مع تسوية المبالغ المستحقة عن الأعمال المنفذة حتى تاريخ الفسخ.'],
                  ].map(([title, text]) => (
                    <p key={title} style={{ marginBottom: '13px' }}>
                      <strong>{title}</strong> {text}
                    </p>
                  ))}
                </div>
                <div style={{ marginTop: '18px' }}>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', lineHeight: '1.7', cursor: 'pointer' }}>
                    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ marginTop: '5px', width: 'auto' }} />
                    <span>أقر بأنني قرأت البنود وأوافق عليها وأقر بصحة البيانات التي قدمتها.</span>
                  </label>
                </div>
              </div>

              {/* طريقة الدفع */}
              <div className="start-inner-box" style={{ marginTop: '25px', padding: '22px', borderRadius: '14px', background: 'rgba(5,15,28,.32)', border: '1px solid rgba(255,255,255,.12)' }}>
                <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>طريقة الدفع</h3>
                <div className="payment-plans-grid">
                  {[
                    { value: 'full', title: 'دفعة كاملة', desc: 'سداد كامل قيمة المشروع' },
                    { value: 'half', title: 'دفعتان 50% + 50%', desc: '50% عند بدء التنفيذ و50% قبل التسليم' },
                  ].map((plan) => (
                    <label key={plan.value} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '17px', borderRadius: '12px', border: '1px solid rgba(255,255,255,.15)', background: 'rgba(5,15,28,.45)', cursor: 'pointer' }}>
                      <input type="radio" name="paymentPlan" value={plan.value} checked={paymentPlan === plan.value}
                        onChange={() => setPaymentPlan(plan.value)} style={{ width: 'auto' }} />
                      <div>
                        <strong style={{ display: 'block', marginBottom: '5px' }}>{plan.title}</strong>
                        <span style={{ color: '#74d5ff' }}>{plan.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>

                {/* كوبون الخصم */}
                <div style={{ marginTop: '20px' }}>
                  <label style={{ fontSize: '14px', color: '#d5e0eb' }}>كود الخصم</label>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }} className="coupon-row">
                    <input type="text" placeholder="أدخل كود الخصم" value={coupon} onChange={(e) => setCoupon(e.target.value)} autoComplete="off"
                      style={{ ...inputStyle, flex: 1 }} />
                    <button onClick={applyCoupon} style={{ flex: '0 0 100px', padding: '14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.1)', color: 'white', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
                      تطبيق
                    </button>
                  </div>
                  {couponMessage && <small style={{ display: 'block', marginTop: '8px', fontSize: '13px', color: couponColor }}>{couponMessage}</small>}
                </div>

                {/* السعر */}
                <div className="start-amount-box" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '20px', padding: '20px', borderRadius: '12px', background: 'rgba(116,213,255,.1)', border: '1px solid rgba(116,213,255,.3)', fontSize: '20px', fontWeight: 'bold' }}>
                  <span>المبلغ المستحق</span>
                  <span>{price}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }} className="btn-row">
                <button onClick={() => showPage(1)} style={{ flex: 1, padding: '14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.1)', color: 'white', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>رجوع</button>
                <button onClick={goToSummary} style={{ flex: 1, padding: '14px', borderRadius: '10px', border: 'none', background: '#74d5ff', color: '#07131f', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>متابعة إلى ملخص الطلب</button>
              </div>
            </section>
          )}

          {/* ======= الخطوة الثالثة: ملخص الطلب ======= */}
          {currentPage === 3 && (
            <section>
              <h2 style={{ fontSize: '22px', marginBottom: '24px' }}>ملخص الطلب</h2>
              <div>
                {[
                  { label: 'الاسم', value: form.name },
                  { label: 'رقم الجوال', value: form.phone },
                  { label: 'البريد الإلكتروني', value: form.email },
                  { label: 'اسم التطبيق', value: form.appName },
                  { label: 'نوع التطبيق', value: form.appType },
                  { label: 'المنصات', value: form.platform },
                  { label: 'التصميم الجاهز', value: form.design },
                  { label: 'لوحة التحكم', value: form.dashboard },
                  { label: 'الدفع الإلكتروني', value: form.onlinePayment },
                  { label: 'طريقة الدفع', value: paymentPlan === 'full' ? 'دفعة كاملة' : 'دفعتان 50% + 50%' },
                  { label: 'الخصم', value: discountApplied ? '30%' : 'لا يوجد' },
                ].map((row) => (
                  <div key={row.label} className="start-summary-row" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px 20px', padding: '13px 0', borderBottom: '1px solid rgba(255,255,255,.1)', color: '#d8e3ee' }}>
                    <span>{row.label}</span>
                    <span style={{ fontWeight: 'bold', color: 'white', textAlign: 'left', overflowWrap: 'anywhere' }}>{row.value || '-'}</span>
                  </div>
                ))}
              </div>

              <div className="start-amount-box" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '20px', padding: '20px', borderRadius: '12px', background: 'rgba(116,213,255,.1)', border: '1px solid rgba(116,213,255,.3)', fontSize: '20px', fontWeight: 'bold' }}>
                <span>المبلغ المستحق</span>
                <span>{price}</span>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }} className="btn-row">
                <button onClick={() => showPage(2)} style={{ flex: 1, padding: '14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.1)', color: 'white', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>رجوع</button>
                <button onClick={() => showPage(4)} style={{ flex: 1, padding: '14px', borderRadius: '10px', border: 'none', background: '#74d5ff', color: '#07131f', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>تأكيد وإرسال الطلب</button>
              </div>
            </section>
          )}

          {/* ======= الخطوة الرابعة: تأكيد المشروع ======= */}
          {currentPage === 4 && (
            <section>
              {!showSuccess ? (
                <div style={{ textAlign: 'center', padding: '25px 10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '75px', height: '75px', margin: '0 auto 20px', borderRadius: '50%', background: 'rgba(80,220,150,.15)', border: '1px solid rgba(80,220,150,.5)', color: '#62e09b' }}>
                    <CheckCircle2 size={46} color="#62e09b" />
                  </div>
                  <h2 style={{ marginBottom: '12px' }}>تأكيد المشروع</h2>
                  <p style={{ color: '#b9c8d8', lineHeight: '1.8' }}>راجع بيانات طلبك، ثم اضغط على «تأكيد وإرسال الطلب» لإرسال الطلب.</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '15px', marginTop: '20px', padding: '20px', borderRadius: '12px', background: 'rgba(116,213,255,.1)', border: '1px solid rgba(116,213,255,.3)', fontSize: '20px', fontWeight: 'bold' }}>
                    <span>المبلغ المستحق</span>
                    <span>{price}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }} className="btn-row">
                    <button onClick={() => showPage(3)} style={{ flex: 1, padding: '14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.1)', color: 'white', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>رجوع</button>
                    <button onClick={confirmProject} disabled={submitting} style={{ flex: 1, padding: '14px', borderRadius: '10px', border: 'none', background: '#74d5ff', color: '#07131f', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', opacity: submitting ? 0.7 : 1 }}>
                      {submitting ? 'جاري الإرسال...' : 'تأكيد وإرسال الطلب'}
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '25px 10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '75px', height: '75px', margin: '0 auto 20px', borderRadius: '50%', background: 'rgba(80,220,150,.15)', border: '1px solid rgba(80,220,150,.5)', color: '#62e09b' }}>
                    <CheckCircle2 size={46} color="#62e09b" />
                  </div>
                  <h2 style={{ marginBottom: '12px' }}>تم إرسال طلبك بنجاح</h2>
                  <p style={{ color: '#b9c8d8', lineHeight: '1.8' }}>شكرًا لك. تم تسجيل مشروعك بنجاح، وسنتواصل معك بعد مراجعة الطلب.</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '15px', marginTop: '20px', padding: '20px', borderRadius: '12px', background: 'rgba(116,213,255,.1)', border: '1px solid rgba(116,213,255,.3)', fontSize: '20px', fontWeight: 'bold' }}>
                    <span>رقم الطلب</span>
                    <span>{orderNumber}</span>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      <style>{`
        .start-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }
        .payment-plans-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        input:focus, select:focus, textarea:focus {
          border-color: rgba(116,213,255,.6) !important;
        }
        @media (max-width: 700px) {
          .start-back-btn { top: 15px !important; right: 15px !important; width: 42px !important; height: 42px !important; }
          .start-container { width: 94% !important; padding: 74px 0 45px !important; }
          .start-header { padding-inline: 0 !important; margin-bottom: 20px !important; }
          .start-header h1 { font-size: 26px !important; }
          .start-step-pill { padding: 7px 11px !important; font-size: 12px !important; }
          .start-card { padding: 20px 15px !important; border-radius: 14px !important; }
          .start-inner-box { padding: 16px 14px !important; }
          .start-amount-box { padding: 15px !important; font-size: 17px !important; }
          .start-grid { grid-template-columns: 1fr !important; }
          .start-grid > div[style*="1 / -1"] { grid-column: auto !important; }
          .payment-plans-grid { grid-template-columns: 1fr !important; }
          .btn-row { flex-direction: column !important; }
          .coupon-row { flex-direction: column !important; }
          .coupon-row button { flex: auto !important; }
        }
      `}</style>
    </>
  );
}
