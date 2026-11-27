// Rendering for Bargain Beacon: deal cards, the stats bar and the
// deal-detail page. It builds DOM from the data in deals.js and the
// choices in filters.js, and nothing else — no network, no images.

import { DEALS, VERDICTS, discountPct, money, savedAmount } from './deals.js';

const VERDICT_CLASS = {
  NEW_LOW: 'verdict-newlow',
  STRONG: 'verdict-strong',
  ROUTINE: 'verdict-routine',
};

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function verdictBadge(deal) {
  const badge = el('span', 'verdict ' + VERDICT_CLASS[deal.verdict], VERDICTS[deal.verdict]);
  badge.title = deal.evidence;
  return badge;
}

export function dealCard(deal) {
  const card = el('article', 'card');
  const top = el('div', 'card-top');
  top.append(el('span', 'card-category', deal.category));
  top.append(verdictBadge(deal));
  card.append(top);

  const name = el('h3', 'card-name');
  const link = document.createElement('a');
  link.href = '#/deal/' + deal.id;
  link.textContent = deal.name;
  name.append(link);
  card.append(name);

  card.append(el('p', 'card-store', 'at ' + deal.store));

  const prices = el('div', 'card-prices');
  prices.append(el('span', 'sale-price', money(deal.sale)));
  const was = el('span', 'usual-price', money(deal.usual));
  prices.append(was);
  prices.append(el('span', 'discount-pill', '−' + discountPct(deal) + '%'));
  card.append(prices);

  card.append(
    el('p', 'card-save', 'You save ' + money(savedAmount(deal)) + ' vs usual price'),
  );

  const meta = el('p', 'card-meta', 'Checked ' + deal.checked);
  card.append(meta);

  const buy = document.createElement('a');
  buy.className = 'buy-button';
  buy.href = deal.url;
  buy.target = '_blank';
  buy.rel = 'noopener';
  buy.textContent = 'View at ' + deal.store + ' ↗';
  card.append(buy);
  return card;
}

export function renderGrid(listNode, deals) {
  listNode.replaceChildren();
  if (deals.length === 0) {
    const empty = el('p', 'empty', 'No deals match those filters. Try clearing the search or lowering the minimum discount.');
    listNode.append(empty);
    return;
  }
  for (const deal of deals) listNode.append(dealCard(deal));
}

export function renderStats(barNode, summary, totalDeals) {
  barNode.replaceChildren();
  const stats = [
    [String(summary.count), 'deals shown'],
    [summary.avgDiscount + '%', 'average discount'],
    ['$' + summary.totalSaved.toLocaleString('en-US'), 'total you could save'],
    [totalDeals + ' checked', 'deals in all'],
  ];
  for (const [value, label] of stats) {
    const item = el('div', 'stat');
    item.append(el('strong', 'stat-value', value));
    item.append(el('span', 'stat-label', label));
    barNode.append(item);
  }
}

function findDeal(id) {
  return DEALS.find((d) => d.id === id) || null;
}

// Same product at other stores, from this site's own data: a shopper
// comparing prices sees every store we checked for that product.
export function renderDetail(detailNode, id) {
  detailNode.replaceChildren();
  const deal = findDeal(id);
  if (!deal) {
    detailNode.append(el('p', 'empty', 'That deal is not on this site.'));
    return;
  }

  const back = document.createElement('a');
  back.className = 'back-link';
  back.href = '#/';
  back.textContent = '← Back to all deals';
  detailNode.append(back);

  const head = el('div', 'detail-head');
  head.append(el('span', 'card-category', deal.category));
  head.append(verdictBadge(deal));
  detailNode.append(head);

  detailNode.append(el('h2', 'detail-name', deal.name));
  detailNode.append(el('p', 'card-store', 'at ' + deal.store));

  const prices = el('div', 'detail-prices');
  prices.append(el('span', 'sale-price big', money(deal.sale)));
  prices.append(el('span', 'usual-price big', money(deal.usual)));
  prices.append(el('span', 'discount-pill big', '−' + discountPct(deal) + '%'));
  detailNode.append(prices);
  detailNode.append(
    el('p', 'detail-save', 'You save ' + money(savedAmount(deal)) + ' — ' + discountPct(deal) + '% off the usual price.'),
  );

  const verdictBox = el('section', 'verdict-box');
  verdictBox.append(el('h3', null, 'Is it really a deal?'));
  verdictBox.append(el('p', 'verdict-label', VERDICTS[deal.verdict]));
  verdictBox.append(el('p', null, deal.evidence));
  detailNode.append(verdictBox);

  const checkBox = el('section', 'check-box');
  checkBox.append(el('h3', null, 'How this price was checked'));
  checkBox.append(el('p', null, 'Price read ' + deal.checked + '.'));
  checkBox.append(el('p', null, 'Source: ' + deal.source + '.'));
  checkBox.append(
    el('p', 'check-note', 'Prices can change — the store link opens the live listing so you can confirm before you buy.'),
  );
  detailNode.append(checkBox);

  const buy = document.createElement('a');
  buy.className = 'buy-button big';
  buy.href = deal.url;
  buy.target = '_blank';
  buy.rel = 'noopener';
  buy.textContent = 'View at ' + deal.store + ' ↗';
  detailNode.append(buy);

  const others = DEALS.filter(
    (d) => d.id !== deal.id && d.category === deal.category,
  ).slice(0, 4);
  if (others.length > 0) {
    detailNode.append(el('h3', 'more-heading', 'More ' + deal.category + ' deals'));
    const grid = el('div', 'grid');
    for (const other of others) grid.append(dealCard(other));
    detailNode.append(grid);
  }
}
