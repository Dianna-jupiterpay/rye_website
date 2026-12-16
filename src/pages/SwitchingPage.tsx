import ButtonLink from '../components/Button/ButtonLink';
import CtaBanner from '../components/CtaBanner/CtaBanner';
import Placeholder from '../components/Placeholder/Placeholder';
import StepCard from '../components/StepCard/StepCard';
import FaqAccordion from '../faq/FaqAccordion';
import { SWITCHING_FAQS } from '../faq/faqData';
import { BRING_OVER_ITEMS, ONBOARDING_STEPS_FULL } from '../data/content';
import { ROUTES } from '../data/site';
import './SwitchingPage.css';

export default function SwitchingPage() {
  return (
    <>
      <section className="section section--hero section--bordered">
        <div className="container split">
          <div className="switch-hero__copy">
            <p className="eyebrow">Switching to Rye</p>
            <h1 className="page-title">Switch your POS. Keep everything you’ve built.</h1>
            <p className="lead">
              Progress shouldn’t mean abandoning what made your store work. You don’t start over. You move forward.
            </p>
            <ButtonLink to={ROUTES.demo}>Book a demo</ButtonLink>
          </div>
          <div className="switch-hero__media">
            <Placeholder label="Photo: Rye team setting up in a store" ratio="4/3" />
          </div>
        </div>
      </section>

      <section className="section section--bordered">
        <div className="container">
          <h2 className="section-title">What we bring over</h2>
          <ul className="card-row card-row--tight switch-bring">
            {BRING_OVER_ITEMS.map((item) => (
              <li className="switch-bring__item" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--warm section--bordered">
        <div className="container">
          <h2 className="section-title switch-steps__title">Four steps, with a person beside you</h2>
          <p className="switch-steps__sub">From preparation to installation to training, the Rye team works beside you.</p>
          <div className="card-row card-row--md">
            {ONBOARDING_STEPS_FULL.map((s) => (
              <StepCard key={s.number} step={s} variant="filled" />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--bordered">
        <div className="container">
          <FaqAccordion title="Switching questions" items={SWITCHING_FAQS} />
        </div>
      </section>

      <CtaBanner title="Ready to move forward?" />
    </>
  );
}
