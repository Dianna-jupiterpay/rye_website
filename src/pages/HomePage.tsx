import { useState } from 'react';
import { Link } from 'react-router-dom';
import ButtonLink from '../components/Button/ButtonLink.tsx';
import CtaBanner from '../components/CtaBanner/CtaBanner';
import FeatureCard from '../components/FeatureCard/FeatureCard.tsx';
import LogoStrip from '../components/LogoStrip/LogoStrip';
import Placeholder from '../components/Placeholder/Placeholder.tsx';
import StepCard from '../components/StepCard/StepCard';
import StoryCard from '../components/StoryCard/StoryCard';
import FaqAccordion from '../faq/FaqAccordion';
import { getFaqsByScope } from '../faq/faqData';
import { HOME_FEATURE_SLUGS, PLATFORM_TABS, getFeature } from '../data/features';
import { HOME_TESTIMONIALS, ONBOARDING_STEPS_SHORT, STORE_COUNT_PLACEHOLDER } from '../data/content';
import { PHONE_DISPLAY, ROUTES, TAGLINE } from '../data/site';
import type { Feature } from './../types/site.ts';
import './HomePage.css';

const homeFeatures = HOME_FEATURE_SLUGS.map(getFeature).filter((f): f is Feature => f !== undefined);
const HOME_FAQS = getFaqsByScope('home');

export default function HomePage() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = PLATFORM_TABS[activeTab];
  const tabFeature = getFeature(tab.slug);

  return (
    <>
      {/* Hero */}
      <section className="section section--hero section--bordered home-hero">
        <div className="container split">
          <div className="home-hero__copy">
            <p className="eyebrow">Liquor store POS</p>
            <h1 className="home-hero__title">{TAGLINE}</h1>
            <p className="lead">
              Everything you need to run what you’ve built. Inventory, customers, reporting and payments in one
              system that works quietly behind the counter.
            </p>
            <div className="home-hero__actions">
              <ButtonLink to={ROUTES.demo}>Book a demo</ButtonLink>
              <p className="home-hero__phone">Or call {PHONE_DISPLAY}</p>
            </div>
          </div>
          <div className="home-hero__media">
            <iframe
              className="home-hero__video"
              src="https://www.youtube.com/embed/Bzz2wYL0oZA?autoplay=1&mute=1&loop=1&playlist=Bzz2wYL0oZA&playsinline=1&rel=0"
              title="Meet RYE"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Proof bar */}
      <section className="section--warm section--bordered home-proof">
        <div className="container home-proof__row">
          <p className="home-proof__count">Trusted by {STORE_COUNT_PLACEHOLDER} independent liquor stores</p>
          <LogoStrip count={5} />
          <p className="home-proof__phone">Real people answer · {PHONE_DISPLAY}</p>
        </div>
      </section>

      {/* Liquor-native features */}
      <section className="section section--lg section--bordered">
        <div className="container">
          <h2 className="section-title home-section-title">Built for liquor retail. Not adapted to it.</h2>
          <p className="home-section-sub">Cases and singles, cash and card prices, your regulars and your next location.</p>
          <div className="card-row">
            {homeFeatures.map((f) => (
              <FeatureCard key={f.slug} feature={f} variant="photo" />
            ))}
          </div>
        </div>
      </section>

      {/* Platform tabs */}
      <section className="section section--lg section--warm section--bordered">
        <div className="container">
          <h2 className="section-title home-section-title">Liquor inventory, receiving and reporting in one system</h2>
          <div className="split split--top home-platform">
            <div className="home-platform__tabs" role="tablist" aria-label="Platform features">
              {PLATFORM_TABS.map((t, i) => {
                const f = getFeature(t.slug);
                const selected = i === activeTab;
                return (
                  <div key={t.slug} className={`home-platform__tab${selected ? ' is-active' : ''}`}>
                    <button
                      type="button"
                      role="tab"
                      id={`platform-tab-${t.slug}`}
                      aria-selected={selected}
                      aria-controls="platform-panel"
                      className="home-platform__tab-btn"
                      onClick={() => setActiveTab(i)}
                    >
                      {f?.name}
                    </button>
                    {selected && f && <p className="home-platform__tab-line">{f.line}</p>}
                  </div>
                );
              })}
              <Link to={ROUTES.features} className="text-link text-link--spaced">
                See all features →
              </Link>
            </div>
            <div
              id="platform-panel"
              role="tabpanel"
              aria-labelledby={`platform-tab-${tab.slug}`}
              className="home-platform__panel"
            >
              <Placeholder label={tab.image} ratio="16/10" outlined />
              {tabFeature && (
                <Link to={ROUTES.feature(tabFeature.slug)} className="text-link home-platform__panel-link">
                  More on {tabFeature.name.toLowerCase()} →
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Switching story */}
      <section className="section section--lg section--bordered">
        <div className="container split split--top">
          <div className="home-switch__copy">
            <h2 className="section-title home-switch__title">Switch your POS. Keep everything you’ve built.</h2>
            <p className="home-switch__text">
              We bring over your inventory, customer data, product information, pricing, sales history where
              supported, and the way you already work.
            </p>
            <Link to={ROUTES.switching} className="text-link">
              How switching works →
            </Link>
          </div>
          <div className="card-row card-row--tight home-switch__steps">
            {ONBOARDING_STEPS_SHORT.map((s) => (
              <StepCard key={s.number} step={s} variant="outline" />
            ))}
          </div>
        </div>
      </section>

      {/* Owner stories */}
      <section className="section section--lg section--warm section--bordered">
        <div className="container">
          <h2 className="section-title home-section-title">Independent owners run on Rye</h2>
          <div className="card-row">
            {HOME_TESTIMONIALS.map((t, i) => (
              <StoryCard key={i} kind="testimonial" testimonial={t} />
            ))}
          </div>
          <Link to={ROUTES.customers} className="text-link text-link--spaced">
            Read more owner stories →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--lg section--bordered">
        <div className="container container--narrow">
          <h2 className="section-title home-section-title home-faq__title">Liquor store POS questions, answered</h2>
          <FaqAccordion items={HOME_FAQS} title={null} size="lg" />
          <Link to={ROUTES.resources} className="text-link text-link--spaced">
            All questions →
          </Link>
        </div>
      </section>

      <CtaBanner
        title="See Rye running in your store."
        subtitle="A smoother day. A smarter decision. A stronger month. Another location."
        showPhone
      />
    </>
  );
}
