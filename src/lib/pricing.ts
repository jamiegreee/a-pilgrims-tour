import type { PilgrimageOption } from '@/lib/pilgrimage-options';

// Prices per person in pounds. Walk Light and Guided Pilgrimage are "from" prices for two
// people sharing a room; the proposal confirms the final price.
interface RoutePricing {
  nights: number;
  independent: number;
  'walk-light': number;
  guided: number;
}

export const SINGLE_SUPPLEMENT_PER_NIGHT = 45;

export const routePricing: Record<string, RoutePricing> = {
  'st-michaels-way': { nights: 3, independent: 19, 'walk-light': 475, guided: 695 },
  'the-saints-way': { nights: 4, independent: 19, 'walk-light': 595, guided: 875 },
  'st-hildas-way': { nights: 5, independent: 29, 'walk-light': 725, guided: 1050 },
  'st-cuthberts-way': { nights: 6, independent: 29, 'walk-light': 865, guided: 1250 },
  'the-walsingham-way': { nights: 5, independent: 29, 'walk-light': 725, guided: 1050 },
  'st-james-way': { nights: 6, independent: 29, 'walk-light': 865, guided: 1250 },
  'the-way-of-st-david': { nights: 7, independent: 29, 'walk-light': 995, guided: 1425 },
  'st-oswalds-way': { nights: 8, independent: 29, 'walk-light': 1150, guided: 1650 },
  'the-pilgrims-way': { nights: 10, independent: 39, 'walk-light': 1450, guided: 2050 },
  'north-wales-pilgrims-way': { nights: 12, independent: 39, 'walk-light': 1595, guided: 2350 },
};

export function formatPounds(amount: number) {
  return `£${amount.toLocaleString('en-GB')}`;
}

/** The price on an option's card: for one route, or the lowest across all routes. */
export function priceFor(option: PilgrimageOption['id'], slug?: string) {
  const route = slug ? routePricing[slug] : undefined;
  if (slug && !route) return null;
  const price = route?.[option] ?? Math.min(...Object.values(routePricing).map((p) => p[option]));
  const exact = route && option === 'independent';
  return {
    amount: exact ? formatPounds(price) : `From ${formatPounds(price)}`,
    unit: option === 'independent' ? 'for the route pack' : route ? `per person, ${route.nights} nights` : 'per person',
    note:
      option === 'independent'
        ? null
        : `Two people sharing a room. A single room adds ${formatPounds(SINGLE_SUPPLEMENT_PER_NIGHT)} a night. Your proposal confirms the price.`,
  };
}
