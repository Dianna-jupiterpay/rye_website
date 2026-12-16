// import { useState } from 'react';
import CtaBanner from '../components/CtaBanner/CtaBanner';
import Placeholder from '../components/Placeholder/Placeholder';
import { WHY_RYE_PILLARS } from '../data/content';
import './WhyRyePage.css';

export default function WhyRyePage() {
  // const [showTranscript, setShowTranscript] = useState(false);

  return (
    <>
      <section className="section section--hero section--bordered">
        <div className="container container--medium container--center">
          <p className="eyebrow">Why Rye</p>
          <h1 className="page-title">Built by people who know liquor retail</h1>
          <p className="lead why-hero__lead">
            A POS should do more than ring up the sale. Rye gives you command of the store you run today, and the
            capability to build the one you want tomorrow.
          </p>
          <iframe
            className="why-hero__video"
            src="https://www.youtube-nocookie.com/embed/Bzz2wYL0oZA?rel=0"
            title="Meet Rye: founder film"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          />
          {/* <button
            type="button"
            className="why-hero__transcript-toggle"
            aria-expanded={showTranscript}
            aria-controls="founder-transcript"
            onClick={() => setShowTranscript((s) => !s)}
          >
            {showTranscript ? 'Hide the transcript ▴' : 'Read the transcript ▾'}
          </button>
          <div id="founder-transcript" className="why-hero__transcript" hidden={!showTranscript}>
            <p>[Founder film transcript]</p>
          </div> */}
        </div>
      </section>

      <section className="section section--bordered">
        <div className="container split">
          <div className="why-founder__media">
            <Placeholder label="Founder portrait in a customer’s store" ratio="4/5" tone="mid" />
          </div>
          <div className="why-founder__copy">
            <h2 className="section-title why-founder__name">[Founder name], founder</h2>
            <p className="why-founder__text">
              [Two or three sentences in the founder’s voice: years in liquor retail, what kept going wrong with
              generic POS systems, and why Rye was built around owners instead.]
            </p>
            <p className="why-founder__text">[One sentence on what owners can expect from the Rye team.]</p>
          </div>
        </div>
      </section>

      <section className="section section--warm section--bordered">
        <div className="container">
          <h2 className="section-title">The best systems are the ones you barely notice</h2>
          <div className="card-row">
            {WHY_RYE_PILLARS.map((p) => (
              <div className="card card--padded why-pillar" key={p.title}>
                <h3 className="why-pillar__title">{p.title}</h3>
                <p className="why-pillar__body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="See Rye running in your store." />
    </>
  );
}