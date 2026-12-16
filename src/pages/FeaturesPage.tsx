import { Link } from 'react-router-dom';
import ButtonLink from '../components/Button/ButtonLink';
import CtaBanner from '../components/CtaBanner/CtaBanner';
import { FEATURE_GROUPS } from '../data/features';
import { ROUTES } from '../data/site';
import './FeaturesPage.css';

/* Icon per feature slug (Material Symbols). Unknown slugs fall back to check_circle. */
const FEATURE_ICONS: Record<string, string> = {
  'inventory-performance': 'sell',
  'ai-receiving': 'auto_awesome',
  'case-breaking': 'deployed_code',
  'mobile-inventory': 'qr_code_scanner',
  'multi-store-inventory-lookup': 'travel_explore',
  'dual-pricing': 'price_change',
  'crm-loyalty': 'group',
  'exception-reporting': 'flag',
  'tax-reporting': 'receipt',
  'real-time-reporting': 'monitoring',
  'multi-store': 'storefront',
  payments: 'credit_card',
  'gift-cards': 'card_giftcard',
  'online-ordering': 'shopping_cart_checkout',
};

/* Optional right-hand description per group, keyed by group.title. */
const GROUP_DESCRIPTIONS: Record<string, string> = {
  // 'Sell at the counter': 'Pricing, customers, taxes and register activity handled in the background.',
};

const getIcon = (slug: string) => FEATURE_ICONS[slug] ?? 'check_circle';

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="features-hero">
        <div className="container features-hero__inner">
          <nav className="features-hero__crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to={ROUTES.home}>Home</Link>
              </li>
              <li aria-current="page">Features</li>
            </ol>
          </nav>

          <p className="eyebrow">Features</p>
          <h1 className="features-hero__title">Liquor store POS features, organized by the job</h1>
          <p className="features-hero__lead">
            Sell at the counter, keep the shelves right, and run every location. Pick a feature to see how it works
            in a store like yours.
          </p>

          <div className="features-hero__actions">
            <ButtonLink to={ROUTES.demo}>Book a demo</ButtonLink>
          </div>
        </div>
      </section>

      {/* Groups */}
      <div className="container">
        {FEATURE_GROUPS.map((group) => {
          const description = GROUP_DESCRIPTIONS[group.title];
          const headingId = `features-group-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

          return (
            <section className="features-group" key={group.title} aria-labelledby={headingId}>
              <div className={`features-group__heading${description ? '' : ' features-group__heading--single'}`}>
                <div>
                  <span className="features-group__count">
                    {group.features.length} {group.features.length === 1 ? 'feature' : 'features'}
                  </span>
                  <h2 id={headingId} className="features-group__title">
                    {group.title}
                  </h2>
                </div>
                {description && <p className="features-group__desc">{description}</p>}
              </div>

              <div className="features-group__grid" data-count={Math.min(group.features.length, 3)}>
                {group.features.map((f) => (
                  <Link key={f.slug} to={ROUTES.feature(f.slug)} className="features-card">
                    <div className="features-card__top">
                      <span className="features-card__icon">
                        <span className="material-symbols-outlined" aria-hidden="true">
                          {getIcon(f.slug)}
                        </span>
                      </span>
                      <span className="material-symbols-outlined features-card__arrow" aria-hidden="true">
                        arrow_forward
                      </span>
                    </div>

                    <div className="features-card__content">
                      <h3>{f.name}</h3>
                      <p>{f.line}</p>
                    </div>

                    <span className="features-card__link">Explore feature</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <CtaBanner
        variant="warm"
        title="See how these features fit your store"
        subtitle="Bring your questions. We’ll walk you through it."
      />
    </>
  );
}