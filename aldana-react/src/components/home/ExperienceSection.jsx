import { Headphones, Award, Users } from 'lucide-react';

/**
 * ExperienceSection - قسم الخبرات
 * المصدر: index.html - section.experience
 * 3 بطاقات: دعم فني 24/7، 5 سنوات خبرة، 50 عميل سعيد
 */
export default function ExperienceSection() {
  const experiences = [
    {
      icon: <Headphones size={64} strokeWidth={1.8} style={{ marginBottom: '16px', color: '#63d2e1' }} />,
      title: 'الدعم الفني 24/7',
      description: 'دعم فني متواصل',
    },
    {
      icon: <Award size={64} strokeWidth={1.8} style={{ marginBottom: '16px', color: '#63d2e1' }} />,
      title: '5 سنوات خبرة',
      description: 'خبرة في مجال البرمجيات',
    },
    {
      icon: <Users size={64} strokeWidth={1.8} style={{ marginBottom: '16px', color: '#63d2e1' }} />,
      title: '50 عميل سعيد',
      description: 'نفخر بثقة عملائنا',
    },
  ];

  return (
    <section
      style={{ padding: '5px 30px 70px', background: '#07111c' }}
    >
      <h2
        style={{
          marginBottom: '37px',
          color: '#fff',
          textAlign: 'center',
          fontSize: '31px',
        }}
      >
        خبراتنا
      </h2>

      <div
        className="experience-grid"
        style={{
          display: 'grid',
          width: '100%',
          maxWidth: '1000px',
          margin: 'auto',
          gap: '25px',
          gridTemplateColumns: 'repeat(3, 1fr)',
        }}
      >
        {experiences.map((exp) => (
          <div key={exp.title} className="experience-card">
            {exp.icon}
            <h3 style={{ marginBottom: '10px', color: '#fff', fontSize: '20px' }}>
              {exp.title}
            </h3>
            <p style={{ color: '#bfc6ca', fontSize: '14px' }}>{exp.description}</p>
          </div>
        ))}
      </div>

      <style>{`
        .experience-card {
          height: 245px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: linear-gradient(145deg, #111c26, #0d1822);
          border: 2px solid #63d2e1;
          border-radius: 18px;
          box-shadow: 0 0 10px rgba(82,212,230,.4), 0 0 25px rgba(82,212,230,.12);
          transition: .35s;
        }
        .experience-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 0 18px rgba(82,212,230,.55), 0 0 35px rgba(82,212,230,.18);
        }
        @media (max-width: 900px) {
          .experience-grid {
            max-width: 500px !important;
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          section .experience-grid {
            padding-inline: 0;
          }
          h2 {
            font-size: 27px;
          }
        }
      `}</style>
    </section>
  );
}
