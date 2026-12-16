import DemoForm from '../features/demo-request/DemoForm';
import { DEMO_NEXT_STEPS } from '../data/content';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/site';
import './DemoPage.css';

export default function DemoPage() {
  return (
    <section className="demo-page">
      <div className="container split split--top demo-page__row">
        <div className="demo-page__intro">
          <h1 className="page-title">See Rye running in your store</h1>
          <p className="lead demo-page__lead">
            Tell us a little about your store and we’ll set up a time that works for you.
          </p>

          <h2 className="demo-page__next-title">What happens next</h2>
          <ol className="demo-page__steps">
            {DEMO_NEXT_STEPS.map((text, i) => (
              <li className="demo-page__step" key={i}>
                <span className="demo-page__step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="demo-page__step-text">{text}</span>
              </li>
            ))}
          </ol>

          <p className="demo-page__call">
            Rather talk now? Call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </div>

        <DemoForm />
      </div>
    </section>
  );
}
