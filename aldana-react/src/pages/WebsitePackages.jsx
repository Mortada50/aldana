import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Star, TrendingUp, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';
import { ROUTES } from '../constants/routes';
import { usePricing } from '../context/PricingContext';
import WebPackageCard from '../components/pricing/WebPackageCard';

/**
 * صفحة باقات المواقع — تدعم التسعير الديناميكي المحدث من لوحة الأدمن
 * المصدر: hagz.html
 */
export default function WebsitePackages() {
  const navigate = useNavigate();
  const { webPackages } = usePricing();

  useEffect(() => {
    document.title = 'ALDANA | الباقات';
    document.body.className = 'body-packages';
    return () => { document.body.className = ''; };
  }, []);

  function handleBook(packageName, price) {
    navigate(`${ROUTES.WEBSITE_BOOKING}?package=${encodeURIComponent(packageName)}&price=${encodeURIComponent(price)}`);
  }

  return (
    <>
      {/* Back button */}
      <Link
        to={ROUTES.HOME}
        className="pkg-back-btn"
        aria-label="العودة للرئيسية"
        style={{
          position: 'fixed',
          top: '25px',
          right: '25px',
          zIndex: 9999,
          color: 'white',
          textDecoration: 'none',
          fontSize: '28px',
          fontWeight: 'bold',
          width: '45px',
          height: '45px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid rgba(255,255,255,0.3)',
          borderRadius: '50%',
          background: 'rgba(20,30,45,0.85)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <ArrowRight size={22} color="#fff" strokeWidth={2.5} />
      </Link>

      {/* Header */}
      <header
        className="pkg-header"
        style={{
          width: '100%',
          padding: '25px 95px 25px 45px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
          gap: '16px',
        }}
      >
        <img src="/assets/logo.png" style={{ width: '190px', height: 'auto' }} alt="ALDANA" />
        <nav className="pkg-nav" style={{ display: 'flex', gap: '35px', alignItems: 'center' }}>
          <Link to={ROUTES.HOME} style={{ color: '#63e5ff', textDecoration: 'none', fontSize: '17px', borderBottom: '3px solid #63e5ff', paddingBottom: '8px', whiteSpace: 'nowrap' }}>
            الرئيسية
          </Link>
          <Link to={`${ROUTES.HOME}#contact`} style={{ color: 'white', textDecoration: 'none', fontSize: '17px', whiteSpace: 'nowrap' }}>تواصل</Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="pkg-hero" style={{ textAlign: 'center', padding: '35px 20px 15px' }}>
        <h1 className="pkg-title" style={{ fontSize: '42px', fontWeight: 800 }}>
          تطوير المواقع والمنصات الرقمية
        </h1>
        <p className="pkg-subtitle" style={{ marginTop: '10px', fontSize: '21px', color: '#ddd' }}>
          حلول رقمية <span style={{ color: '#55def7' }}>مبتكرة</span> لمستقبل أعمالك
        </p>
      </section>

      {/* Packages Grid */}
      <section
        className="packages-grid"
        style={{
          maxWidth: '1150px',
          margin: '30px auto 50px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '26px',
          padding: '0 20px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {webPackages.map((pkg) => (
          <WebPackageCard key={pkg.id} pkg={pkg} onBook={handleBook} />
        ))}
      </section>

      {/* Bottom Bar */}
      <div
        className="bottom-bar-wrap"
        style={{
          maxWidth: '1280px',
          margin: '0 auto 35px',
          padding: '0 20px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            border: '1px solid #354556',
            borderRadius: '18px',
            padding: '25px',
            display: 'flex',
            justifyContent: 'space-around',
            textAlign: 'center',
          }}
          className="bottom-bar"
        >
          {[
            { icon: <Star size={20} color="#eab33f" />, title: 'ثقة عملائنا', desc: 'نجاحك هو هدفنا' },
            { icon: <TrendingUp size={20} color="#55dff7" />, title: 'حلول تناسبك', desc: 'نحوّل أفكارك إلى واقع' },
            { icon: <ShieldCheck size={20} color="#62e09b" />, title: 'دعم مستمر', desc: 'مرافقة دائمة لنجاحك' },
            { icon: <CheckCircle2 size={20} color="#55dff7" />, title: 'جودة عالية', desc: 'تصميم عصري ومميز' },
            { icon: <Zap size={20} color="#eab33f" />, title: 'تسليم سريع', desc: 'في الوقت المحدد' },
          ].map((item, i) => (
            <div
              key={i}
              className="bottom-item"
              style={{ flex: 1, borderLeft: i < 4 ? '1px solid #43505d' : 'none', padding: '0 10px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '6px' }}>
                {item.icon}
                <strong style={{ fontSize: '18px' }}>{item.title}</strong>
              </div>
              <span style={{ color: '#ddd', fontSize: '14px' }}>{item.desc}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .packages-grid { grid-template-columns: repeat(2, 1fr) !important; max-width: 820px !important; }
          .bottom-bar { flex-wrap: wrap; gap: 20px; }
          .bottom-item { flex: 1 1 180px !important; border-left: 0 !important; }
        }
        @media (max-width: 768px) {
          .packages-grid { grid-template-columns: 1fr !important; max-width: 500px !important; gap: 32px !important; }
          .bottom-bar { flex-direction: column !important; gap: 18px; padding: 20px 16px !important; }
          .bottom-item { border-left: 0 !important; border-bottom: 1px solid #43505d !important; padding: 0 0 15px !important; flex: auto !important; }
          .bottom-item:last-child { border: 0 !important; padding-bottom: 0 !important; }
          .pkg-back-btn { top: 16px !important; right: 16px !important; width: 42px !important; height: 42px !important; }
          .pkg-header { padding: 16px 70px 16px 18px !important; }
          .pkg-header img { width: 130px !important; }
          .pkg-nav { gap: 14px !important; }
          .pkg-nav a { font-size: 15px !important; }
          .pkg-hero { padding: 22px 16px 10px !important; }
          .pkg-title { font-size: 28px !important; line-height: 1.4; }
          .pkg-subtitle { font-size: 16px !important; }
        }
        @media (max-width: 420px) {
          .pkg-header { flex-wrap: wrap; }
          .pkg-header img { width: 115px !important; }
        }
      `}</style>
    </>
  );
}
