import { useEffect, useState } from 'react';
import { Bot, Cpu, BarChart3, Scan, Network, Database, Paperclip } from 'lucide-react';
import NavbarText from '../components/common/NavbarText';
import { validateAIForm } from '../utils/validation';
import { aiService } from '../services/aiService';

/**
 * صفحة حلول الذكاء الاصطناعي
 * المصدر: solutions.html
 */
export default function AISolutions() {
  const [idea, setIdea] = useState('');
  const [phone, setPhone] = useState('');
  const [aiFiles, setAiFiles] = useState([]);
  const [message, setMessage] = useState('');
  const [messageColor, setMessageColor] = useState('');

  useEffect(() => {
    document.title = 'حلول الذكاء الاصطناعي | ALDANA';
    document.body.className = 'body-solutions';
    return () => { document.body.className = ''; };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const result = validateAIForm(idea, phone);
    if (!result.valid) {
      setMessage(result.message);
      setMessageColor(result.color);
      return;
    }

    setMessage('جاري إرسال الطلب...');
    setMessageColor('#82d3e2');

    try {
      const res = await aiService.submitAIRequest({ idea, phone }, aiFiles);
      setMessage(`تم استقبال طلبك بنجاح وسيتواصل معك فريقنا قريباً (رقم الطلب: ${res.requestNumber || ''})`);
      setMessageColor('#62e09b');
      setIdea('');
      setPhone('');
      setAiFiles([]);
    } catch (err) {
      setMessage(err.message || 'تعذر إرسال الطلب.');
      setMessageColor('#ff8585');
    }
  }

  function fillExample() {
    setIdea('أرغب في تطوير روبوت دردشة ذكي لخدمة العملاء، يستطيع الإجابة عن الاستفسارات وتقديم التوصيات بشكل تلقائي.');
  }

  // أيقونات الذكاء الاصطناعي العائمة من Lucide React
  const techIcons = [
    {
      cls: 'icon-1',
      pos: { top: '12%', left: '28%' },
      label: 'Chatbot',
      icon: <Bot size={28} strokeWidth={1.8} />,
    },
    {
      cls: 'icon-2',
      pos: { top: '29%', left: '23%' },
      label: 'Machine Learning',
      icon: <Cpu size={28} strokeWidth={1.8} />,
    },
    {
      cls: 'icon-3',
      pos: { top: '44%', left: '29%' },
      label: 'Data Analysis',
      icon: <BarChart3 size={28} strokeWidth={1.8} />,
    },
    {
      cls: 'icon-4',
      pos: { bottom: '18%', left: '35%' },
      label: 'Vision Sensor',
      icon: <Scan size={28} strokeWidth={1.8} />,
    },
    {
      cls: 'icon-5',
      pos: { top: '70%', right: '35%' },
      label: 'AI Network',
      icon: <Network size={28} strokeWidth={1.8} />,
    },
    {
      cls: 'icon-6',
      pos: { bottom: '10%', left: '62%' },
      label: 'Data Science',
      icon: <Database size={28} strokeWidth={1.8} />,
    },
  ];

  return (
    <>
      <NavbarText />

      <main
        className="ai-main"
        style={{
          minHeight: 'calc(100vh - 73px)',
          position: 'relative',
          overflow: 'hidden',
          padding: '42px 20px',
          background: `
            linear-gradient(#03101c30, #03101c30),
            url('/assets/rav.png') center/cover no-repeat
          `,
        }}
      >
        {/* الأيقونات العائمة */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }} className="floating-icons-wrap">
          {techIcons.map((icon) => (
            <div
              key={icon.cls}
              style={{
                position: 'absolute',
                width: '55px',
                height: '55px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '3px',
                color: '#bcecf4',
                background: 'rgba(95,180,199,.15)',
                border: '1px solid rgba(137,214,229,.4)',
                borderRadius: '11px',
                boxShadow: '0 0 15px rgba(81,195,220,.19)',
                backdropFilter: 'blur(5px)',
                ...icon.pos,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon.icon}</div>
              <span style={{ fontSize: '7px', color: '#d5edf1' }}>{icon.label}</span>
            </div>
          ))}
        </div>

        {/* المحتوى */}
        <div style={{ width: '100%', maxWidth: '780px', margin: 'auto', position: 'relative', zIndex: 2 }}>

          {/* العنوان */}
          <div
            style={{
              width: '520px',
              maxWidth: '100%',
              margin: '0 auto 25px 0',
              textAlign: 'center',
              direction: 'rtl',
            }}
            className="ai-heading"
          >
            <h1 style={{ width: '100%', fontSize: '31px', marginBottom: '13px', textAlign: 'center' }}>
              اخبرنا عن أدواتك التقنية المطلوبة
            </h1>
            <p style={{ width: '100%', fontSize: '16px', lineHeight: '1.9', color: '#e3e9ec', textAlign: 'center' }}>
              اكتب حلول الذكاء الاصطناعي التي ترغب في تطبيقها على موقعك الإلكتروني أو تطبيقك
            </p>
          </div>

          {/* التخطيط الرئيسي */}
          <div className="ai-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,520px) 235px', gap: '22px', alignItems: 'center', direction: 'ltr' }}>

            {/* نموذج الإرسال */}
            <div style={{ width: '100%', direction: 'rtl' }}>
              <form id="aiRequestForm" onSubmit={handleSubmit}>
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="على سبيل المثال: تطوير روبوت دردشة ذكي، نظام توصية منتجات، أو تكامل التعرف على الصور... (اكتب فكرتك هنا)"
                  minLength={5}
                  required
                  style={{
                    width: '100%',
                    height: '145px',
                    padding: '18px 22px',
                    color: 'white',
                    background: 'rgba(6,25,39,.85)',
                    border: '1.5px solid #8acbd9',
                    borderRadius: '22px',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'Tahoma',
                    fontSize: '15px',
                    lineHeight: '1.8',
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px' }} className="phone-row-ai">
                  <label style={{ fontSize: '13px', whiteSpace: 'nowrap' }}>رقم الجوال *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XXXXXXXX"
                    pattern="05[0-9]{8}"
                    maxLength={10}
                    inputMode="numeric"
                    required
                    style={{
                      flex: 1,
                      minWidth: 0,
                      padding: '11px',
                      background: 'rgba(6,25,39,.91)',
                      color: 'white',
                      border: '1px solid #7dd8e7',
                      borderRadius: '10px',
                      outline: 'none',
                      direction: 'ltr',
                      textAlign: 'right',
                      fontSize: '14px',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '12px' }}>
                  <label style={{ fontSize: '13px', color: '#bcecf4' }}>إرفاق ملفات أو تصاميم توضيحية (اختياري)</label>
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx,.zip,.rar"
                    onChange={(e) => setAiFiles(Array.from(e.target.files || []))}
                    style={{
                      width: '100%',
                      maxWidth: '100%',
                      padding: '8px 12px',
                      background: 'rgba(6,25,39,.91)',
                      color: 'white',
                      border: '1px dashed #7dd8e7',
                      borderRadius: '10px',
                      outline: 'none',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  />
                  {aiFiles.length > 0 && (
                    <small style={{ color: '#62e09b', fontSize: '12px', display: 'flex', alignItems: 'flex-start', gap: '5px', overflowWrap: 'anywhere' }}>
                      <Paperclip size={14} color="#62e09b" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>تم اختيار {aiFiles.length} ملف: {aiFiles.map((f) => f.name).join('، ')}</span>
                    </small>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '11px', marginTop: '18px' }}>
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      maxWidth: '340px',
                      padding: '12px 20px',
                      color: 'white',
                      background: 'linear-gradient(100deg, #087b8c, #1a9cae)',
                      border: '1px solid #64d8e8',
                      borderRadius: '30px',
                      fontFamily: 'Tahoma',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      boxShadow: '0 0 17px rgba(55,209,229,.25)',
                      transition: '.3s',
                    }}
                    className="submit-ai-btn"
                  >
                    إرسال للمراجعة (بانتظار التأكيد)
                  </button>

                  <button
                    type="button"
                    onClick={fillExample}
                    style={{
                      minWidth: '160px',
                      padding: '10px 25px',
                      color: 'white',
                      background: 'rgba(6,17,29,.8)',
                      border: '1px solid #699eac',
                      borderRadius: '30px',
                      fontFamily: 'Tahoma',
                      fontSize: '14px',
                      cursor: 'pointer',
                      transition: '.3s',
                    }}
                    className="example-ai-btn"
                  >
                    أمثلة للحلول
                  </button>
                </div>

                {message && (
                  <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '13px', lineHeight: '1.8', color: messageColor }}>
                    {message}
                  </p>
                )}
              </form>
            </div>

            {/* بطاقة المراجعة */}
            <aside
              className="ai-aside"
              style={{
                width: '235px',
                minHeight: '175px',
                padding: '23px 19px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                background: 'linear-gradient(145deg, rgba(91,101,109,.88), rgba(38,48,57,.93))',
                border: '1px solid rgba(255,255,255,.19)',
                borderRadius: '16px',
                direction: 'rtl',
                textAlign: 'right',
              }}
            >
              <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>قيد المراجعة:</h2>
              <p style={{ fontSize: '14px', lineHeight: '1.9' }}>
                قيد المراجعة: فكرتك ستتم مراجعتها من قبل فريقنا للتأكد من إمكانية التنفيذ.
              </p>
            </aside>
          </div>
        </div>
      </main>

      <footer style={{ padding: '13px', background: '#06111d', color: '#84939a', textAlign: 'center', fontSize: '12px' }}>
        جميع الحقوق محفوظة © ALDANA SOFTWARE 2026
      </footer>

      <style>{`
        .submit-ai-btn:hover { background: #24aabb !important; transform: translateY(-2px); }
        .example-ai-btn:hover { background: rgba(35,113,130,.4) !important; }
        .ai-main textarea:focus, .ai-main input:focus { border-color: #a2eaf3 !important; box-shadow: 0 0 15px rgba(91,220,237,.19); }
        @media (max-width: 900px) {
          .ai-layout { grid-template-columns: 1fr !important; direction: rtl !important; }
          .ai-aside { width: 100% !important; min-height: auto !important; text-align: center !important; }
          .ai-heading { width: 100% !important; margin: 0 0 25px 0 !important; }
          .ai-heading h1 { font-size: 27px !important; }
          .floating-icons-wrap { opacity: .25; }
        }
        @media (max-width: 600px) {
          .ai-main { padding: 30px 15px !important; }
          .ai-heading h1 { font-size: 22px !important; line-height: 1.6; }
          .ai-heading p { font-size: 14px !important; }
          .ai-main textarea { height: 140px !important; font-size: 14px !important; padding: 15px !important; }
          .phone-row-ai { flex-wrap: wrap; }
          .phone-row-ai input { flex-basis: 100%; width: 100%; }
          .submit-ai-btn { max-width: 100% !important; width: 100% !important; font-size: 14px !important; }
          .example-ai-btn { min-width: 0 !important; width: 100% !important; max-width: 240px; }
          .floating-icons-wrap { opacity: .15; }
        }
      `}</style>
    </>
  );
}
