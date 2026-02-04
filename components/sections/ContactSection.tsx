import Container from '@/components/ui/Container';

interface ContactSectionProps {
  heading?: string;
  subheading?: string;
}

export default function ContactSection({
  heading = 'Ready to Begin?',
  subheading = 'If you\'re looking for a therapist who combines practical tools with depth-oriented work—and who understands the realities of living and working in a fast-paced environment—I may be a good fit. Schedule a consultation to discuss your needs and see if we\'re aligned.',
}: ContactSectionProps) {
  return (
    <section id="contact" className="py-24 md:py-28 lg:py-32 bg-primary-500 text-white">
      <Container maxWidth="narrow" className="relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold mb-6 leading-tight">
            {heading}
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-white/95">
            {subheading}
          </p>
        </div>

        <div className="text-center">
          <a
            href="#"
            className="inline-block px-10 py-4 border-2 border-white text-white font-medium text-base hover:bg-white hover:text-primary-500 transition-all duration-300 rounded-xl"
          >
            Schedule a Consultation
          </a>
        </div>
      </Container>
    </section>
  );
}
