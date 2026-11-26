import { useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import ExperienceSection from '../components/home/ExperienceSection';
import ContactBar from '../components/home/ContactBar';
import Footer from '../components/common/Footer';

/**
 * الصفحة الرئيسية
 * المصدر: index.html
 */
export default function Home() {
  useEffect(() => {
    document.title = 'ALDANA SOFTWARE | الدانا للبرمجيات';
    document.body.className = 'body-home';
    return () => { document.body.className = ''; };
  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ExperienceSection />
      <ContactBar />
      <Footer />
    </>
  );
}
