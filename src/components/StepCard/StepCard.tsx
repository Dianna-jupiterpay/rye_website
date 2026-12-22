import type { ComponentType } from 'react';
import Placeholder from '../Placeholder/Placeholder';
import type { Step } from '../../types/site';
import './StepCard.css';

interface StepCardProps {
  step: Step;
  /**
   * outline = bordered card, small grey number (Home)
   * filled  = white card, large orange number (Switching)
   * image   = step image on top, no border (Feature detail)
   */
  variant?: 'outline' | 'filled' | 'image';
  /** Animated graphic for the image variant. Wins over step.photo. */
  media?: ComponentType;
}

export default function StepCard({ step, variant = 'outline', media: Media }: StepCardProps) {
  // TEMPORARY: remove once the photos show
  console.log('STEP', step.number, '| photo:', step.photo, '| graphic:', Media ? 'yes' : 'no');

  const renderImage = () => {
    if (Media) {
      return (
        <div className="step-card__image step-card__image--graphic">
          <Media />
        </div>
      );
    }

    if (step.photo) {
      return (
        <img
          src={step.photo}
          alt={step.photoAlt ?? ''}
          className="step-card__image step-card__image--photo"
          loading="lazy"
        />
      );
    }

    return <Placeholder label="Step image" ratio="4/3" className="step-card__image" />;
  };

  return (
    <div className={`step-card step-card--${variant}`}>
      {variant === 'image' && renderImage()}
      <p className="step-card__number">{step.number}</p>
      <h3 className="step-card__title">{step.title}</h3>
      <p className="step-card__body">{step.body}</p>
      {step.meta && <p className="step-card__meta">{step.meta}</p>}
    </div>
  );
}