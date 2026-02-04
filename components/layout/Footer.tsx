interface SocialLink {
  platform: string;
  url: string;
}

interface FooterProps {
  copyrightText?: string;
  socialLinks?: SocialLink[];
}

const defaultSocialLinks: SocialLink[] = [
  { platform: 'Instagram', url: '#' },
  { platform: 'Facebook', url: '#' },
  { platform: 'LinkedIn', url: '#' },
];

export default function Footer({
  copyrightText = `All Rights Reserved © ${new Date().getFullYear()} Dr. Maya Reynolds, PsyD`,
  socialLinks = defaultSocialLinks,
}: FooterProps) {
  return (
    <footer className="bg-secondary-100 py-16 md:py-20">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="text-xl font-serif font-semibold text-neutral-900 mb-4">
              Dr. Maya Reynolds, PsyD
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed mb-3">
              123th Street 45 W<br />
              Santa Monica, CA 90401
            </p>
            <p className="text-sm text-neutral-700 leading-relaxed">
              <a href="mailto:contact@drmayareynolds.com" className="hover:text-primary-600 transition-colors">contact@drmayareynolds.com</a><br />
              <a href="tel:3105551234" className="hover:text-primary-600 transition-colors">(310) 555-1234</a>
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-neutral-900 mb-4">Hours</h3>
            <p className="text-sm text-neutral-700 leading-relaxed">
              By Appointment<br />
              In-Person & Telehealth Available
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-neutral-900 mb-4">Find</h3>
            <nav className="flex flex-col gap-2 text-sm">
              <a href="#" className="text-neutral-700 hover:text-primary-600 transition-colors">Home</a>
              <a href="#contact" className="text-neutral-700 hover:text-primary-600 transition-colors">Contact</a>
              <a href="#blog" className="text-neutral-700 hover:text-primary-600 transition-colors">Blog</a>
            </nav>
          </div>
        </div>

        <div className="border-t border-secondary-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-5">
            <nav className="flex flex-wrap justify-center gap-4 text-xs">
              <a href="#" className="text-neutral-600 hover:text-primary-600 underline transition-colors">
                Privacy & Cookies Policy
              </a>
              <a href="#" className="text-neutral-600 hover:text-primary-600 underline transition-colors">
                Good Faith Estimate
              </a>
              <a href="#" className="text-neutral-600 hover:text-primary-600 underline transition-colors">
                Website Terms & Conditions
              </a>
              <a href="#" className="text-neutral-600 hover:text-primary-600 underline transition-colors">
                Disclaimer
              </a>
            </nav>
          </div>
          
          <p className="text-xs text-neutral-600 text-center mt-6">
            {copyrightText}
          </p>
          <p className="text-xs text-neutral-600 text-center mt-2">
            Website Template Credits: <a href="#" className="underline hover:text-primary-600 transition-colors">Go Bloom Creative</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
