import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

/**
 * Navbar نصي (ALDANA / SOFTWARE)
 * المصدر: solutions.html
 */
export default function NavbarText() {
  return (
    <header
      style={{
        height: '73px',
        background: '#08131f',
        borderBottom: '1px solid #ffffff12',
      }}
    >
      <nav
        style={{
          maxWidth: '1250px',
          height: '100%',
          margin: 'auto',
          padding: '0 30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link
          to={ROUTES.HOME}
          style={{ textDecoration: 'none', color: 'white', textAlign: 'center' }}
        >
          <div style={{ font: '25px Georgia', letterSpacing: '2px' }}>ALDANA</div>
          <div style={{ fontSize: '9px', color: '#9db6bf', letterSpacing: '4px', marginTop: '4px' }}>
            SOFTWARE
          </div>
        </Link>

        <Link
          to={ROUTES.HOME}
          style={{ color: '#91c9d4', textDecoration: 'none', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <ArrowRight size={16} />
          <span>العودة للرئيسية</span>
        </Link>
      </nav>

      <style>{`
        @media (max-width: 600px) {
          nav {
            padding: 0 15px !important;
          }
          nav div:first-child div:first-child {
            font-size: 21px !important;
          }
        }
      `}</style>
    </header>
  );
}
