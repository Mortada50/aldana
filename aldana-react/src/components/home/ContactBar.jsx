import { MessageCircle, Mail } from 'lucide-react';

/**
 * ContactBar - شريط التواصل
 * المصدر: index.html - section#contact
 */
export default function ContactBar() {
  return (
    <section
      id="contact"
      style={{
        width: '100%',
        minHeight: '78px',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(90deg, #27343d, #172630, #27343d)',
        borderBlock: '1px solid rgba(255,255,255,.08)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          margin: 'auto',
          padding: '0 25px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
        }}
        className="contact-inner"
      >
        <div style={{ fontSize: '21px', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
          شريط التواصل
        </div>

        <div className="contact-info" style={{ display: 'flex', gap: '24px', color: '#b8c0c5', fontSize: '13px', alignItems: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MessageCircle size={15} color="#7bd4e3" />
            <span>الواتساب: +966559522978</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Mail size={15} color="#7bd4e3" />
            <span>البريد: aldana.software@gmail.com</span>
          </span>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <a
            href="https://www.linkedin.com/in/aldana-a-696162431/"
            title="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            style={{
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#12222c',
              background: '#7bd4e3',
              borderRadius: '50%',
              transition: '.3s',
              textDecoration: 'none',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="#"
            title="Instagram"
            className="social-icon"
            style={{
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#12222c',
              background: '#7bd4e3',
              borderRadius: '50%',
              transition: '.3s',
              textDecoration: 'none',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        .social-icon:hover {
          transform: translateY(-3px);
          background: #a1e6ef !important;
        }
        @media (max-width: 900px) {
          .contact-inner {
            flex-wrap: wrap;
            justify-content: center !important;
            padding: 20px !important;
          }
        }
        @media (max-width: 600px) {
          .contact-inner {
            flex-direction: column;
            text-align: center;
          }
          .contact-info {
            flex-direction: column;
            gap: 8px !important;
          }
        }
      `}</style>
    </section>
  );
}
