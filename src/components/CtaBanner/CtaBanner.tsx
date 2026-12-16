import ButtonLink from './../Button/ButtonLink.tsx';
import { PHONE_DISPLAY, ROUTES } from '../../data/site.ts';
import './CtaBanner.css';

interface CtaBannerProps {
  title: string;
  subtitle?: string;
  showPhone?: boolean;
  variant?: 'navy' | 'warm';
}

export default function CtaBanner({ title, subtitle, showPhone = false, variant = 'navy' }: CtaBannerProps) {
  if (variant === 'warm') {
    return (
      <section className="cta-banner cta-banner--warm">
        <div className="container cta-banner__row">
          <div className="cta-banner__text">
            <h2 className="cta-banner__title">{title}</h2>
            {subtitle && <p className="cta-banner__subtitle">{subtitle}</p>}
          </div>
          <ButtonLink to={ROUTES.demo}>Book a demo</ButtonLink>
        </div>
      </section>
    );
  }

  return (
    <section className="cta-banner cta-banner--navy">
      <div className="container container--narrow container--center">
        <h2 className="cta-banner__title">{title}</h2>
        {subtitle && <p className="cta-banner__subtitle">{subtitle}</p>}
        <ButtonLink to={ROUTES.demo}>Book a demo</ButtonLink>
        {showPhone && <p className="cta-banner__phone">Or call {PHONE_DISPLAY}</p>}
      </div>
    </section>
  );
}
