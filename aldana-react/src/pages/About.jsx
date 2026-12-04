import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ROUTES } from '../constants/routes';

/**
 * صفحة من نحن
 * المصدر: about.html
 */
export default function About() {
  useEffect(() => {
    document.title = 'من نحن | ALDANA';
    document.body.style.background = '#091426';
    document.body.style.color = '#fff';
    document.body.style.fontFamily = '"Cairo", sans-serif';
    return () => {
      document.body.style.background = '';
      document.body.style.color = '';
      document.body.style.fontFamily = '';
    };
  }, []);

  return (
    <section
      className="about-section"
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflowX: 'hidden',
        paddingBottom: '85px',
        background: `
          radial-gradient(circle at 50% 45%, rgba(25,42,67,.45), transparent 55%),
          linear-gradient(180deg, #091426 0%, #0b1729 100%)
        `,
      }}
    >
      {/* زر العودة */}
      <Link to={ROUTES.HOME} className="back-home-btn" aria-label="العودة للرئيسية">
        <ArrowRight size={26} color="#fff" strokeWidth={2.5} />
        <span className="home-tooltip">العودة للرئيسية</span>
      </Link>

      {/* منطقة الشعار */}
      <div
        className="logo-area"
        style={{
          height: '210px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid rgba(255,255,255,.05)',
        }}
      >
        <img
          src="/assets/logo.png"
          alt="ALDANA Software Engineering"
          style={{ width: '205px', maxWidth: '60%', height: 'auto', objectFit: 'contain' }}
        />
      </div>

      {/* المحتوى */}
      <main
        className="about-main"
        style={{
          width: 'min(740px, 90%)',
          margin: '0 auto',
          paddingTop: '48px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* الديكور العلوي */}
        <div className="decoration-line" style={{ marginBottom: '18px' }}>
          <Sparkles size={20} color="#d7b37d" />
        </div>

        <h1 className="about-h1" style={{ color: '#d8b27b', fontSize: '49px', fontWeight: 500, marginBottom: '13px' }}>
          من نحن
        </h1>
        <div style={{ width: '43px', height: '2px', background: '#c9a979', margin: '0 auto 27px' }} />

        <p
          className="about-p"
          style={{
            maxWidth: '660px',
            margin: '0 auto',
            color: '#f2f2f2',
            fontSize: '18px',
            lineHeight: '2.1',
            fontWeight: 400,
          }}
        >
          في الدانه، نؤمن أن التقنية ليست مجرد أدوات،
          <br className="about-br" />{' '}
          بل وسيلة لصناعة أفكار أفضل وبناء أعمال أقوى.
        </p>

        <div style={{ width: '43px', height: '2px', background: '#c9a979', margin: '27px auto' }} />

        <p
          className="about-p"
          style={{
            maxWidth: '660px',
            margin: '0 auto',
            color: '#f2f2f2',
            fontSize: '18px',
            lineHeight: '2.1',
            fontWeight: 400,
          }}
        >
          نطوّر مواقع وتطبيقات وأنظمة رقمية تجمع بين
          <br className="about-br" />{' '}
          التصميم والبرمجة والابتكار، ونحوّل الأفكار من
          <br className="about-br" />{' '}
          مجرد تصور إلى تجربة رقمية متكاملة.
        </p>

        <div style={{ width: '43px', height: '2px', background: '#c9a979', margin: '27px auto' }} />

        <p
          className="about-p"
          style={{
            maxWidth: '660px',
            margin: '0 auto',
            color: '#f2f2f2',
            fontSize: '18px',
            lineHeight: '2.1',
            fontWeight: 400,
          }}
        >
          نهتم بأن يكون كل مشروع مختلفًا، لذلك نبني
          <br className="about-br" />{' '}
          حلولنا بما يتناسب مع احتياجك وطبيعة عملك
          <br className="about-br" />{' '}
          وطموحك.
        </p>

        {/* الديكور السفلي */}
        <div className="decoration-line" style={{ marginTop: '38px', marginBottom: '10px' }}>
          <Sparkles size={20} color="#d7b37d" />
        </div>

        <p style={{ color: '#d8b27b', fontSize: '18px', lineHeight: 2, marginTop: '15px' }}>
          الدانه — نصنع التقنية التي تصنع الفرق.
        </p>
      </main>

      {/* الموجات الديكورية */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '180px',
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div className="wave" style={{ bottom: '35px', left: '-12%' }} />
        <div className="wave" style={{ bottom: '15px', left: '-10%', opacity: .65 }} />
        <div className="wave" style={{ bottom: '-15px', left: '15%', transform: 'rotate(-8deg)', opacity: .5 }} />
      </div>

      <style>{`
        .back-home-btn {
          position: absolute;
          top: 25px;
          right: 30px;
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: #168bd0;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          z-index: 1000;
          box-shadow: 0 5px 20px rgba(0,0,0,.25);
          transition: .3s;
        }
        .back-home-btn:hover {
          background: #2499df;
          transform: scale(1.05);
        }
        .home-tooltip {
          position: absolute;
          top: 62px;
          right: 50%;
          transform: translate(50%, -5px);
          background: #202936;
          color: #fff;
          padding: 8px 17px;
          white-space: nowrap;
          font-size: 13px;
          opacity: 0;
          visibility: hidden;
          transition: .25s;
          border: 1px solid #d9d9d9;
        }
        .back-home-btn:hover .home-tooltip {
          opacity: 1;
          visibility: visible;
          transform: translate(50%, 0);
        }
        .wave {
          position: absolute;
          width: 125%;
          height: 130px;
          border-top: 1px solid rgba(190,198,210,.2);
          border-radius: 50%;
          transform: rotate(9deg);
        }
        .decoration-line {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 25px;
        }
        .decoration-line::before, .decoration-line::after {
          content: "";
          width: 105px;
          height: 1px;
        }
        .decoration-line::before { background: linear-gradient(to left, transparent, #c9a979); }
        .decoration-line::after { background: linear-gradient(to right, transparent, #c9a979); }
        @media (max-width: 900px) {
          .logo-area { height: 185px !important; }
          .logo-area img { width: 180px !important; }
          .about-h1 { font-size: 43px !important; }
          .about-p { font-size: 17px !important; }
        }
        @media (max-width: 600px) {
          .back-home-btn { top: 15px !important; right: 15px !important; width: 46px !important; height: 46px !important; }
          .logo-area { height: 165px !important; }
          .logo-area img { width: 155px !important; }
          .about-main { width: 88% !important; padding-top: 35px !important; }
          .decoration-line { gap: 13px !important; }
          .decoration-line::before, .decoration-line::after { width: 65px !important; }
          .about-h1 { font-size: 34px !important; }
          .about-p { font-size: 15px !important; line-height: 1.9 !important; }
          .about-br { display: none; }
        }
      `}</style>
    </section>
  );
}
