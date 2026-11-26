/**
 * HeroSection - قسم البطل
 * المصدر: index.html - section.hero
 */
export default function HeroSection() {
  return (
    <section
      id="home"
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#07111c',
      }}
    >
      <img
        src="/assets/hero.jpg"
        alt="ALDANA SOFTWARE"
        style={{
          display: 'block',
          width: '100%',
          maxWidth: '1440px',
          height: 'auto',
          objectFit: 'cover',
        }}
      />
    </section>
  );
}
