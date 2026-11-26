import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

/**
 * Navbar بسيط مع شعار PNG
 * المصدر: hagz.html و booking.html
 * Props:
 *   - backLabel: نص رابط الرجوع
 *   - backTo: مسار رابط الرجوع
 *   - showNav: هل تظهر روابط التنقل (default: true)
 */
export default function NavbarLogo({ backLabel, backTo, showNav = true }) {
  return (
    <header
      style={{
        position: 'relative',
        zIndex: 2,
        padding: '25px 45px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <img src="/assets/logo.png" alt="ALDANA" style={{ width: '190px', height: 'auto' }} />

      {showNav && (
        <nav style={{ display: 'flex', gap: '35px' }}>
          <Link
            to={ROUTES.HOME}
            style={{ color: 'white', textDecoration: 'none', fontSize: '17px' }}
          >
            الرئيسية
          </Link>
          {backLabel && backTo ? (
            <Link
              to={backTo}
              style={{ color: '#5ee4fa', textDecoration: 'none', fontSize: '17px' }}
            >
              {backLabel}
            </Link>
          ) : (
            <a href="#contact" style={{ color: 'white', textDecoration: 'none', fontSize: '17px' }}>
              تواصل
            </a>
          )}
        </nav>
      )}

      {/* Responsive */}
      <style>{`
        @media (max-width: 900px) {
          header {
            padding: 20px !important;
          }
          header img {
            width: 140px !important;
          }
          nav {
            gap: 15px !important;
          }
        }
      `}</style>
    </header>
  );
}
