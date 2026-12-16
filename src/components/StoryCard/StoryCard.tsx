import Placeholder from '../Placeholder/Placeholder';
import type { CustomerStory, Testimonial } from '../../types/site';
import './StoryCard.css';

type StoryCardProps =
  | { kind: 'testimonial'; testimonial: Testimonial }
  | { kind: 'story'; story: CustomerStory };

/** Owner card: portrait on top, quote and attribution below. */
export default function StoryCard(props: StoryCardProps) {
  if (props.kind === 'testimonial') {
    const t = props.testimonial;
    const meta = [t.location, t.result].filter(Boolean).join(' · ');
    return (
      <article className="story-card story-card--testimonial">
        <Placeholder label="Owner portrait in store" ratio="3/2" tone="mid" rounded={false} />
        <div className="story-card__body">
          <p className="story-card__quote">“{t.quote}”</p>
          <p className="story-card__name">
            {t.name}
            {t.store ? `, ${t.store}` : ''}
          </p>
          {meta && <p className="story-card__meta">{meta}</p>}
        </div>
      </article>
    );
  }

  const s = props.story;
  return (
    <article className="story-card story-card--story">
      <Placeholder label="Owner portrait" ratio="3/2" rounded={false} />
      <div className="story-card__body">
        <p className="story-card__tag">{s.tag}</p>
        <h3 className="story-card__store">{s.store}</h3>
        <p className="story-card__short">“{s.quote}”</p>
        <p className="story-card__more">Read the story →</p>
      </div>
    </article>
  );
}
