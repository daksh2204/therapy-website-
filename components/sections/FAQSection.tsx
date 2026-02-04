'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

interface FAQSectionProps {
  heading?: string;
  faqs?: FAQ[];
}

const defaultFAQs: FAQ[] = [
  {
    id: '1',
    question: 'Who do you work with?',
    answer: 'I work with adults who feel overwhelmed by anxiety, stress, trauma, or burnout. Many of my clients are high-achieving professionals, entrepreneurs, or creatives who appear functional on the outside but feel exhausted, stuck in overthinking, or emotionally on edge. I also support people navigating the impact of past experiences on their current relationships, confidence, or sense of safety.',
  },
  {
    id: '2',
    question: 'What can I expect from therapy with you?',
    answer: 'I take a warm, collaborative, and grounded approach. Sessions are structured enough to feel supportive while leaving space for reflection and depth. My goal isn\'t just symptom relief—it\'s helping you develop insight, resilience, and a stronger relationship with yourself over time. You\'ll be actively involved in the process, and we\'ll work together to create sustainable change.',
  },
  {
    id: '3',
    question: 'What therapy approaches do you use?',
    answer: 'I integrate evidence-based methods including cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques. This allows us to address both the emotional and physiological sides of what you\'re experiencing. My approach is tailored to your specific needs and paced carefully, especially when working with trauma.',
  },
  {
    id: '4',
    question: 'Do you offer in-person or online sessions?',
    answer: 'I offer both in-person therapy from my Santa Monica office and secure telehealth sessions for clients located in California. My office is a quiet, private space designed to feel calm and grounding, with natural light and a comfortable, uncluttered environment.',
  },
  {
    id: '5',
    question: 'Where is your office located?',
    answer: 'My office is located at 123th Street 45 W, Santa Monica, CA 90401. The space is designed to feel calm and private, helping clients feel more at ease when they arrive.',
  },
  {
    id: '6',
    question: 'How do I know if we\'re a good fit?',
    answer: 'If you\'re looking for a therapist who combines practical tools with depth-oriented work—and who understands the realities of living and working in a fast-paced environment—I may be a good fit. I believe therapy works best when you feel respected, understood, and actively involved in the process. I encourage you to schedule a consultation so we can discuss your needs and see if we\'re aligned.',
  },
];

export default function FAQSection({
  heading = 'Frequently Asked Questions',
  faqs = defaultFAQs,
}: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 md:py-24 lg:py-28 bg-white">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="order-2 md:order-1">
            <div className="relative aspect-[3/4] overflow-hidden bg-secondary-100 shadow-md rounded-2xl max-w-xs mx-auto">
              <img
                src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=1200&q=80"
                alt="Peaceful indoor plants creating a calming atmosphere"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-neutral-900 mb-10 leading-tight">
              {heading}
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="border-b border-neutral-200 pb-4"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full flex items-start justify-between gap-4 text-left group"
                    aria-expanded={openId === faq.id}
                  >
                    <span className="text-lg font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <span className="flex-shrink-0 text-primary-500 mt-1">
                      <svg
                        className={`w-5 h-5 transition-transform ${openId === faq.id ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  {openId === faq.id && (
                    <div className="mt-3 text-base text-neutral-700 leading-relaxed pr-8">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
