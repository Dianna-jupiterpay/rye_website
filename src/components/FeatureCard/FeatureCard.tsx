import { Link } from 'react-router-dom';
import Placeholder from './../Placeholder/Placeholder.tsx';
import { ROUTES } from '../../data/site';
import type { Feature } from '../../types/site.ts';
import './FeatureCard.css';

interface FeatureCardProps {
  feature: Feature;
  /**
   * photo  = home page card with a 4:3 lifestyle photo on top
   * icon   = Features overview card with an icon square
   * simple = "Related features" card, title + link only
   */
  variant?: 'photo' | 'icon' | 'simple';
}

export default function FeatureCard({ feature, variant = 'icon' }: FeatureCardProps) {
  return (
    <Link to={ROUTES.feature(feature.slug)} className={`feature-card feature-card--${variant}`}>
      {variant === 'photo' && (
          feature.photo ? (
            <img
              src={feature.photo}
              alt=""
              className="feature-card__photo"
              loading="lazy"
            />
          ) : ( <Placeholder  label={`Photo: ${feature.name}`}  ratio="4/3" rounded={false}  /> )
      )}
      <div className="feature-card__body">
        {variant === 'icon' && <div className="feature-card__icon" aria-hidden="true" />}
        <h3 className="feature-card__title">{feature.name}</h3>
        {variant !== 'simple' && <p className="feature-card__line">{feature.line}</p>}
        <p className="feature-card__more">Learn more →</p>
      </div>
    </Link>
  );
}
