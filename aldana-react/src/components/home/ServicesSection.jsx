import { Link } from 'react-router-dom';
import { Globe, Smartphone, Bot } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

/**
 * ServicesSection - قسم الخدمات
 * المصدر: index.html - section.services
 * 3 بطاقات: تطوير الويب، تطوير التطبيقات، حلول الذكاء الاصطناعي
 */
export default function ServicesSection() {
  const services = [
    {
      to: ROUTES.WEBSITE_PACKAGES,
      icon: <Globe size={46} strokeWidth={1.75} style={{ marginBottom: '14px', color: '#72d5e4' }} />,
      title: 'تطوير الويب',
      description: 'تطوير مواقع ويب مبتكرة تلبي احتياجات عملائنا بأعلى جودة',
    },
    {
      to: ROUTES.APP_PACKAGES,
      icon: <Smartphone size={46} strokeWidth={1.75} style={{ marginBottom: '14px', color: '#72d5e4' }} />,
      title: 'تطوير التطبيقات',
      description: 'تطوير تطبيقات مميزة للحلول الرقمية الحديثة والمبتكرة.',
    },
    {
      to: ROUTES.AI_SOLUTIONS,
      icon: <Bot size={46} strokeWidth={1.75} style={{ marginBottom: '14px', color: '#72d5e4' }} />,
      title: 'حلول الذكاء الاصطناعي',
      description: 'حلول ذكاء اصطناعي مبتكرة ومتطورة تساعد على تطوير الأعمال.',
    },
  ];

  return (
    <section
      id="services"
      style={{ marginTop: '-1px', padding: '0 30px 65px', background: '#07111c' }}
    >
      <div
        className="services-grid"
        style={{
          display: 'grid',
          width: '100%',
          maxWidth: '960px',
          margin: 'auto',
          gap: '24px',
          gridTemplateColumns: 'repeat(3, 1fr)',
        }}
      >
        {services.map((service) => (
          <Link
            key={service.to}
            to={service.to}
            className="service-card"
          >
            {service.icon}
            <h3 style={{ marginBottom: '9px', color: '#fff', fontSize: '23px' }}>
              {service.title}
            </h3>
            <p style={{ color: '#9ea5aa', fontSize: '14px', lineHeight: '1.8' }}>
              {service.description}
            </p>
          </Link>
        ))}
      </div>

      <style>{`
        .service-card {
          display: block;
          min-height: 215px;
          padding: 27px 25px;
          color: inherit;
          text-align: right;
          background: linear-gradient(145deg, rgba(38,44,50,.88), rgba(22,29,35,.95));
          border: 1px solid rgba(170,190,200,.35);
          border-radius: 13px;
          box-shadow: inset 0 0 20px rgba(255,255,255,.025), 0 5px 18px rgba(0,0,0,.25);
          transition: .35s;
          text-decoration: none;
        }
        .service-card:hover {
          transform: translateY(-5px);
          border-color: #72d5e4;
          box-shadow: 0 0 20px rgba(93,210,228,.14);
        }
        @media (max-width: 900px) {
          .services-grid {
            max-width: 500px !important;
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          section#services {
            padding-inline: 18px !important;
          }
        }
      `}</style>
    </section>
  );
}
