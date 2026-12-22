import type { ComponentType } from 'react';
import CaseBreakingGraphic from '../components/animations/CaseBreakingGraphic';
import IntegratedPaymentsGraphic from '../components/animations/IntegratedPayments';
import TenderTypesGraphic from '../components/animations/TenderTypesGraphic.tsx';
import OnlineOrdersGraphic from '../components/animations/OnlineOrdersGraphic.tsx';
import DualPricingGraphic from '../components/animations/DualPricingGraphic.tsx';
import CustomerLoyaltyGraphic from '../components/animations/CustomerLoyaltyGraphic.tsx';
import BuildProfile from '../components/animations/BuildProfile.tsx';
import { GiftCard, GiftCardStores } from '../components/animations/Giftcard';

export const FEATURE_HERO_MEDIA: Partial<Record<string, ComponentType>> = {
  'case-breaking': CaseBreakingGraphic,
  'integrated-payments': IntegratedPaymentsGraphic,
  'dual-pricing': DualPricingGraphic,
  'customer-loyalty': CustomerLoyaltyGraphic,
};
export const FEATURE_STEP_MEDIA: Partial<Record<string, Partial<Record<string, ComponentType>>>> = {
  'integrated-payments': {
    '01': IntegratedPaymentsGraphic,
    '02': TenderTypesGraphic,
    '03': OnlineOrdersGraphic,
  },
   'dual-pricing':{
    '03': DualPricingGraphic,
   },
   'customer-loyalty':{
    '02': CustomerLoyaltyGraphic,
    '01': BuildProfile,
   },
   'gift-cards': {
      '01': GiftCard,
      '02': GiftCardStores,
    },
};