// Page copy that isn't features or FAQ. Placeholders in [brackets] come
// straight from the wireframes and are waiting on real content.
import type { CustomerStory, Guide, ResultStat, Step, StoryTag, Testimonial } from '../types/site.ts';

export const STORE_COUNT_PLACEHOLDER = '[#]';

export const ONBOARDING_STEPS_SHORT: Step[] = [
  { number: '01', title: 'We prepare', body: 'Your store, data, hardware and setup.' },
  { number: '02', title: 'We migrate', body: 'Your existing information comes with you.' },
  { number: '03', title: 'We install', body: 'Configured for your business.' },
  { number: '04', title: 'We support', body: 'Real people to call when you need help.' },
];

export const ONBOARDING_STEPS_FULL: Step[] = [
  { number: '01', title: 'We prepare', body: 'We learn your store, data, hardware and setup before install day.', meta: '[Typical timing]' },
  { number: '02', title: 'We migrate', body: 'Our team moves your existing information into Rye.', meta: '[Typical timing]' },
  { number: '03', title: 'We install', body: 'Your system is configured and ready for your business.', meta: '[Typical timing]' },
  { number: '04', title: 'We support', body: 'When you need help, you have real people to call.', meta: 'Ongoing' },
];

export const BRING_OVER_ITEMS = [
  'Your inventory',
  'Your customer data',
  'Your product information',
  'Your pricing',
  'Your sales history, where supported',
  'Your existing workflows',
];

export const HOME_TESTIMONIALS: Testimonial[] = [
  { quote: '[Owner quote about switching to Rye]', name: '[Owner name]', store: '[Store name]', location: '[City, State]', result: '[Result, e.g. hours saved]' },
  { quote: '[Owner quote about case breaking or dual pricing]', name: '[Owner name]', store: '[Store name]', location: '[City, State]', result: '[Result]' },
  { quote: '[Owner quote about support or onboarding]', name: '[Owner name]', store: '[Store name]', location: '[City, State]', result: '[Result]' },
];

export const WHY_RYE_PILLARS = [
  { title: 'Built for liquor, not adapted', body: 'Cases and singles, cash and card prices, your regulars and your next location.' },
  { title: 'You don’t start over', body: 'Your data and your way of doing business come with you.' },
  { title: 'Real people to call', body: 'When you need help, call 855-776-6355.' },
];

export const FEATURED_STORY: Testimonial = {
  quote: '[Owner quote about the switch to Rye]',
  name: '[Owner name]',
  store: '[Store name]',
  location: '[City, State]',
};

export const FEATURED_STATS: ResultStat[] = [
  { value: '[#]', label: '[Result label]' },
  { value: '[#]', label: '[Result label]' },
  { value: '[#]', label: '[Result label]' },
];

export const STORY_FILTERS: Array<'All stories' | StoryTag> = [
  'All stories',
  'Single store',
  'Multi-store',
  'Wine shop',
];

export const CUSTOMER_STORIES: CustomerStory[] = [
  { id: 's1', tag: 'Single store', store: '[Store name]', quote: '[Short owner quote]' },
  { id: 's2', tag: 'Multi-store', store: '[Store name]', quote: '[Short owner quote]' },
  { id: 's3', tag: 'Wine shop', store: '[Store name]', quote: '[Short owner quote]' },
  { id: 's4', tag: 'Single store', store: '[Store name]', quote: '[Short owner quote]' },
  { id: 's5', tag: 'Multi-store', store: '[Store name]', quote: '[Short owner quote]' },
  { id: 's6', tag: 'Single store', store: '[Store name]', quote: '[Short owner quote]' },
];

export const GUIDES: Guide[] = [
  { kind: 'Guide', title: 'How to choose a liquor store POS system' },
  { kind: 'Guide', title: 'Case breaking, explained for liquor retail' },
  { kind: 'Guide', title: 'Switching POS systems without losing your data' },
];

export const DEMO_NEXT_STEPS = [
  '[We reach out to confirm a time]',
  '[A walkthrough built around your store]',
  '[A clear quote and a switching plan]',
];
