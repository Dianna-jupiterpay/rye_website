import { useMemo, useState } from 'react';
import ButtonLink from '../components/Button/ButtonLink.tsx';
import Placeholder from '../components/Placeholder/Placeholder.tsx';
import FaqAccordion from '../faq/FaqAccordion';
import faqs, { getFaqsByScope, type FaqScope } from '../faq/faqData';
import { GUIDES } from '../data/content';
import { PHONE_DISPLAY, ROUTES } from '../data/site';
import './ResourcesPage.css';

const TOPICS: { scope: FaqScope; label: string }[] = [
  { scope: 'general', label: 'General' },
  { scope: 'switching', label: 'Switching' },
  { scope: 'features', label: 'Features' },
  { scope: 'pricing', label: 'Pricing' },
];

export default function ResourcesPage() {
  const [topic, setTopic] = useState<FaqScope>(TOPICS[0].scope);
  const [query, setQuery] = useState('');

  const searching = query.trim().length > 0;
  const topicLabel = TOPICS.find((t) => t.scope === topic)?.label ?? '';

  const visible = useMemo(() => {
    if (!searching) return getFaqsByScope(topic);
    const q = query.trim().toLowerCase();
    return faqs.filter((f) => `${f.question} ${f.answer}`.toLowerCase().includes(q));
  }, [searching, query, topic]);

  return (
    <>
      <section className="section--md section--bordered resources-hero">
        <div className="container container--narrow container--center">
          <h1 className="page-title">Liquor store POS questions and guides</h1>
          <p className="lead">Straight answers on cost, setup and switching.</p>
          <label htmlFor="faq-search" className="resources-hero__label">
            Search the questions
          </label>
          <input
            id="faq-search"
            type="search"
            className="resources-hero__search"
            placeholder="Try “processing fees”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </section>

      <section className="section section--md section--bordered">
        <div className="container resources-faq">
          <div className="resources-faq__topics">
            <p className="eyebrow">Topics</p>
            {TOPICS.map((t) => (
              <button
                key={t.scope}
                type="button"
                className={`resources-faq__topic${!searching && t.scope === topic ? ' is-active' : ''}`}
                aria-pressed={!searching && t.scope === topic}
                onClick={() => {
                  setQuery('');
                  setTopic(t.scope);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="resources-faq__list">
            <h2 className="resources-faq__title">{searching ? `Results for “${query.trim()}”` : topicLabel}</h2>
            {visible.length > 0 ? (
              <FaqAccordion key={searching ? 'search' : topic} items={visible} title={null} />
            ) : (
              <p className="resources-faq__empty">
                No questions match that yet. Call {PHONE_DISPLAY} and a real person will answer.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section section--md section--warm section--bordered">
        <div className="container">
          <h2 className="resources-guides__title">Guides for liquor store owners</h2>
          <div className="card-row">
            {GUIDES.map((g) => (
              <article className="card resources-guide" key={g.title}>
                <Placeholder ratio="16/9" tone="mid" rounded={false} label="" />
                <div className="resources-guide__body">
                  <p className="resources-guide__kind">{g.kind}</p>
                  <h3 className="resources-guide__title">{g.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--md">
        <div className="container card card--transparent resources-support">
          <div className="resources-support__text">
            <h2 className="resources-support__title">Already a Rye customer?</h2>
            <p className="resources-support__sub">Real people answer at {PHONE_DISPLAY}.</p>
          </div>
          <ButtonLink to={ROUTES.demo}>Book a demo</ButtonLink>
        </div>
      </section>
    </>
  );
}