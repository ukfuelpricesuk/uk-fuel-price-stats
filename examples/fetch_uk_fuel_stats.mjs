// Fetch live UK petrol & diesel summary stats from UKFuelPrices.uk (Node 18+, no API key).
const URL = 'https://ukfuelprices.uk/api/press-summary';

const res = await fetch(URL, { headers: { 'User-Agent': 'uk-fuel-price-stats-example/1.0' } });
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();

console.log(`UK Fuel Prices Snapshot — ${data.day} (${data.networkHealth.totalActive} active stations)`);
console.log(`Source: ${data.source} via https://ukfuelprices.uk/\n`);

for (const [code, label] of [['E10', 'Petrol (E10)'], ['B7S', 'Diesel (B7)'], ['E5', 'Super (E5)'], ['B7P', 'Premium Diesel']]) {
  const g = data.national[code];
  console.log(`  ${label.padEnd(16)} avg ${g.avg.toFixed(1)}p/L | low ${g.low.toFixed(1)}p | high ${g.high.toFixed(1)}p | 55L £${g.tank55.toFixed(2)} | n=${g.n}`);
}

const seg = data.segments;
console.log(`\n  Supermarkets E10 : ${seg.supermarket.e10.toFixed(1)}p/L (n=${seg.supermarket.nE10})`);
console.log(`  Branded E10      : ${seg.branded.e10.toFixed(1)}p/L (n=${seg.branded.nE10})`);
console.log(`  Motorway E10     : ${seg.motorway.e10.toFixed(1)}p/L (+£${seg.motorway.premiumE10Tank55.toFixed(2)} per 55L vs UK avg)`);
