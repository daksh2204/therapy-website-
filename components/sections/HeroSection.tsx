import Container from '@/components/ui/Container';

interface HeroSectionProps {
  heading?: string;
  subheading?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
}

export default function HeroSection({
  heading = 'Anxiety & Trauma Therapy in Santa Monica, California',
  subheading = 'If you\'re feeling overwhelmed by anxiety, stress, or the weight of past experiences, you\'re not alone. I\'m Dr. Maya Reynolds, a licensed clinical psychologist offering compassionate, evidence-based therapy for adults who feel exhausted, stuck in overthinking, or emotionally on edge. Together, we\'ll create space for healing and help you reconnect with yourself.',
  ctaText = 'Schedule a Consultation',
  ctaLink = '#contact',
  backgroundImage = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[600px] md:min-h-[700px] flex items-center bg-white py-20 md:py-24 lg:py-28"
    >
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-1 lg:order-2 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
            <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-serif font-semibold text-neutral-900 mb-6 leading-tight">
              {heading}
            </h1>
            
            <p className="text-lg md:text-xl text-neutral-700 mb-8 leading-relaxed">
              {subheading}
            </p>

            <div>
              <a
                href={ctaLink}
                className="inline-block px-10 py-4 bg-primary-500 text-white font-medium text-base hover:bg-primary-600 transition-colors duration-300 rounded-xl shadow-soft"
              >
                {ctaText}
              </a>
            </div>
          </div>

          <div className="relative order-2 lg:order-1">
            <div 
              className="relative w-full max-w-sm mx-auto aspect-[3/4] bg-secondary-100 shadow-md overflow-hidden rounded-2xl"
            >
              <img
                src={backgroundImage}
                alt="Calm therapy office interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
