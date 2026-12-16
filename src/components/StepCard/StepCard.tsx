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
}

export default function StepCard({ step, variant = 'outline' }: StepCardProps) {
  return (
    <div className={`step-card step-card--${variant}`}>
      {variant === 'image' && <Placeholder label="Step image" ratio="4/3" className="step-card__image" />}
      <p className="step-card__number">{step.number}</p>
      <h3 className="step-card__title">{step.title}</h3>
      <p className="step-card__body">{step.body}</p>
      {step.meta && <p className="step-card__meta">{step.meta}</p>}
    </div>
  );
}
