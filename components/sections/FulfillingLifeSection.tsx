import Container from '@/components/ui/Container';

interface FulfillingLifeSectionProps {
  heading?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function FulfillingLifeSection({
  heading = 'Live a fulfilling life',
  description = 'Together, we can work toward creating meaningful change and building the life you envision for yourself.',
  buttonText = 'Get Started',
  buttonHref = '#contact',
}: FulfillingLifeSectionProps) {
  return (
    <section className="py-20 md:py-24 lg:py-28 bg-secondary-50">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-neutral-900 mb-6 leading-tight">
              {heading}
            </h2>
            <p className="text-base md:text-lg text-neutral-700 mb-8 leading-relaxed">
              {description}
            </p>
            <a
              href={buttonHref}
              className="inline-block px-10 py-4 bg-primary-500 text-white font-medium text-base hover:bg-primary-600 transition-colors duration-300 rounded-xl shadow-soft"
            >
              {buttonText}
            </a>
          </div>

          <div>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-secondary-100 shadow-md max-w-xs mx-auto">
              <img
                src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200&q=80"
                alt="Person experiencing peace and personal growth"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
