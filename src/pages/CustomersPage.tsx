import { useState } from 'react';
import CtaBanner from '../components/CtaBanner/CtaBanner';
import LogoStrip from '../components/LogoStrip/LogoStrip';
import Placeholder from '../components/Placeholder/Placeholder';
import StoryCard from '../components/StoryCard/StoryCard';
import { CUSTOMER_STORIES, FEATURED_STATS, FEATURED_STORY, STORY_FILTERS } from '../data/content';
import './CustomersPage.css';

type Filter = (typeof STORY_FILTERS)[number];

export default function CustomersPage() {
  const [filter, setFilter] = useState<Filter>('All stories');
  const stories =
    filter === 'All stories' ? CUSTOMER_STORIES : CUSTOMER_STORIES.filter((s) => s.tag === filter);
  const f = FEATURED_STORY;

  return (
    <>
      <section className="customers-hero">
        <div className="container">
          <p className="eyebrow">Customers</p>
          <h1 className="page-title">Independent liquor stores run on Rye</h1>
          <p className="lead customers-hero__lead">Real owners, real stores, in their own words.</p>
          <LogoStrip count={8} size="md" />
        </div>
      </section>

      <section className="section--warm customers-featured">
        <div className="container split customers-featured__row">
          <div className="customers-featured__media">
            <Placeholder label="Featured owner at their counter" ratio="3/2" tone="mid" />
          </div>
          <div className="customers-featured__copy">
            <p className="eyebrow customers-featured__eyebrow">Featured story</p>
            <p className="customers-featured__quote">“{f.quote}”</p>
            <p className="customers-featured__name">
              {[f.name, f.store, f.location].filter(Boolean).join(', ')}
            </p>
            <dl className="customers-featured__stats">
              {FEATURED_STATS.map((s, i) => (
                <div key={i}>
                  <dt className="customers-featured__stat-value">{s.value}</dt>
                  <dd className="customers-featured__stat-label">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section section--md">
        <div className="container">
          <div className="customers-filters" role="group" aria-label="Filter stories">
            {STORY_FILTERS.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`customers-filters__chip${opt === filter ? ' is-active' : ''}`}
                aria-pressed={opt === filter}
                onClick={() => setFilter(opt)}
              >
                {opt === 'Wine shop' ? 'Wine shops' : opt}
              </button>
            ))}
          </div>
          <div className="card-row">
            {stories.map((s) => (
              <StoryCard key={s.id} kind="story" story={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Your store could be the next story." />
    </>
  );
}
