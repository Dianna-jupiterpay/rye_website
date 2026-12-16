import { useState } from 'react';
import { getFaqsByScope } from './faqData';
import type { FaqItem } from '../types/site';
import './FaqAccordion.css';

type FaqAccordionProps = {
  items?: FaqItem[];
  title?: string | null;
  size?: 'md' | 'lg';
};

export default function FaqAccordion({
  items,
  title = 'Frequently Asked Questions',
  size = 'md',
}: FaqAccordionProps) {
  const faqItems = items ?? getFaqsByScope('general');
  const [openIndex, setOpenIndex] = useState(0);
  const hasTitle = Boolean(title);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  const sectionClass = [
    'faq-section',
    !hasTitle && 'faq-section--full',
    size === 'lg' && 'faq-section--lg',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={sectionClass}>
      <div className="faq-accordion">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div className="faq-item" key={item.id}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() => toggle(index)}
              >
                <span>{item.question}</span>
                <svg
                  className={`faq-chevron${isOpen ? ' open' : ''}`}
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  aria-hidden="true"
                >
                  <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className={`faq-answer-wrapper${isOpen ? ' open' : ''}`} id={`faq-answer-${index}`}>
                <div className="faq-answer-inner">
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}