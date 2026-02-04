'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';

interface BackgroundItem {
  id: string;
  title: string;
  items: string[];
}

interface ProfessionalBackgroundSectionProps {
  heading?: string;
  sections?: BackgroundItem[];
}

const defaultSections: BackgroundItem[] = [
  {
    id: 'education',
    title: 'Education',
    items: [
      'Master of Arts in Clinical Psychology',
      'Bachelor of Science in Psychology',
      'Specialized training in cognitive-behavioral therapy',
    ],
  },
  {
    id: 'licensure',
    title: 'Licensure & Certifications',
    items: [
      'Licensed Professional Counselor (LPC)',
      'Certified in trauma-informed care',
      'Member of American Counseling Association',
    ],
  },
  {
    id: 'experience',
    title: 'Professional Experience',
    items: [
      '10+ years in clinical practice',
      'Specialized work with anxiety and depression',
      'Experience in individual and group therapy settings',
    ],
  },
];

export default function ProfessionalBackgroundSection({
  heading = 'My Professional Background',
  sections = defaultSections,
}: ProfessionalBackgroundSectionProps) {
  const [openId, setOpenId] = useState<string | null>('education');

  const toggleSection = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 md:py-24 lg:py-28 bg-secondary-50">
      <Container className="max-w-4xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-neutral-900 mb-12 text-center leading-tight">
          {heading}
        </h2>
        
        <div className="space-y-3">
          {sections.map((section) => (
            <div
              key={section.id}
              className="border border-secondary-200 rounded-xl overflow-hidden bg-white hover:border-primary-300 hover:shadow-md transition-all"
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between gap-6 p-6 text-left hover:bg-secondary-50 transition-colors"
                aria-expanded={openId === section.id}
              >
                <span className="text-xl font-semibold text-neutral-900">
                  {section.title}
                </span>
                <span className="flex-shrink-0 text-primary-500">
                  <svg
                    className={`w-5 h-5 transition-transform ${openId === section.id ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              {openId === section.id && (
                <div className="px-6 pb-6 bg-secondary-50">
                  <ul className="space-y-3">
                    {section.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-primary-500 mt-1 flex-shrink-0">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span className="text-base text-neutral-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
