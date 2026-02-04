import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import OurOfficeSection from '@/components/sections/OurOfficeSection';
import SupportSection from '@/components/sections/SupportSection';
import ServicesSection from '@/components/sections/ServicesSection';
import FulfillingLifeSection from '@/components/sections/FulfillingLifeSection';
import FAQSection from '@/components/sections/FAQSection';
import ProfessionalBackgroundSection from '@/components/sections/ProfessionalBackgroundSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <OurOfficeSection />
        <SupportSection />
        <ServicesSection />
        <FulfillingLifeSection />
        <FAQSection />
        <ProfessionalBackgroundSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
