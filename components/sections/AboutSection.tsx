import Container from '@/components/ui/Container';

interface AboutSectionProps {
  heading?: string;
  content?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageOnLeft?: boolean;
}

export default function AboutSection({
  heading = 'About Dr. Maya Reynolds',
  content = 'I\'m a licensed clinical psychologist based in Santa Monica, California, and I work with adults who feel overwhelmed by anxiety, stress, or the lingering effects of past experiences. Many of the people I work with are high-achieving, thoughtful, and self-aware—but internally feel exhausted, stuck in overthinking, or emotionally on edge.\n\nI take a warm, collaborative, and grounded approach to therapy. Sessions are structured enough to feel supportive, while still leaving space for reflection and depth. I integrate evidence-based methods such as cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques to help you understand both the emotional and physiological sides of what you\'re experiencing.\n\nTrauma work is an important part of my practice. Whether you\'ve experienced single-incident trauma or more complex, long-standing patterns, my approach is paced carefully, with an emphasis on safety, stabilization, and helping you feel more regulated in your daily life—not just during sessions.\n\nI also frequently support clients dealing with professional burnout, perfectionism, and high internal pressure. If you\'re an entrepreneur, creative, or professional who feels disconnected after years of pushing through stress, therapy can become a space to slow down, reconnect, and develop more sustainable ways of living and working.\n\nI believe therapy works best when you feel respected, understood, and actively involved in the process. My goal isn\'t just symptom relief, but helping you develop insight, resilience, and a stronger relationship with yourself over time.\n\nIf you\'re looking for a therapist who combines practical tools with depth-oriented work—and who understands the realities of living and working in a fast-paced environment—I may be a good fit.',
  imageSrc = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80',
  imageAlt = 'Dr. Maya Reynolds',
  imageOnLeft = false,
}: AboutSectionProps) {
  return (
    <section id="about" className="py-20 md:py-24 lg:py-28 bg-secondary-50">
      <Container>
        <div className={`grid md:grid-cols-2 gap-12 lg:gap-16 items-center ${imageOnLeft ? 'md:flex-row-reverse' : ''}`}>
          <div className={`space-y-6 ${imageOnLeft ? 'md:order-2' : ''}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-neutral-900 mb-6 leading-tight">
              {heading}
            </h2>
            
            <div className="space-y-5 text-base md:text-lg text-neutral-700 leading-relaxed">
              {content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-block px-10 py-4 bg-primary-500 text-white font-medium text-base hover:bg-primary-600 transition-colors duration-300 rounded-xl shadow-soft"
              >
                Schedule a Consultation
              </a>
            </div>
          </div>

          <div className={`relative ${imageOnLeft ? 'md:order-1' : ''}`}>
            <div className="relative max-w-xs mx-auto">
              <div 
                className="relative w-full aspect-square rounded-full overflow-hidden shadow-md bg-secondary-100"
              >
                <img
                  src={imageSrc}
                  alt={imageAlt}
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
