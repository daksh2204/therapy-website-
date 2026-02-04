import Container from '@/components/ui/Container';

interface SupportSectionProps {
  heading?: string;
  items?: string[];
  imageSide?: 'left' | 'right';
}

export default function SupportSection({
  heading = "You don't have to do this all alone.",
  items = [
    'Individual therapy for adults',
    'Anxiety and depression support',
    'Life transitions and stress management',
    'Relationship challenges',
    'Self-esteem and personal growth',
  ],
  imageSide = 'left',
}: SupportSectionProps) {
  return (
    <section className="py-20 md:py-24 lg:py-28 bg-white">
      <Container>
        <div className={`grid md:grid-cols-2 gap-12 lg:gap-16 items-center ${imageSide === 'right' ? 'md:flex-row-reverse' : ''}`}>
          <div className={`${imageSide === 'right' ? 'md:order-2' : ''}`}>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-secondary-100 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80"
                alt="Supportive and caring therapeutic environment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className={`${imageSide === 'right' ? 'md:order-1' : ''}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-neutral-900 mb-8 leading-tight">
              {heading}
            </h2>
            <ul className="space-y-4">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-primary-500 mt-1 flex-shrink-0">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-base md:text-lg text-neutral-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
