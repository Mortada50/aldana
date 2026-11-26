import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../constants/routes';
import { usePricing } from '../context/PricingContext';
import AppPlanCard from '../components/pricing/AppPlanCard';

/**
 * صفحة باقات التطبيقات — تدعم التسعير الديناميكي المحدث من لوحة الأدمن
 * المصدر: تطبيقات.html
 */
export default function AppPackages() {
  const { appPackages } = usePricing();
  useEffect(() => {
    document.title = 'ALDANA | باقات تطوير التطبيقات';
    document.body.className = 'body-app-packages';
    return () => { document.body.className = ''; };
  }, []);

  return (
    <>
      {/* Back button */}
      <Link
        to={ROUTES.HOME}
        className="back-btn-circle"
        title="العودة للرئيسية"
        style={{
          position: 'fixed',
          top: '25px',
          right: '30px',
          width: '48px',
          height: '48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid rgba(255,255,255,.35)',
          borderRadius: '50%',
          background: 'rgba(10,25,45,.65)',
          backdropFilter: 'blur(10px)',
          color: '#fff',
          textDecoration: 'none',
          transition: '.3s',
          zIndex: 10,
        }}
      >
        <ArrowRight size={24} color="#fff" strokeWidth={2.5} />
      </Link>

      {/* Header */}
      <header style={{ paddingTop: '25px', marginBottom: '35px', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '10px', fontSize: '38px', textShadow: '0 3px 15px rgba(0,0,0,.5)' }}>
          باقات تطوير التطبيقات
        </h1>
        <p style={{ color: 'rgba(255,255,255,.75)', fontSize: '17px', lineHeight: '1.7' }}>
          وعلى أيدي أصدق تطوير التطبيقات من البداية إلى دعم التطبيق
          <br />
          مع التركيز على تجربة مستخدم فعّالة.
        </p>
      </header>

      {/* Plans Grid */}
      <main
        className="plans-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          alignItems: 'stretch',
          gap: '22px',
          width: '90%',
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        {appPackages.map((plan) => (
          <AppPlanCard key={plan.id} plan={plan} />
        ))}
      </main>

      <style>{`
        .back-btn-circle:hover {
          transform: translateX(5px);
          background: rgba(40,90,150,.8) !important;
        }
        @media (max-width: 850px) {
          .plans-grid { grid-template-columns: 1fr !important; max-width: 450px !important; }
          header h1 { font-size: 30px !important; }
          header p { font-size: 15px !important; }
          .back-btn-circle { top: 15px !important; right: 15px !important; }
        }
      `}</style>
    </>
  );
}
