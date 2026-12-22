// Shared types for the Rye marketing site.

export interface NavItem {
  label: string;
  to: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export interface Feature {
  slug: string;
  name: string;
  line: string;
  /** Short placeholder label for the photo slot on the home page cards. */
  photo?: string;
}

export interface FeatureGroup {
  title: string;
  features: Feature[];
}

export interface Step {
  number: string;
  title: string;
  body: string;
  /** Optional footnote under the step, e.g. "[Typical timing]". */
  meta?: string;
  photo?: string;
  photoAlt?: string;
}

export interface FeatureDetail {
  slug: string;
  /** H1 on the detail page. Falls back to the feature name. */
  heading: string;
  /** Alt text / placeholder label for the hero product UI slot. */
  heroImage: string;
  stepsTitle: string;
  stepsLead: string;  
  steps: Step[];
  quote: Testimonial;
  quotePhoto: string;
  faqs: FaqItem[];
  /** Slugs of related features. */
  related: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  store?: string;
  location?: string;
  result?: string;
}

export type StoryTag = 'Single store' | 'Multi-store' | 'Wine shop';

export interface CustomerStory {
  id: string;
  tag: StoryTag;
  store: string;
  quote: string;
}

export interface ResultStat {
  value: string;
  label: string;
}

export interface Guide {
  title: string;
  kind: string;
}

export type FaqTopic =
  | 'Pricing and fees'
  | 'Setup and switching'
  | 'Hardware'
  | 'Features'
  | 'Support';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic?: FaqTopic;
}

export type LocationCount = '1' | '2–5' | '6+';

export interface DemoRequest {
  name: string;
  store: string;
  email: string;
  phone: string;
  locations: LocationCount;
  currentPos: string;
  message: string;
}
