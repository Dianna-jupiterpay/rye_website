export type FaqScope = 'general' | 'home' | 'switching' | 'features' | 'pricing';

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  scopes: FaqScope[];
};

const faqs: FaqItem[] = [
  {
    id: 'cost',
    question: 'How much does Rye cost?',
    answer: '[Answer: pricing overview]',
    scopes: ['home', 'pricing'],
  },
  {
    id: 'setup-time',
    question: 'How long does setup take?',
    answer: '[Answer: typical setup timeline]',
    scopes: ['home', 'switching'],
  },
  {
    id: 'processing-fees',
    question: 'Are there processing or hidden fees?',
    answer: '[Answer: processing rates and fee policy]',
    scopes: ['home', 'pricing'],
  },
  {
    id: 'hardware',
    question: 'What hardware do I need?',
    answer: '[Answer: required and supported hardware]',
    scopes: ['home', 'features'],
  },
  {
    id: 'keep-data',
    question: 'Can I keep my data from my current POS?',
    answer:
      'Yes. RYE is designed to make migration as seamless as possible. Our team reviews your existing system and determines exactly what information will be transferred.',
    scopes: ['home'],
  },
  {
    id: 'migrate-data',
    question: 'Can RYE migrate my existing POS data?',
    answer:
      'Yes. RYE is designed to make migration as seamless as possible. Our team reviews your existing system and determines exactly what information will be transferred.',
    scopes: ['general', 'switching'],
  },
];

export function getFaqsByScope(
  scope: FaqScope,
  { includeGeneral = false }: { includeGeneral?: boolean } = {},
): FaqItem[] {
  const wantedScopes = new Set<FaqScope>([scope]);
  if (includeGeneral) wantedScopes.add('general');
  const seen = new Set<string>();
  const matches: FaqItem[] = [];

  for (const faq of faqs) {
    if (seen.has(faq.id)) continue;
    if (faq.scopes.some((s) => wantedScopes.has(s))) {
      matches.push(faq);
      seen.add(faq.id);
    }
  }
  return matches;
}

export const GENERAL_FAQS = getFaqsByScope('general');
export const HOME_FAQS = getFaqsByScope('home');
export const SWITCHING_FAQS = getFaqsByScope('switching', { includeGeneral: true });

export default faqs;