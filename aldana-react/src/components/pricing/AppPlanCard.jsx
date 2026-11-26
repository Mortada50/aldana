import { Link } from 'react-router-dom';
import { Check, Smartphone, Layers, Rocket } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

/**
 * AppPlanCard - بطاقة باقة تطبيق
 * المصدر: تطبيقات.html
 */
export default function AppPlanCard({ plan }) {
  const { id, name, price, colorClass, popular, popularLabel, features } = plan;

  const isBasic = colorClass === 'basic';
  const isPopular = popular;
  const priceColor = isBasic ? '#63a8ff' : '#ff9b67';

  // أيقونة باقة التطبيق من Lucide
  const planIcon = id === 'advanced' ? (
    <Rocket size={38} color="#ff9b67" strokeWidth={1.8} />
  ) : isPopular ? (
    <Layers size={38} color="#ff9b67" strokeWidth={1.8} />
  ) : (
    <Smartphone size={38} color="#63a8ff" strokeWidth={1.8} />
  );

  return (
    <div
      className={`app-plan ${isPopular ? 'popular-plan' : ''}`}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '365px',
        padding: '25px 22px',
        border: isPopular ? '2px solid rgba(80,150,255,.8)' : '1px solid rgba(170,190,210,.35)',
        borderRadius: '15px',
        background: isPopular
          ? 'linear-gradient(145deg, rgba(40,55,70,.92), rgba(25,31,40,.96))'
          : 'linear-gradient(145deg, rgba(38,44,50,.88), rgba(22,29,35,.95))',
        boxShadow: 'inset 0 0 20px rgba(255,255,255,.025), 0 5px 18px rgba(0,0,0,.25)',
        backdropFilter: 'blur(8px)',
        transition: '.35s',
      }}
    >
      {isPopular && (
        <div
          style={{
            position: 'absolute',
            top: '-2px',
            left: '50%',
            width: '75%',
            height: '2px',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(90deg, transparent, #5096ff, transparent)',
          }}
        />
      )}

      {popularLabel && (
        <span
          style={{
            alignSelf: 'flex-start',
            padding: '3px 12px',
            borderRadius: '20px',
            background: '#ff7b47',
            color: 'white',
            fontSize: '11px',
            fontWeight: 'bold',
            marginBottom: '10px',
          }}
        >
          {popularLabel}
        </span>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {planIcon}
        </div>
        <h3 style={{ fontSize: '22px', color: 'white' }}>{name}</h3>
      </div>

      <div style={{ margin: '8px 0 15px', fontSize: '26px', fontWeight: 'bold', color: priceColor }}>
        {typeof price === 'number' ? `${price.toLocaleString('ar-SA')} ريال` : price}
      </div>

      <ul style={{ listStyle: 'none', margin: '0 0 25px', padding: 0, flex: 1 }}>
        {features.map((f, i) => (
          <li
            key={i}
            style={{
              padding: '6px 0',
              borderBottom: '1px solid rgba(255,255,255,.07)',
              color: '#d0d8e0',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Check size={16} color="#62e09b" strokeWidth={2.5} style={{ flexShrink: 0 }} />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Link
        to={ROUTES.START_PROJECT}
        style={{
          display: 'block',
          width: '100%',
          padding: '11px',
          marginTop: 'auto',
          borderRadius: '25px',
          border: 'none',
          background: isPopular ? '#5096ff' : 'rgba(255,255,255,.1)',
          color: 'white',
          textAlign: 'center',
          textDecoration: 'none',
          fontSize: '15px',
          fontWeight: 'bold',
          transition: '.3s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = isPopular ? '#74b0ff' : 'rgba(255,255,255,.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = isPopular ? '#5096ff' : 'rgba(255,255,255,.1)';
        }}
      >
        ابدأ الآن
      </Link>
    </div>
  );
}
