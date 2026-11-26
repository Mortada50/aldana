import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

/**
 * Navbar الصفحة الرئيسية
 * المصدر: index.html - يحتوي على active scroll detection
 */
export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const handleScroll = () => {
      let current = '';
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
          current = section.id;
        }
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        width: '100%',
        height: '98px',
        background: '#08131f',
        borderBottom: '1px solid rgba(255,255,255,.08)',
        position: 'relative',
        zIndex: 1000,
      }}
    >
      <nav
        style={{
          width: '100%',
          maxWidth: '1180px',
          height: '100%',
          margin: 'auto',
          padding: '0 25px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            lineHeight: 1,
            cursor: 'pointer',
            textDecoration: 'none',
            color: 'white',
          }}
        >
          <div style={{ font: '26px Georgia, serif', letterSpacing: '1px' }}>
            ALDANA
          </div>
          <div
            style={{
              marginTop: '3px',
              color: '#c7c7c7',
              fontSize: '9px',
              letterSpacing: '4px',
            }}
          >
            SOFTWARE
          </div>
        </a>

        {/* Nav Links */}
        <div
          className="nav-links-wrapper"
          style={{ display: 'flex', alignItems: 'center', gap: '31px' }}
        >
          <a
            href="#home"
            className={`nav-link${activeSection === 'home' ? ' active' : ''}`}
            onClick={() => setActiveSection('home')}
          >
            الرئيسية
          </a>
          <a
            href="#services"
            className={`nav-link${activeSection === 'services' ? ' active' : ''}`}
            onClick={() => setActiveSection('services')}
          >
            الخدمات
          </a>
          <a
            href="#contact"
            className={`nav-link${activeSection === 'contact' ? ' active' : ''}`}
            onClick={() => setActiveSection('contact')}
          >
            تواصل
          </a>
        </div>
      </nav>

      {/* Responsive styles */}
      <style>{`
        .nav-links-wrapper {
          flex-wrap: wrap;
        }
        @media (max-width: 600px) {
          header {
            height: auto !important;
            min-height: 80px;
          }
          nav {
            flex-direction: column !important;
            padding: 17px 15px !important;
            gap: 17px;
          }
          .nav-links-wrapper {
            width: 100%;
            justify-content: center;
            gap: 13px !important;
          }
          .nav-link {
            font-size: 13px !important;
          }
        }
        @media (max-width: 900px) {
          .nav-links-wrapper {
            gap: 17px !important;
          }
          .nav-link {
            font-size: 14px !important;
          }
        }
      `}</style>
    </header>
  );
}
