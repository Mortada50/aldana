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
        style={{
          position: 'fixed',
          top: '25px',
          right: '30px',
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
          background: 'rgba(20,30,45,0.7)',
        }}
      >
        <ArrowRight size={22} color="#fff" strokeWidth={2.5} />
      </Link>

      {/* Header */}
      <header
        style={{
          width: '100%',
          padding: '25px 45px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <img src="/assets/logo.png" style={{ width: '190px', height: 'auto' }} alt="ALDANA" />
        <nav style={{ display: 'flex', gap: '35px' }}>
          <Link to={ROUTES.HOME} style={{ color: '#63e5ff', textDecoration: 'none', fontSize: '17px', borderBottom: '3px solid #63e5ff', paddingBottom: '8px' }}>
            الرئيسية
          </Link>
          <a href="#contact" style={{ color: 'white', textDecoration: 'none', fontSize: '17px' }}>تواصل</a>
        </nav>
      </header>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '35px 20px 15px' }}>
        <h1 style={{ fontSize: '42px', fontWeight: 800 }}>
          تطوير المواقع والمنصات الرقمية
        </h1>
        <p style={{ marginTop: '10px', fontSize: '21px', color: '#ddd' }}>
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
          gap: '22px',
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
        style={{
          maxWidth: '1280px',
          margin: '0 auto 35px',
          border: '1px solid #354556',
          borderRadius: '18px',
          padding: '25px',
          display: 'flex',
          justifyContent: 'space-around',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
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
            style={{ flex: 1, borderLeft: i < 4 ? '1px solid #43505d' : 'none' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '6px' }}>
              {item.icon}
              <strong style={{ fontSize: '18px' }}>{item.title}</strong>
            </div>
            <span style={{ color: '#ddd', fontSize: '14px' }}>{item.desc}</span>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .packages-grid { grid-template-columns: 1fr !important; max-width: 550px !important; }
          .bottom-bar { flex-direction: column !important; gap: 20px; }
          .bottom-item { border-left: 0 !important; border-bottom: 1px solid #43505d !important; padding-bottom: 15px; }
          .bottom-item:last-child { border: 0 !important; }
          header { padding: 20px !important; }
          header img { width: 140px !important; }
          nav { gap: 15px !important; }
          h1 { font-size: 30px !important; }
        }
      `}</style>
    </>
  );
}
