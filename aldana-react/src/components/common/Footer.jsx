import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

/**
 * Footer - المصدر: index.html
 * 3 أعمدة: روابط سريعة، خدماتنا، اتصل بنا
 */
export default function Footer() {
  return (
    <footer style={{ padding: '48px 30px 20px', background: '#07111c' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          margin: 'auto',
          paddingBottom: '45px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '70px',
        }}
        className="footer-grid"
      >
        {/* روابط سريعة */}
        <div>
          <h3 style={{ marginBottom: '18px', color: '#fff', fontSize: '22px' }}>روابط سريعة</h3>
          <Link to={ROUTES.ABOUT} className="footer-link" style={{ display: 'block', color: '#9da5aa', fontSize: '14px', lineHeight: '2.2', transition: '.3s' }}>من نحن</Link>
          <a href="#" className="footer-link" style={{ display: 'block', color: '#9da5aa', fontSize: '14px', lineHeight: '2.2', transition: '.3s' }}>المدونة</a>
          <a href="#contact" className="footer-link" style={{ display: 'block', color: '#9da5aa', fontSize: '14px', lineHeight: '2.2', transition: '.3s' }}>تواصل معنا</a>
        </div>

        {/* خدماتنا */}
        <div>
          <h3 style={{ marginBottom: '18px', color: '#fff', fontSize: '22px' }}>خدماتنا</h3>
          <a href="#services" className="footer-link" style={{ display: 'block', color: '#9da5aa', fontSize: '14px', lineHeight: '2.2', transition: '.3s' }}>تطوير الويب</a>
          <a href="#services" className="footer-link" style={{ display: 'block', color: '#9da5aa', fontSize: '14px', lineHeight: '2.2', transition: '.3s' }}>تطوير التطبيقات</a>
          <Link to={ROUTES.AI_SOLUTIONS} className="footer-link" style={{ display: 'block', color: '#9da5aa', fontSize: '14px', lineHeight: '2.2', transition: '.3s' }}>حلول الذكاء الاصطناعي</Link>
        </div>

        {/* اتصل بنا */}
        <div>
          <h3 style={{ marginBottom: '18px', color: '#fff', fontSize: '22px' }}>اتصل بنا</h3>
          <p style={{ color: '#9da5aa', fontSize: '14px', lineHeight: '2.2', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Phone size={15} color="#7ed8e7" />
            <span>+966559522978</span>
          </p>
        </div>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          margin: 'auto',
          paddingTop: '21px',
          color: '#858e94',
          textAlign: 'center',
          fontSize: '14px',
          borderTop: '1px solid rgba(255,255,255,.12)',
        }}
      >
        جميع الحقوق محفوظة © ALDANA SOFTWARE 2026
      </div>

      <style>{`
        .footer-link:hover {
          color: #7ed8e7 !important;
          transform: translateX(-3px);
        }
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
            text-align: center;
          }
          .footer-grid div:last-child p {
            justify-content: center;
          }
        }
        @media (max-width: 600px) {
          footer {
            padding-inline: 20px !important;
          }
        }
      `}</style>
    </footer>
  );
}
