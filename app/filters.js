// Search, filter and sort for Bargain Beacon.
//
// One job: given the full deal list and the shopper's current choices,
// return the deals to show, in the order to show them. It never touches
// the page — render.js does that — so the logic is testable on its own.

import { DEALS, discountPct, savedAmount } from './deals.js';

export const SORTS = {
  discount: 'Biggest discount',
  saving: 'Biggest saving ($)',
  priceAsc: 'Lowest sale price',
  priceDesc: 'Highest sale price',
  name: 'Name A–Z',
};

export function defaultState() {
  return {
    query: '',
    category: 'All',
    store: 'All',
    minDiscount: 0,
    verdict: 'All',
    sort: 'discount',
  };
}

function matchesQuery(deal, query) {
  if (!query) return true;
  const hay = (deal.name + ' ' + deal.store + ' ' + deal.category).toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

export function applyFilters(state) {
  const min = Number(state.minDiscount) || 0;
  const found = DEALS.filter((deal) => {
    if (!matchesQuery(deal, state.query)) return false;
    if (state.category !== 'All' && deal.category !== state.category) return false;
    if (state.store !== 'All' && deal.store !== state.store) return false;
    if (state.verdict !== 'All' && deal.verdict !== state.verdict) return false;
    if (discountPct(deal) < min) return false;
    return true;
  });
  return sortDeals(found, state.sort);
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  switch (sort) {
    case 'saving':
      return list.sort((a, b) => savedAmount(b) - savedAmount(a));
    case 'priceAsc':
      return list.sort((a, b) => a.sale - b.sale);
    case 'priceDesc':
      return list.sort((a, b) => b.sale - a.sale);
    case 'name':
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case 'discount':
    default:
      return list.sort((a, b) => discountPct(b) - discountPct(a));
  }
}

// Summary numbers for the stats bar: how many deals, the average cut,
// and the total dollars a shopper would save buying one of each.
export function summarize(deals) {
  if (deals.length === 0) return { count: 0, avgDiscount: 0, totalSaved: 0, best: null };
  const totalSaved = deals.reduce((sum, d) => sum + savedAmount(d), 0);
  const avgDiscount =
    deals.reduce((sum, d) => sum + discountPct(d), 0) / deals.length;
  const best = sortDeals(deals, 'discount')[0];
  return {
    count: deals.length,
    avgDiscount: Math.round(avgDiscount),
    totalSaved: Math.round(totalSaved),
    best,
  };
}
