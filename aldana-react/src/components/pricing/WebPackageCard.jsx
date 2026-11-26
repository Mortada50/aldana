import { Check, LayoutTemplate, Layers, Crown } from 'lucide-react';

/**
 * WebPackageCard - بطاقة باقة موقع
 * المصدر: hagz.html
 * Props: package object from webPackages.js
 */
export default function WebPackageCard({ pkg, onBook }) {
  const { id, name, price, colorClass, badge, features } = pkg;

  const isSimple = colorClass === 'simple';
  const isMedium = colorClass === 'medium';
  const isPro = colorClass === 'pro';

  const cardBorderStyle = isPro
    ? { border: '2px solid #e9ae39' }
    : isSimple
    ? { borderColor: '#55dff7' }
    : { borderColor: '#71808d' };

  const titleColor = isSimple ? '#57def5' : isPro ? '#efb63f' : '#fff';
  const priceColor = isSimple ? '#57def5' : isPro ? '#efb63f' : '#fff';
  const checkColor = isPro ? '#efb63f' : '#55def7';
  const btnBg = isSimple ? '#55dff7' : isMedium ? '#eee' : '#efb63f';
  const btnColor = '#071522';

  // أيقونة الباقة المخصصة من Lucide
  const packageIcon = isPro ? (
    <Crown size={54} color="#efb63f" strokeWidth={1.8} />
  ) : isSimple ? (
    <LayoutTemplate size={54} color="#55dff7" strokeWidth={1.8} />
  ) : (
    <Layers size={54} color="#94a3b8" strokeWidth={1.8} />
  );

  return (
    <div
      className="package-card"
      style={{
        position: 'relative',
        background: 'rgba(7,22,38,.88)',
        border: '1px solid #536375',
        borderRadius: '25px',
        padding: '35px 30px 30px',
        minHeight: '510px',
        display: 'flex',
        flexDirection: 'column',
        transition: '.3s',
        ...cardBorderStyle,
      }}
    >
      {badge && (
        <span
          style={{
            position: 'absolute',
            top: '-15px',
            right: '25px',
            background: '#efb63f',
            color: '#071522',
            padding: '4px 14px',
            borderRadius: '15px',
            fontSize: '13px',
            fontWeight: 'bold',
          }}
        >
          {badge}
        </span>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', margin: '10px 0 16px' }}>
        {packageIcon}
      </div>

      <h2 style={{ textAlign: 'center', fontSize: '25px', color: titleColor }}>{name}</h2>

      <div
        style={{
          textAlign: 'center',
          fontSize: '36px',
          fontWeight: 800,
          margin: '10px 0 20px',
          color: priceColor,
        }}
      >
        {price} SR
      </div>

      <div style={{ height: '1px', background: '#42515f', marginBottom: '20px' }} />

      <ul style={{ listStyle: 'none', flex: 1, padding: 0 }}>
        {features.map((f, i) => (
          <li key={i} style={{ margin: '14px 0', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Check size={18} color={checkColor} strokeWidth={2.5} style={{ flexShrink: 0 }} />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => onBook(name, String(price))}
        style={{
          width: '100%',
          border: 0,
          borderRadius: '13px',
          padding: '14px',
          fontFamily: 'inherit',
          fontSize: '21px',
          fontWeight: 800,
          cursor: 'pointer',
          background: btnBg,
          color: btnColor,
          marginTop: 'auto',
          transition: '.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
      >
        احجز الآن
      </button>
    </div>
  );
}
