import { Link, useParams } from 'react-router-dom';
import ButtonLink from '../components/Button/ButtonLink';
import FeatureCard from '../components/FeatureCard/FeatureCard';
import Placeholder from '../components/Placeholder/Placeholder';
import StepCard from '../components/StepCard/StepCard';
import FaqAccordion from '../faq/FaqAccordion';
import { buildFeatureDetail, getFeature } from '../data/features';
import { ROUTES } from '../data/site';
import type { Feature } from '../types/site.ts';
import NotFoundPage from './NotFoundPage';
import './FeatureDetailPage.css';
import { FEATURE_HERO_MEDIA, FEATURE_STEP_MEDIA } from '../data/featureMedia';

/** One template for every feature page (/features/:slug). */
export default function FeatureDetailPage() {
  const { slug = '' } = useParams();
  const feature = getFeature(slug);

  if (!feature) return <NotFoundPage />;

  const detail = buildFeatureDetail(feature);
  const related = detail.related.map(getFeature).filter((f): f is Feature => f !== undefined);
  const { quote } = detail;
  const HeroMedia = FEATURE_HERO_MEDIA[feature.slug];

  return (
    <>
      <section className="section section--bordered feature-hero">
        <div className="container">
          <nav className="feature-hero__crumbs" aria-label="Breadcrumb">
            <Link to={ROUTES.features}>Features</Link> / <span aria-current="page">{feature.name}</span>
          </nav>
          <div className="split">
            <div className="feature-hero__copy">
              <h1 className="page-title">{detail.heading}</h1>
              <p className="lead">{feature.line}</p>
              <ButtonLink to={ROUTES.demo}>Book a demo</ButtonLink>
            </div>
            <div className="feature-hero__media">
              {HeroMedia ? (
                <HeroMedia />
              ) : feature.photo ? (
                <img src={feature.photo} alt="" className="feature-hero__photo" />
              ) : (
                <Placeholder label={detail.heroImage} ratio="16/10" outlined />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bordered feature-steps">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h2 className="feature-steps__title">{detail.stepsTitle}</h2>
          <p className="lead feature-steps__lead">{detail.stepsLead}</p>
          <div className="card-row">
              {detail.steps.map((s) => (
              <StepCard
                key={s.number}
                step={s}
                variant="image"
                media={FEATURE_STEP_MEDIA[feature.slug]?.[s.number]}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--warm section--bordered">
        <div className="container split feature-quote">
          <div className="feature-quote__media">
            <Placeholder label={detail.quotePhoto} ratio="3/2" tone="mid" />
          </div>
          <div className="feature-quote__text">
            <p className="feature-quote__quote">“{quote.quote}”</p>
            <p className="feature-quote__name">
              {quote.name}
              {quote.store ? `, ${quote.store}` : ''}
            </p>
          </div>
        </div>
      </section>

      <section className="section section--bordered">
        <div className="container container--narrow">
          <h2 className="feature-subtitle">{feature.name} questions</h2>
          <FaqAccordion items={detail.faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="feature-related__title">Related features</h2>
            <div className="card-row card-row--md">
              {related.map((f) => (
                <FeatureCard key={f.slug} feature={f} variant="simple" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}