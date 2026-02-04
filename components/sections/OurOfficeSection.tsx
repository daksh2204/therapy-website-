import Container from '@/components/ui/Container';

interface OurOfficeSectionProps {
  heading?: string;
  content?: string;
  images?: string[];
}

export default function OurOfficeSection({
  heading = 'A Space Designed for Healing',
  content = 'My Santa Monica office is a quiet, private space designed to feel calm and grounding. With natural light and a comfortable, uncluttered environment, the space itself helps clients feel more at ease when they arrive.\n\nPrivacy and safety are essential to the therapeutic process. The office is thoughtfully arranged to create a sense of comfort and containment—a place where you can slow down, reflect, and do the deeper work that brings lasting change.\n\nI offer both in-person sessions from this location and secure telehealth options for clients throughout California. Whether you prefer the grounding presence of meeting in person or the convenience of online therapy, I\'m here to support you in the way that works best for your life.',
  images = [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80',
    'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=1200&q=80'
  ],
}: OurOfficeSectionProps) {
  return (
    <section className="py-20 md:py-24 lg:py-28 bg-secondary-50">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-neutral-900 mb-6 leading-tight">
              {heading}
            </h2>
            
            <div className="space-y-5 text-base md:text-lg text-neutral-700 leading-relaxed">
              {content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="space-y-6 max-w-md mx-auto">
              <div 
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-secondary-100"
              >
                <img
                  src={images[0]}
                  alt="Calm therapy office interior"
                  className="w-full h-full object-cover"
                />
              </div>

              <div 
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-secondary-100"
              >
                <img
                  src={images[1]}
                  alt="Therapy office seating area"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
