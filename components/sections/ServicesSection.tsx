import Container from '@/components/ui/Container';

interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

interface ServicesSectionProps {
  heading?: string;
  subheading?: string;
  services?: Service[];
}

const defaultServices: Service[] = [
  {
    id: '1',
    title: 'Anxiety & Panic Therapy',
    description: 'Many people I work with appear functional on the outside while quietly struggling with constant worry, tension, difficulty sleeping, or a sense that something is always about to go wrong. Through evidence-based approaches like CBT and mindfulness-based practices, we\'ll help you understand both the emotional and physical sides of anxiety so you can feel more grounded in your daily life.',
  },
  {
    id: '2',
    title: 'Trauma Recovery',
    description: 'Whether you\'ve experienced a single incident or long-standing patterns from childhood, relationships, or chronic stress, trauma can continue to affect your sense of safety and confidence. I use a paced, careful approach that emphasizes safety, stabilization, and helping you feel more regulated—not just during sessions, but in your everyday life.',
  },
  {
    id: '3',
    title: 'Burnout & Professional Stress',
    description: 'If you\'re an entrepreneur, creative, or professional feeling disconnected after years of pushing through stress, therapy can become a space to slow down and reconnect. We\'ll work together to develop more sustainable ways of living and working, addressing perfectionism and the high internal pressure that often comes with achievement.',
  },
];

export default function ServicesSection({
  heading = 'How I Can Support You',
  subheading = '',
  services = defaultServices,
}: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 md:py-24 lg:py-28 bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-neutral-900 mb-4 leading-tight">
            {heading}
          </h2>
          {subheading && (
            <p className="text-lg md:text-xl text-neutral-700 leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-secondary-50 p-8 rounded-2xl border border-secondary-200 hover:shadow-md hover:border-primary-300 transition-all duration-300 flex flex-col"
            >
              <h3 className="text-2xl font-serif font-semibold text-neutral-900 mb-4">
                {service.title}
              </h3>
              
              <p className="text-base text-neutral-700 leading-relaxed flex-grow">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
