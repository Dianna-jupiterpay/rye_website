import ButtonLink from '../components/Button/ButtonLink';
import { ROUTES } from '../data/site';

export default function NotFoundPage() {
  return (
    <section className="section section--lg">
      <div className="container container--narrow container--center">
        <h1 className="page-title">We couldn’t find that page</h1>
        <p className="lead">It may have moved. Head back home or book a demo.</p>
        <ButtonLink to={ROUTES.home}>Back to home</ButtonLink>
      </div>
    </section>
  );
}
