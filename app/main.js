// Boot and routing for Bargain Beacon.
//
// Two views, both rendered from the same data: the deal list at `#/`
// and one deal's page at `#/deal/<id>`. The list view reads the search
// box, category chips, store and discount filters and the sort control,
// and re-renders the grid whenever any of them changes.

import { CATEGORIES, DEALS, STORES, VERDICTS } from './deals.js';
import { SORTS, applyFilters, defaultState, summarize } from './filters.js';
import { renderDetail, renderGrid, renderStats } from './render.js';

const state = defaultState();

const searchInput = document.getElementById('search');
const categoryRow = document.getElementById('categories');
const storeSelect = document.getElementById('store-filter');
const discountSelect = document.getElementById('discount-filter');
const verdictSelect = document.getElementById('verdict-filter');
const sortSelect = document.getElementById('sort');
const grid = document.getElementById('grid');
const statsBar = document.getElementById('stats');
const countLine = document.getElementById('count-line');
const listView = document.getElementById('list-view');
const detailView = document.getElementById('detail-view');
const resultNote = document.getElementById('result-note');

function buildCategoryChips() {
  for (const category of CATEGORIES) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (category === 'All' ? ' chip-active' : '');
    chip.textContent = category;
    chip.setAttribute('aria-pressed', category === 'All' ? 'true' : 'false');
    chip.addEventListener('click', () => {
      state.category = category;
      for (const other of categoryRow.children) {
        const active = other.textContent === category;
        other.classList.toggle('chip-active', active);
        other.setAttribute('aria-pressed', String(active));
      }
      refresh();
    });
    categoryRow.append(chip);
  }
}

function buildSelect(select, options) {
  for (const [value, label] of options) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    select.append(option);
  }
}

function refresh() {
  const shown = applyFilters(state);
  renderGrid(grid, shown);
  renderStats(statsBar, summarize(shown), DEALS.length);
  const total = DEALS.length;
  countLine.textContent =
    shown.length === total
      ? total + ' Black Friday deals, checked 27 Nov 2026'
      : shown.length + ' of ' + total + ' deals match';
  resultNote.textContent =
    shown.length > 0
      ? 'Sorted by ' + SORTS[state.sort].toLowerCase() + '.'
      : '';
}

function route() {
  const hash = location.hash || '#/';
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    listView.hidden = true;
    detailView.hidden = false;
    renderDetail(detailView, match[1]);
    window.scrollTo(0, 0);
  } else {
    detailView.hidden = true;
    listView.hidden = false;
    refresh();
  }
}

buildCategoryChips();
buildSelect(storeSelect, STORES.map((s) => [s, s === 'All' ? 'All stores' : s]));
buildSelect(discountSelect, [
  ['0', 'Any discount'],
  ['20', '20% off or more'],
  ['30', '30% off or more'],
  ['40', '40% off or more'],
  ['50', '50% off or more'],
]);
buildSelect(verdictSelect, [
  ['All', 'Any verdict'],
  ...Object.entries(VERDICTS).map(([key, label]) => [key, label]),
]);
buildSelect(sortSelect, Object.entries(SORTS));

searchInput.addEventListener('input', () => {
  state.query = searchInput.value.trim();
  refresh();
});
storeSelect.addEventListener('change', () => {
  state.store = storeSelect.value;
  refresh();
});
discountSelect.addEventListener('change', () => {
  state.minDiscount = Number(discountSelect.value);
  refresh();
});
verdictSelect.addEventListener('change', () => {
  state.verdict = verdictSelect.value;
  refresh();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  refresh();
});

window.addEventListener('hashchange', route);
route();
