import type { Feature, FeatureDetail, FeatureGroup } from '../types/site.ts';

import caseBreakingPhoto from '../assets/case-breaking.png';
import dualPricingPhoto from '../assets/stock_1.jpg';
import customerLoyaltyPhoto from '../assets/customer.jpg';
import multiStorePhoto from '../assets/stock_2.jpg';
import dualpricing_1 from '../assets/DualPricing.png';
import dualpricing_2 from '../assets/DualPricing_2.png';
import customerloyalty from '../assets/customer.jpg';
import giftcard from '../assets/giftcards.png'


import inventory_performance from '../assets/Inventory Performance_2.png'

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: 'Sell at the counter',
    features: [
      {
        slug: 'integrated-payments',
        name: 'Integrated payments',
        line: 'Accept every major card and wallet, with processing built into your POS.',
        photo: dualPricingPhoto,
      },
      {
        slug: 'dual-pricing',
        name: 'Dual pricing',
        line: 'Offer a cash price automatically, and keep more of every sale.',
        photo: dualPricingPhoto,
      },
      {
        slug: 'customer-loyalty',
        name: 'Customer loyalty',
        line: 'Know your regulars, what they buy and what brings them back.',
        photo: customerLoyaltyPhoto,
      },
      {
        slug: 'gift-cards',
        name: 'Gift cards',
        line: 'Sell and redeem gift cards right at the counter.',
        photo: giftcard,
      },
    ],
  },
  {
    title: 'Keep the shelves right',
    features: [
      {
        slug: 'inventory-management',
        name: 'Inventory management',
        line: 'Know what you have and where it is, across every location.',
      },
      {
        slug: 'case-breaking',
        name: 'Case breaking',
        line: 'Receive by the case. Sell by the bottle. Inventory stays accurate.',
        photo: caseBreakingPhoto,
      },
      {
        slug: 'ai-receiving',
        name: 'AI receiving',
        line: 'Check in vendor deliveries faster, with AI-assisted receiving.',
      },
      {
        slug: 'mobile-inventory',
        name: 'Mobile inventory',
        line: 'Count and look up stock from the aisle on a handheld.',
      },
    ],
  },
  {
    title: 'Run the business',
    features: [
      {
        slug: 'real-time-reporting',
        name: 'Real-time reporting',
        line: 'See sales, top movers and stock on hand as the day happens.',
      },
      {
        slug: 'exception-reporting',
        name: 'Exception reporting',
        line: 'Spot voids, returns and other exceptions as they happen.',
      },
      {
        slug: 'tax-reporting',
        name: 'Tax reporting',
        line: 'Pull the tax numbers you need without a spreadsheet.',
      },
      {
        slug: 'multi-store-management',
        name: 'Multi-store management',
        line: 'Run every location from one clear view.',
        photo: multiStorePhoto,
      },
    ],
  },
];

export const ALL_FEATURES: Feature[] = FEATURE_GROUPS.flatMap(
  (g) => g.features
);

export function getFeature(slug: string): Feature | undefined {
  return ALL_FEATURES.find((f) => f.slug === slug);
}
/** The four liquor-native cards on the home page, in display order. */
export const HOME_FEATURE_SLUGS = [
  'case-breaking',
  'dual-pricing',
  'customer-loyalty',
  'multi-store-management',
];

/** Tabs in the home "platform" section. The first one is open by default. */
export const PLATFORM_TABS = [
  { slug: 'inventory-management', image: 'Product UI: inventory dashboard' },
  { slug: 'ai-receiving', image: 'Product UI: AI receiving' },
  { slug: 'real-time-reporting', image: 'Product UI: real-time reporting' },
  { slug: 'integrated-payments', image: 'Product UI: integrated payments' },
];

/** The "How it works" section of a detail page: main title, lead and three steps. */
type HowItWorks = Pick<FeatureDetail, 'stepsTitle' | 'stepsLead' | 'steps'>;

/** Everything else on a detail page. */
type WrittenDetail = Omit<FeatureDetail, keyof HowItWorks>;

/**
 * "How it works" content keyed by slug. Written for every feature.
 * Condensed from the four-step lists in the old featuresData.js.
 */
const HOW_IT_WORKS: Record<string, HowItWorks> = {
  /* ---------- Sell at the counter ---------- */
  'integrated-payments': {
    stepsTitle: 'How integrated payments work in Rye',
    stepsLead: 'Set up your processor and tender rules once. Every sale, in person or online, follows the same flow.',
    steps: [
      { number: '01', title: 'Connect your card processor', body: 'Configure your card reader and processing options once in hardware settings.' },
      { number: '02', title: 'Configure your tender types', body: 'Set a default tender, label custom tenders and enable foreign currency if needed.' },
      { number: '03', title: 'Take every sale the same way', body: 'Online orders arrive with the correct tender applied, and receipts print exactly how you set them.' },
    ],
  
  },
  'dual-pricing': {
    stepsTitle: 'How dual pricing works in Rye',
    stepsLead: 'Set your pricing once. Rye carries it through every checkout.',
    steps: [
      { number: '01', title: 'Establish your pricing', body: 'Set up cash and card prices in the POS, with matching shelf labels.', photo: dualpricing_1 },
      { number: '02', title: 'The customer chooses', body: 'Both totals are shown clearly at checkout, before they pay.', photo: dualpricing_2 },
      { number: '03', title: 'Rye applies the right price', body: 'At tender, the correct price is applied for the payment method.' },
    ],
  },
  'customer-loyalty': {
    stepsTitle: 'How customer loyalty works in Rye',
    stepsLead: 'Every profile, price and purchase stays connected, so your team can serve people personally.',
    steps: [
      { number: '01', title: 'Build the customer profile', body: 'Link the shopper to a customer record so every purchase builds their history.' , photo:customerloyalty},
      { number: '02', title: 'Apply pricing and track loyalty', body: 'Assigned price levels set the right price at checkout while Rye records spending and points.' },
      { number: '03', title: 'Put the relationship to work', body: 'Reward regulars, manage special accounts and reach customers by what they actually buy.', photo: customerLoyaltyPhoto },
    ],
  
  },
  'gift-cards': {
    stepsTitle: 'How gift cards work in Rye',
    stepsLead: 'Selling, redeeming and pooling value all happen in the same checkout flow.',
    steps: [
      { number: '01', title: 'Sell the gift card', body: 'A customer buys a gift card through Rye at any of your stores.' },
      { number: '02', title: 'Redeem at any participating store', body: 'The balance stays connected and ready to use across every location in the shared program.' },
      { number: '03', title: 'Rye handles the pooling', body: 'When value moves between stores, Rye accounts for the funds.' },
    ],
  },

  /* ---------- Keep the shelves right ---------- */
  'inventory-management': {
    stepsTitle: 'How inventory management works in Rye',
    stepsLead: 'Big picture first. Then the detail that makes the decision obvious.',
    steps: [
      { number: '01', title: 'Choose your view', body: 'See all inventory, or filter by brand, size, vendor or department.' },
      { number: '02', title: 'Compare and drill in', body: 'Review sales, margin, days on hand and cost side by side, then open any item’s full history.' },
      { number: '03', title: 'Act with confidence', body: 'Turn what you find into smarter buying, including your next purchase order.' },
    ],
  },
  'case-breaking': {
    stepsTitle: 'How case breaking works in Rye',
    stepsLead: 'From the dock to the register to the reorder, the case and its units are always the same item.',
    steps: [
      { number: '01', title: 'Receive the case', body: 'Enter inventory the way it arrives, by the case or carton.' },
      { number: '02', title: 'Sell it any way they buy', body: 'Ring up a case, bottle, six-pack or single. Rye keeps every unit linked to the case.' },
      { number: '03', title: 'Inventory updates itself', body: 'Rye deducts the right quantity. Your staff never does the conversion.' },
    ],
  },
  'ai-receiving': {
    stepsTitle: 'How AI receiving works in Rye',
    stepsLead: 'Automation where it helps. Judgment where it matters.',
    steps: [
      { number: '01', title: 'Start from the purchase order', body: 'Open the incoming order for the delivery, and Rye prepares the receiving details.' },
      { number: '02', title: 'Review the results', body: 'Check quantities, item matches and costs before anything is final.' },
      { number: '03', title: 'Post the inventory', body: 'Approve the record and update your on-hand inventory.' },
    ],
    
  },
  'mobile-inventory': {
    stepsTitle: 'How mobile inventory works in Rye',
    stepsLead: 'Count from the floor, bring the team’s work together and update your POS when it’s done.',
    steps: [
      { number: '01', title: 'Scan and count', body: 'Start a count on any phone or tablet and scan products as you move through the store.' },
      { number: '02', title: 'Bring the counts together', body: 'Rye compiles each employee’s count into one place.' },
      { number: '03', title: 'Review and update', body: 'Review the completed counts and merge the final count into your POS.' },
    ],
  },

  /* ---------- Run the business ---------- */
  'real-time-reporting': {
    stepsTitle: 'How real-time reporting works in Rye',
    stepsLead: 'Every sale becomes part of a live picture of your store.',
    steps: [
      { number: '01', title: 'Open your dashboard', body: 'A current snapshot of sales and performance in one view.' },
      { number: '02', title: 'Watch the day unfold', body: 'Sales, discounts and store activity update as each transaction is completed.' },
      { number: '03', title: 'Go deeper when you need to', body: 'Move into detailed reports on the products and transactions driving results.' },
    ],
  },
  'exception-reporting': {
    stepsTitle: 'How exception reporting works in Rye',
    stepsLead: 'Exceptions surface on their own, so you can act while the details are fresh.',
    steps: [
      { number: '01', title: 'An exception happens', body: 'A cashier opens a drawer, discounts an item, changes a price or voids a sale.' },
      { number: '02', title: 'Rye records it', body: 'The exception is logged and tied to the cashier, register and transaction it came from.' },
      { number: '03', title: 'Act while it matters', body: 'Review flagged activity now, not weeks later, and address it while the details are fresh.' },
    ],
  },
  'tax-reporting': {
    stepsTitle: 'How tax reporting works in Rye',
    stepsLead: 'Set your rules once. Rye applies and reports on them consistently from then on.',
    steps: [
      { number: '01', title: 'Set up your tax rules', body: 'Map the right tax treatment to every product, including deposits and tax-exempt accounts.' },
      { number: '02', title: 'Rye applies the rules', body: 'As items sell, their tax treatment follows them through every transaction.' },
      { number: '03', title: 'Report with every detail intact', body: 'Use organized sales and transaction data when preparing tax reports or reviewing activity.' },
    ],
  },
  'multi-store-management': {
    stepsTitle: 'How multi-store management works in Rye',
    stepsLead: 'Set up your network once. Every location stays in step, without daily manual work.',
    steps: [
      { number: '01', title: 'Connect your locations', body: 'Add each store and choose whether inventory, customers and pricing sync everywhere or stay local.', photo:inventory_performance },
      { number: '02', title: 'Run one report across every store', body: 'Pull a consolidated daily summary that flags any store yet to report in.' },
      { number: '03', title: 'Share loyalty across locations', body: 'Points accrue and redeem at any connected store, by phone number or loyalty card.' },
    ],
  },
};

/**
 * Detail-page content keyed by slug (everything except "How it works").
 * Only Case breaking is written so far; every other feature renders the
 * same template with placeholder copy (see buildFeatureDetail below).
 */
const FEATURE_DETAILS: Record<string, WrittenDetail> = {
  'case-breaking': {
    slug: 'case-breaking',
    heading: 'Case break POS for liquor stores',
    heroImage: 'Product UI: case break screen',
    quote: { quote: '[Owner quote about case breaking]', name: '[Owner name]', store: '[Store name]' },
    quotePhoto: 'Lifestyle photo: hands breaking a case',
    faqs: [
      { id: 'cb-1', question: 'Can I sell items by the case and by the single unit?', answer: 'Ye cashier rings it up as usual and then switches it to a case sale with one key. You don not need a separate SKU for the case.' },
      { id: 'cb-2', question: 'How does the POS know how many units are in a case?', answer: 'You set ahe system then counts each sale in both units and cases, so your sales history shows how many cases you have actually sold. Products without a case quantity just sell by the unit.' },
      { id: 'cb-3', question: 'Who can create split packs?', answer: 'Crfecd for the exact access levels on your team.' },

    ],
    related: ['inventory-management', 'ai-receiving', 'mobile-inventory'],
  },
    'integrated-payments': {
    slug: 'integrated-payments',
    heading: 'POS and payments, working as one.',
    heroImage: 'Product UI: case break screen',
    quote: { quote: '[Owner quote about case breaking]', name: '[Owner name]', store: '[Store name]' },
    quotePhoto: 'Lifestyle photo: hands breaking a case',
    faqs: [
      { id: 'cb-1', question: 'What are integrated payments?', answer: 'Integrated payments are payment processing systems that connect directly to a point-of-sale (POS) system. Instead of using a separate payment processor, terminal, or reporting platform, integrated payments allow transactions to flow through the same system used to manage orders, checks, and restaurant operations.' },
      { id: 'cb-2', question: 'Integrated payments vs. non-integrated payments', answer: 'In a non-integrated setup, restaurants may need to reconcile payment data separately from sales data, manually compare reports, or work across multiple platforms to understand what happened during a shift. Integrated payments help eliminate many of those extra steps by keeping payment processing connected to the POS.' },
      { id: 'cb-3', question: 'Do integrated payments support contactless and mobile wallet transactions?', answer: 'Many integrated payment systems, like Toast, support contactless payments and mobile wallets, including tap-to-pay cards, Apple Pay, and Google Pay. Supported payment types can vary by provider.' },
      { id: 'cb-4', question: 'Can integrated payments work for liquor stores with multiple locations?', answer: 'Yes, integrated payments can support multi-location liquor stores, especially when they are part of a broader POS platform with centralized reporting, user permissions, and location-level sales data.' },

    ],
    related: ['inventory-management', 'ai-receiving', 'mobile-inventory'],
  },
};

/** Fallback for any feature added later without "How it works" copy. */
function placeholderHowItWorks(feature: Feature): HowItWorks {
  return {
    stepsTitle: `How ${feature.name.toLowerCase()} works in Rye`,
    stepsLead: '[One line on how it works]',
    steps: [
      { number: '01', title: '[Step one]', body: '[One line]' },
      { number: '02', title: '[Step two]', body: '[One line]' },
      { number: '03', title: '[Step three]', body: '[One line]' },
    ],
  };
}

export function buildFeatureDetail(feature: Feature): FeatureDetail {
  const howItWorks = HOW_IT_WORKS[feature.slug] ?? placeholderHowItWorks(feature);

  const written = FEATURE_DETAILS[feature.slug];
  if (written) return { ...written, ...howItWorks };

  const siblings =
    FEATURE_GROUPS.find((g) => g.features.some((f) => f.slug === feature.slug))
      ?.features.filter((f) => f.slug !== feature.slug)
      .map((f) => f.slug) ?? [];

  return {
    slug: feature.slug,
    heading: `${feature.name} for liquor stores`,
    heroImage: `Product UI: ${feature.name.toLowerCase()} screen`,
    ...howItWorks,
    quote: { quote: `[Owner quote about ${feature.name.toLowerCase()}]`, name: '[Owner name]', store: '[Store name]' },
    quotePhoto: `Lifestyle photo: ${feature.name.toLowerCase()}`,
    faqs: [
      { id: `${feature.slug}-1`, question: `[Question about ${feature.name.toLowerCase()}]`, answer: '[Answer]' },
      { id: `${feature.slug}-2`, question: `[Question about ${feature.name.toLowerCase()}]`, answer: '[Answer]' },
    ],
    related: siblings.slice(0, 3),
  };
}