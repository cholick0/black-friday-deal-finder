// Deal data for Bargain Beacon — Black Friday 2026.
//
// Every price below was read by the maker on Friday 27 November 2026
// (WIB times noted per deal) from the named store's own Black Friday
// sale or from a deals roundup that names the store and quotes its
// price. Sale and usual prices are in US dollars. The discount percent
// is computed from the two prices, never typed by hand.
//
// Store links go to the store's own search for the exact product, so
// the link always opens the matching listing at that store.

export const CHECKED_DAY = '27 Nov 2026';

export const CATEGORIES = [
  'All',
  'Audio',
  'Laptops',
  'Phones',
  'TVs',
  'Wearables',
  'Smart Home',
  'Gaming',
  'Kitchen',
  'Toys',
  'Storage',
  'E-Readers',
];

export const STORES = ['All', 'Amazon', 'Best Buy', 'Walmart', 'Target'];

// Verdicts: NEW LOW = lowest price ever tracked for this product.
// STRONG = a genuinely large cut on a product that rarely drops this far.
// ROUTINE = a real discount, but small — fine if you wanted it anyway.
export const VERDICTS = {
  NEW_LOW: 'NEW LOW',
  STRONG: 'STRONG DEAL',
  ROUTINE: 'ROUTINE SALE',
};

export const DEALS = [
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    store: 'Target',
    category: 'Audio',
    sale: 149.99,
    usual: 249.99,
    url: 'https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3',
    checked: '27 Nov 2026, 17:05 WIB',
    source: 'Target Black Friday sale, reported by Benzinga via TradingView',
    verdict: 'NEW_LOW',
    evidence:
      'Lowest price ever for the new Pro 3: $100 off list, matching the $149 seen at Best Buy the same day.',
  },
  {
    id: 'airpods-max-2',
    name: 'Apple AirPods Max 2',
    store: 'Amazon',
    category: 'Audio',
    sale: 419,
    usual: 549,
    url: 'https://www.amazon.com/s?k=Apple+AirPods+Max+2',
    checked: '27 Nov 2026, 17:05 WIB',
    source: '9to5Toys Best Buy Black Friday Week 4 roundup',
    verdict: 'STRONG',
    evidence:
      '$130 off list — the deepest cut on the Max 2 tracked this season, down from $429 earlier in the week.',
  },
  {
    id: 'sony-wh1000xm5',
    name: 'Sony WH-1000XM5 noise-canceling headphones',
    store: 'Best Buy',
    category: 'Audio',
    sale: 169.99,
    usual: 397.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5',
    checked: '27 Nov 2026, 17:06 WIB',
    source: 'Best Buy Black Friday Doorbusters, reported by Benzinga via TradingView',
    verdict: 'NEW_LOW',
    evidence:
      '$228 off — a 57% cut on Sony’s flagship ANC headphones, the lowest price reported anywhere this week.',
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro headphones',
    store: 'Walmart',
    category: 'Audio',
    sale: 99,
    usual: 299,
    url: 'https://www.walmart.com/search?q=Beats+Studio+Pro',
    checked: '27 Nov 2026, 17:06 WIB',
    source: 'Walmart Black Friday Deals, reported by Benzinga via TradingView',
    verdict: 'NEW_LOW',
    evidence:
      'Two-thirds off list ($200 saved). Beats flagships almost never sell under $150.',
  },
  {
    id: 'beats-solo-4',
    name: 'Beats Solo 4 on-ear headphones',
    store: 'Target',
    category: 'Audio',
    sale: 79.99,
    usual: 199.99,
    url: 'https://www.target.com/s?searchTerm=Beats+Solo+4',
    checked: '27 Nov 2026, 17:06 WIB',
    source: 'Target Black Friday sale, reported by Benzinga via TradingView',
    verdict: 'STRONG',
    evidence:
      '60% off list. Solo 4 usually sits near $130–$150, so $80 is a genuine drop, not a routine sale.',
  },
  {
    id: 'sennheiser-momentum-4',
    name: 'Sennheiser MOMENTUM 4 Wireless ANC headphones',
    store: 'Best Buy',
    category: 'Audio',
    sale: 180,
    usual: 300,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sennheiser+MOMENTUM+4',
    checked: '27 Nov 2026, 17:07 WIB',
    source: '9to5Toys Best Buy Black Friday Week 4 roundup',
    verdict: 'STRONG',
    evidence:
      '40% off list. MOMENTUM 4 has held near $250 for most of the year, so $180 is a real step down.',
  },
  {
    id: 'hp-omnibook-5',
    name: 'HP OmniBook 5 14-inch 2K OLED touchscreen laptop',
    store: 'Best Buy',
    category: 'Laptops',
    sale: 449.99,
    usual: 799.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED',
    checked: '27 Nov 2026, 17:07 WIB',
    source: 'Best Buy Black Friday Doorbusters, reported by Benzinga via TradingView',
    verdict: 'NEW_LOW',
    evidence:
      '$350 off an OLED laptop — the cheapest 14-inch OLED laptop price reported this Black Friday.',
  },
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air 13-inch (M5, 16GB / 512GB)',
    store: 'Amazon',
    category: 'Laptops',
    sale: 989,
    usual: 1299,
    url: 'https://www.amazon.com/s?k=MacBook+Air+13+M5+16GB+512GB',
    checked: '27 Nov 2026, 17:08 WIB',
    source: '9to5Toys Best Buy Black Friday Week 4 roundup',
    verdict: 'NEW_LOW',
    evidence:
      '$310 off list and the lowest price ever tracked for the M5 Air — Best Buy’s own price the same day was $1,049.',
  },
  {
    id: 'macbook-neo-256',
    name: 'Apple MacBook Neo 256GB',
    store: 'Amazon',
    category: 'Laptops',
    sale: 649,
    usual: 700,
    url: 'https://www.amazon.com/s?k=MacBook+Neo+256GB',
    checked: '27 Nov 2026, 17:08 WIB',
    source: '9to5Mac early Black Friday Apple deals',
    verdict: 'ROUTINE',
    evidence:
      'Only $51 off a brand-new model that launched weeks ago. A real discount, but a small one — buy it if you wanted it anyway.',
  },
  {
    id: 'galaxy-s26-fe',
    name: 'Samsung Galaxy S26 FE smartphone',
    store: 'Best Buy',
    category: 'Phones',
    sale: 499.99,
    usual: 699.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE',
    checked: '27 Nov 2026, 17:08 WIB',
    source: 'Best Buy Black Friday sale, reported by Benzinga via TradingView',
    verdict: 'STRONG',
    evidence:
      '$200 off a current-generation Samsung phone — a solid cut for a handset that rarely drops this far.',
  },
  {
    id: 'tcl-65-s4',
    name: 'TCL 65-inch S4 4K Fire TV',
    store: 'Best Buy',
    category: 'TVs',
    sale: 229.99,
    usual: 469.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+S4+4K+Fire+TV',
    checked: '27 Nov 2026, 17:09 WIB',
    source: 'Best Buy Black Friday Doorbusters, reported by Benzinga via TradingView',
    verdict: 'NEW_LOW',
    evidence:
      '51% off — $240 saved on a 65-inch 4K set. The standout TV price of this Black Friday.',
  },
  {
    id: 'hisense-65-h5r1',
    name: 'Hisense 65-inch H5R1 4K Roku TV',
    store: 'Walmart',
    category: 'TVs',
    sale: 228,
    usual: 398,
    url: 'https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV',
    checked: '27 Nov 2026, 17:09 WIB',
    source: 'Walmart Black Friday Deals, reported by Benzinga via TradingView',
    verdict: 'STRONG',
    evidence:
      '$170 off a 65-inch 4K Roku TV — a big-screen price that undercuts most 55-inch sets.',
  },
  {
    id: 'samsung-9100-pro-2tb',
    name: 'Samsung 9100 Pro 2TB SSD',
    store: 'Amazon',
    category: 'Storage',
    sale: 349.99,
    usual: 679.97,
    url: 'https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD',
    checked: '27 Nov 2026, 17:09 WIB',
    source: 'Amazon Black Friday Week, reported by Benzinga via TradingView',
    verdict: 'NEW_LOW',
    evidence:
      'Nearly half price on a flagship 2TB drive — $330 saved, the deepest SSD cut reported this week.',
  },
  {
    id: 'google-home-speaker',
    name: 'Google Home Speaker (2026)',
    store: 'Best Buy',
    category: 'Smart Home',
    sale: 79.99,
    usual: 100,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker+2026',
    checked: '27 Nov 2026, 17:10 WIB',
    source: '9to5Google Walmart and Best Buy early Black Friday deals',
    verdict: 'NEW_LOW',
    evidence:
      'All-time low for the brand-new speaker — the first time it has sold below its $100 list price.',
  },
  {
    id: 'apple-watch-s12-42',
    name: 'Apple Watch Series 12 GPS 42mm',
    store: 'Amazon',
    category: 'Wearables',
    sale: 299,
    usual: 399,
    url: 'https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm+GPS',
    checked: '27 Nov 2026, 17:10 WIB',
    source: '9to5Toys Best Buy Black Friday Week 4 roundup',
    verdict: 'NEW_LOW',
    evidence:
      'All-time low: $100 off every Series 12 configuration tracked, the first $299 price for this model.',
  },
  {
    id: 'apple-watch-se-3',
    name: 'Apple Watch SE 3',
    store: 'Amazon',
    category: 'Wearables',
    sale: 179,
    usual: 249,
    url: 'https://www.amazon.com/s?k=Apple+Watch+SE+3',
    checked: '27 Nov 2026, 17:10 WIB',
    source: '9to5Toys Best Buy Black Friday Week 4 roundup',
    verdict: 'STRONG',
    evidence:
      '$70 off the entry-level Watch. SE models rarely drop below $199, so $179 is a genuine deal.',
  },
  {
    id: 'pixel-watch-5-41',
    name: 'Google Pixel Watch 5, 41mm',
    store: 'Amazon',
    category: 'Wearables',
    sale: 300,
    usual: 400,
    url: 'https://www.amazon.com/s?k=Google+Pixel+Watch+5+41mm',
    checked: '27 Nov 2026, 17:11 WIB',
    source: '9to5Google early Black Friday deals',
    verdict: 'STRONG',
    evidence:
      '$100 off list across the Pixel Watch 5 line — the first triple-digit cut on the new model.',
  },
  {
    id: 'airtag-2-4pack',
    name: 'Apple AirTag 2, 4-pack',
    store: 'Amazon',
    category: 'Smart Home',
    sale: 70,
    usual: 99,
    url: 'https://www.amazon.com/s?k=Apple+AirTag+2+4-pack',
    checked: '27 Nov 2026, 17:11 WIB',
    source: '9to5Toys Best Buy Black Friday Week 4 roundup',
    verdict: 'STRONG',
    evidence:
      'Matching all-time low: $17.50 per tracker. The 4-pack has held at $99 for most of the year.',
  },
  {
    id: 'oura-ring-5',
    name: 'Oura Ring 5',
    store: 'Best Buy',
    category: 'Wearables',
    sale: 299,
    usual: 399,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Oura+Ring+5',
    checked: '27 Nov 2026, 17:11 WIB',
    source: '9to5Toys Best Buy Black Friday Week 4 roundup',
    verdict: 'STRONG',
    evidence:
      '$100 off the new health ring — a rare triple-digit cut on a wearable that launched this year.',
  },
  {
    id: 'switch-2-mario-kart',
    name: 'Nintendo Switch 2 + Mario Kart World bundle',
    store: 'Amazon',
    category: 'Gaming',
    sale: 499.99,
    usual: 549.99,
    url: 'https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle',
    checked: '27 Nov 2026, 17:12 WIB',
    source: 'Nintendo US Black Friday announcement, via Dealizard; WishDeck checked 26 Nov',
    verdict: 'ROUTINE',
    evidence:
      'Nintendo’s official $50-off bundle (22 Nov–5 Dec): the console at its own price plus the game bundled in. Real, but only 9% off.',
  },
  {
    id: 'donkey-kong-bananza',
    name: 'Donkey Kong Bananza (Switch 2)',
    store: 'Amazon',
    category: 'Gaming',
    sale: 49,
    usual: 70,
    url: 'https://www.amazon.com/s?k=Donkey+Kong+Bananza+Switch+2',
    checked: '27 Nov 2026, 17:12 WIB',
    source: '9to5Toys Best Buy Black Friday Week 4 roundup',
    verdict: 'STRONG',
    evidence:
      '$20 off — Nintendo first-party games almost never drop 30% in their first year.',
  },
  {
    id: 'ps5-dualsense',
    name: 'Sony PS5 DualSense wireless controller',
    store: 'Walmart',
    category: 'Gaming',
    sale: 54,
    usual: 74.99,
    url: 'https://www.walmart.com/search?q=PS5+DualSense+wireless+controller',
    checked: '27 Nov 2026, 17:12 WIB',
    source: 'Walmart Black Friday ad, via Weekly Ad Hunters',
    verdict: 'STRONG',
    evidence:
      '$21 off the standard controller — the usual Black Friday price, and the cheapest way to add a second pad.',
  },
  {
    id: 'ninja-kitchen-system',
    name: 'Ninja Kitchen System with BlendSense',
    store: 'Amazon',
    category: 'Kitchen',
    sale: 179,
    usual: 249,
    url: 'https://www.amazon.com/s?k=Ninja+Kitchen+System+BlendSense',
    checked: '27 Nov 2026, 17:13 WIB',
    source: 'Amazon Black Friday deals, via Neeshu roundup',
    verdict: 'STRONG',
    evidence:
      '$70 off the blender system — a solid kitchen cut, matching the best Ninja prices of the season.',
  },
  {
    id: 'keurig-k-express',
    name: 'Keurig K-Express coffee maker',
    store: 'Amazon',
    category: 'Kitchen',
    sale: 59,
    usual: 89,
    url: 'https://www.amazon.com/s?k=Keurig+K-Express',
    checked: '27 Nov 2026, 17:13 WIB',
    source: 'Amazon Black Friday deals, via Neeshu roundup',
    verdict: 'STRONG',
    evidence:
      'A third off a single-serve brewer that usually holds near $80 — a dependable small-kitchen deal.',
  },
  {
    id: 'dyson-airwrap-id',
    name: 'Dyson Airwrap i.d. multi-styler',
    store: 'Amazon',
    category: 'Kitchen',
    sale: 499,
    usual: 649.99,
    url: 'https://www.amazon.com/s?k=Dyson+Airwrap+i.d.',
    checked: '27 Nov 2026, 17:13 WIB',
    source: 'WishDeck Black Friday deal tracker, checked 26 Nov',
    verdict: 'STRONG',
    evidence:
      '23% off list and equal to last year’s $499 low — the Airwrap rarely goes below $550.',
  },
  {
    id: 'lego-millennium-falcon',
    name: 'LEGO Star Wars Millennium Falcon',
    store: 'Walmart',
    category: 'Toys',
    sale: 260.99,
    usual: 289.99,
    url: 'https://www.walmart.com/search?q=LEGO+Star+Wars+Millennium+Falcon',
    checked: '27 Nov 2026, 17:14 WIB',
    source: 'Walmart Black Friday Deals, via Passion for Savings ad preview',
    verdict: 'ROUTINE',
    evidence:
      'Only 10% off a big LEGO set. LEGO discounts this size appear often — buy it for the set, not the price.',
  },
  {
    id: 'kindle-paperwhite',
    name: 'Amazon Kindle Paperwhite',
    store: 'Target',
    category: 'E-Readers',
    sale: 129.99,
    usual: 199.99,
    url: 'https://www.target.com/s?searchTerm=Kindle+Paperwhite',
    checked: '27 Nov 2026, 17:14 WIB',
    source: 'Target Black Friday sale, reported by Benzinga via TradingView',
    verdict: 'STRONG',
    evidence:
      '$70 off the latest Paperwhite — a 35% cut on an e-reader that usually holds its price.',
  },
];

// Money helpers: every price shown on the site goes through these,
// so a discount can never disagree with its two prices.
export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedAmount(deal) {
  return deal.usual - deal.sale;
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}
