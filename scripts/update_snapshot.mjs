// Zero-dependency daily updater for uk-fuel-price-stats.
// Makes 1 single GET request to https://ukfuelprices.uk/api/press-summary
// and updates data/*-latest.*, assets/uk-fuel-tax-breakdown-chart.svg, and README.md.

import fs from 'node:fs';
import path from 'node:path';

const API_URL = 'https://ukfuelprices.uk/api/press-summary';
const DUTY_PPL = 52.95; // UK flat HMRC Fuel Duty (5p cut extended through 30 Jun 2027)

const root = process.cwd();
const dataDir = path.join(root, 'data');
const assetsDir = path.join(root, 'assets');
fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(assetsDir, { recursive: true });

const escCsv = (v) => {
  if (v === null || v === undefined) return '';
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const escXml = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const writeCsv = (filePath, headers, rows) => {
  const csv = [headers.join(','), ...rows.map((r) => r.map(escCsv).join(','))].join('\n') + '\n';
  fs.writeFileSync(filePath, csv, 'utf8');
};
const fmtP = (v) => (v === null || v === undefined ? '—' : `${Number(v).toFixed(1)}p`);
const fmtGbp = (v) => (v === null || v === undefined ? '—' : `£${Number(v).toFixed(2)}`);

const formatPrettyDate = (isoDay) => {
  const dt = new Date(`${isoDay}T12:00:00Z`);
  return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};

const res = await fetch(API_URL, {
  headers: { 'User-Agent': 'uk-fuel-price-stats-daily-updater/1.0' },
});
if (!res.ok) throw new Error(`API HTTP ${res.status}`);
const d = await res.json();
if (!d?.national?.E10?.avg || !Array.isArray(d.brands) || !Array.isArray(d.regions)) {
  throw new Error('Unexpected API payload shape');
}

const day = d.day;
const prettyDate = formatPrettyDate(day);
const nat = d.national;
const seg = d.segments;
const mom = d.momentum;

// Exact tax breakdown math on live E10 average (55L tank)
const e10 = Number(nat.E10.avg);
const vatTotal = e10 - e10 / 1.2;
const vatOnDuty = DUTY_PPL * 0.2;
const fuelMargin = e10 / 1.2 - DUTY_PPL;
const totalTax = DUTY_PPL + vatTotal;
const fuelPct = (fuelMargin / e10) * 100;
const dutyPct = (DUTY_PPL / e10) * 100;
const vatPct = (vatTotal / e10) * 100;
const taxPct = (totalTax / e10) * 100;

// 1. Write latest JSON & CSVs
fs.writeFileSync(path.join(dataDir, 'latest.json'), JSON.stringify(d, null, 2) + '\n', 'utf8');

writeCsv(
  path.join(dataDir, 'uk-fuel-summary-latest.csv'),
  ['snapshot_date', 'category', 'metric', 'value', 'unit', 'sample_stations', 'notes', 'source_url'],
  [
    [day, 'national', 'E10_petrol_avg', nat.E10.avg, 'pence_per_litre', nat.E10.n, `55L tank GBP ${nat.E10.tank55}; 30d delta ${nat.E10.delta30d}p`, 'https://ukfuelprices.uk/uk/'],
    [day, 'national', 'E10_petrol_low', nat.E10.low, 'pence_per_litre', nat.E10.n, `${nat.E10.cheapest.name}, ${nat.E10.cheapest.town} (${nat.E10.cheapest.postcode})`, 'https://ukfuelprices.uk/uk/'],
    [day, 'national', 'E10_petrol_high', nat.E10.high, 'pence_per_litre', nat.E10.n, `Spread ${nat.E10.spread}p/L`, 'https://ukfuelprices.uk/uk/'],
    [day, 'national', 'B7S_diesel_avg', nat.B7S.avg, 'pence_per_litre', nat.B7S.n, `55L tank GBP ${nat.B7S.tank55}; 30d delta ${nat.B7S.delta30d}p`, 'https://ukfuelprices.uk/uk/'],
    [day, 'national', 'E5_super_unleaded_avg', nat.E5.avg, 'pence_per_litre', nat.E5.n, `55L tank GBP ${nat.E5.tank55}; 30d delta ${nat.E5.delta30d}p`, 'https://ukfuelprices.uk/super-unleaded-prices/'],
    [day, 'national', 'B7P_premium_diesel_avg', nat.B7P.avg, 'pence_per_litre', nat.B7P.n, `55L tank GBP ${nat.B7P.tank55}; 30d delta ${nat.B7P.delta30d}p`, 'https://ukfuelprices.uk/uk/'],
    [day, 'segment', 'supermarket_E10_avg', seg.supermarket.e10, 'pence_per_litre', seg.supermarket.nE10, `55L tank GBP ${seg.supermarket.tank55E10}`, 'https://ukfuelprices.uk/supermarket-fuel-prices/'],
    [day, 'segment', 'branded_E10_avg', seg.branded.e10, 'pence_per_litre', seg.branded.nE10, `55L tank GBP ${seg.branded.tank55E10}`, 'https://ukfuelprices.uk/supermarket-fuel-prices/'],
    [day, 'segment', 'motorway_E10_avg', seg.motorway.e10, 'pence_per_litre', seg.motorway.nE10, `+${seg.motorway.premiumE10Ppl}p/L vs UK avg`, 'https://ukfuelprices.uk/motorways/'],
    [day, 'tax_breakdown', 'fuel_refining_delivery_margin', fuelMargin.toFixed(2), 'pence_per_litre', nat.E10.n, `${fuelPct.toFixed(1)}% of ${e10.toFixed(1)}p E10 average`, 'https://ukfuelprices.uk/uk/'],
    [day, 'tax_breakdown', 'hmrc_fuel_duty_flat', DUTY_PPL.toFixed(2), 'pence_per_litre', nat.E10.n, `${dutyPct.toFixed(1)}% (5p cut extended to 30 Jun 2027)`, 'https://ukfuelprices.uk/uk/'],
    [day, 'tax_breakdown', 'vat_20pct_total', vatTotal.toFixed(2), 'pence_per_litre', nat.E10.n, `${vatPct.toFixed(1)}% (includes ${vatOnDuty.toFixed(2)}p/L VAT on Duty)`, 'https://ukfuelprices.uk/uk/'],
    [day, 'momentum', 'price_updates_24h', mom.last24h.priceChanges, 'updates', mom.last24h.stationsMoved, `${mom.last24h.priceDown} cuts vs ${mom.last24h.priceUp} rises`, 'https://ukfuelprices.uk/press/'],
    [day, 'momentum', 'price_updates_7d', mom.last7d.priceChanges, 'updates', d.networkHealth.totalActive, `${mom.last7d.priceDown} cuts vs ${mom.last7d.priceUp} rises`, 'https://ukfuelprices.uk/press/'],
  ],
);

writeCsv(
  path.join(dataDir, 'uk-fuel-nations-latest.csv'),
  ['snapshot_date', 'nation', 'stations_total', 'e10_avg_ppl', 'b7s_avg_ppl', 'e5_avg_ppl', 'b7p_avg_ppl', 'e10_low_ppl', 'b7s_low_ppl', 'e10_55l_gbp', 'b7s_55l_gbp', 'e10_fresh_n', 'b7s_fresh_n', 'page_url'],
  d.nations.map((n) => [day, n.name, n.stations, n.e10, n.b7s, n.e5, n.b7p, n.e10Low, n.b7sLow, n.tank55E10, n.tank55B7S, n.nE10, n.nB7S, `https://ukfuelprices.uk${n.url}`]),
);

writeCsv(
  path.join(dataDir, 'uk-fuel-regions-latest.csv'),
  ['snapshot_date', 'region', 'stations_total', 'e10_avg_ppl', 'b7s_avg_ppl', 'e5_avg_ppl', 'b7p_avg_ppl', 'e10_low_ppl', 'b7s_low_ppl', 'e10_55l_gbp', 'b7s_55l_gbp', 'e10_fresh_n', 'b7s_fresh_n', 'page_url'],
  d.regions.map((r) => [day, r.name, r.stations, r.e10, r.b7s, r.e5, r.b7p, r.e10Low, r.b7sLow, r.tank55E10, r.tank55B7S, r.nE10, r.nB7S, `https://ukfuelprices.uk${r.url}`]),
);

writeCsv(
  path.join(dataDir, 'uk-fuel-brands-latest.csv'),
  ['snapshot_date', 'brand', 'is_supermarket', 'members_only', 'stations_total', 'e10_avg_ppl', 'b7s_avg_ppl', 'e5_avg_ppl', 'b7p_avg_ppl', 'e10_low_ppl', 'b7s_low_ppl', 'e10_55l_gbp', 'b7s_55l_gbp', 'e10_fresh_n', 'b7s_fresh_n', 'page_url'],
  d.brands.map((b) => [day, b.name, Boolean(b.isSupermarket), Boolean(b.membersOnly), b.stations, b.e10, b.b7s, b.e5, b.b7p, b.e10Low, b.b7sLow, b.tank55E10, b.tank55B7S, b.nE10, b.nB7S, `https://ukfuelprices.uk${b.url}`]),
);

// 1b. Append/update 1 deduplicated daily row in cumulative time series (never deletes past days!)
const histPath = path.join(dataDir, 'uk-fuel-history-daily.csv');
const histHeader = 'date,e10_avg_ppl,e10_median_ppl,e10_low_ppl,e10_high_ppl,b7s_avg_ppl,e5_avg_ppl,b7p_avg_ppl,supermarket_e10_ppl,branded_e10_ppl,motorway_e10_ppl,updates_24h,cuts_24h,rises_24h,active_stations,e10_fresh_n,source';
const histLines = fs.existsSync(histPath)
  ? fs.readFileSync(histPath, 'utf8').trim().split(/\r?\n/).slice(1).filter((l) => l.trim() && !l.startsWith(`${day},`))
  : [];
const todayRow = [
  day, nat.E10.avg, nat.E10.median, nat.E10.low, nat.E10.high,
  nat.B7S.avg, nat.E5.avg, nat.B7P.avg,
  seg.supermarket.e10, seg.branded.e10, seg.motorway.e10,
  mom.last24h.priceChanges, mom.last24h.priceDown, mom.last24h.priceUp,
  d.networkHealth.totalActive, nat.E10.n, 'ukfuelprices.uk/api/press-summary',
].map(escCsv).join(',');
histLines.push(todayRow);
histLines.sort((a, b) => a.slice(0, 10).localeCompare(b.slice(0, 10)));
fs.writeFileSync(histPath, [histHeader, ...histLines].join('\n') + '\n', 'utf8');

// 1c. Generate live-updated SVG hero banner (replaces static PNG in README so date & counts never go stale!)
const shortDate = new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="440" viewBox="0 0 1280 440">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0A1220"/>
      <stop offset="55%" stop-color="#0E1A2E"/>
      <stop offset="100%" stop-color="#13223B"/>
    </linearGradient>
    <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="16" cy="16" r="1.4" fill="#3B82F6" fill-opacity="0.16"/>
    </pattern>
    <linearGradient id="cardBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#142238"/>
      <stop offset="100%" stop-color="#0E1829"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="440" rx="20" fill="url(#bg)"/>
  <rect width="1280" height="440" rx="20" fill="url(#dots)"/>
  <rect x="0.5" y="0.5" width="1279" height="439" rx="19.5" fill="none" stroke="#1E3A5F" stroke-width="1"/>

  <!-- Left column -->
  <rect x="64" y="54" width="276" height="34" rx="17" fill="#0F2948" stroke="#3B82F6" stroke-width="1.2"/>
  <text x="202" y="76" text-anchor="middle" font-family="Consolas,monospace" font-size="13" font-weight="700" letter-spacing="1.2" fill="#93C5FD">OPEN DATA · GOV.UK OGL v3.0</text>

  <text x="64" y="162" font-family="Segoe UI,Arial,sans-serif" font-size="60" font-weight="800" fill="#F8FAFC" letter-spacing="-1">UK Fuel Price</text>
  <text x="64" y="228" font-family="Segoe UI,Arial,sans-serif" font-size="60" font-weight="800" fill="url(#accent)" letter-spacing="-1">Stats &amp; CSVs</text>

  <text x="64" y="276" font-family="Segoe UI,Arial,sans-serif" font-size="22" font-weight="500" fill="#CBD5E1">${d.networkHealth.totalActive.toLocaleString()} active UK stations · E10, E5 &amp; B7</text>
  <text x="64" y="308" font-family="Segoe UI,Arial,sans-serif" font-size="19" font-weight="400" fill="#94A3B8">Snapshot: ${escXml(shortDate)} · Auto-updated daily</text>

  <!-- Brand footer -->
  <rect x="64" y="352" width="38" height="38" rx="9" fill="#2563EB"/>
  <rect x="74" y="362" width="14" height="19" rx="2.5" fill="#FFFFFF"/>
  <rect x="76.5" y="365" width="9" height="6" rx="1" fill="#2563EB"/>
  <path d="M88 367 h3 a2.5 2.5 0 0 1 2.5 2.5 v7 a2 2 0 0 1 -2 2" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
  <rect x="76.5" y="374" width="3" height="5" fill="#34D399"/>
  <rect x="81" y="372" width="3" height="7" fill="#34D399"/>
  <text x="114" y="378" font-family="Segoe UI,Arial,sans-serif" font-size="22" font-weight="700" fill="#FFFFFF">UKFuelPrices.uk</text>

  <!-- Right column: live snapshot card -->
  <rect x="678" y="48" width="538" height="344" rx="18" fill="url(#cardBg)" stroke="#243B5E" stroke-width="1.5"/>
  <text x="712" y="88" font-family="Segoe UI,Arial,sans-serif" font-size="14" font-weight="700" letter-spacing="1.1" fill="#94A3B8">LIVE UK SNAPSHOT</text>
  <circle cx="1116" cy="83" r="5" fill="#10B981"/>
  <text x="1128" y="88" font-family="Consolas,monospace" font-size="13" font-weight="700" fill="#34D399">DAILY</text>
  <line x1="712" y1="106" x2="1182" y2="106" stroke="#1E3352" stroke-width="1"/>

  <!-- 2x2 KPI tiles -->
  <rect x="712" y="124" width="224" height="100" rx="12" fill="#0B1424" stroke="#1E3352"/>
  <text x="732" y="152" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#94A3B8">PETROL (E10) AVG</text>
  <text x="732" y="192" font-family="Consolas,monospace" font-size="36" font-weight="700" fill="#34D399">${e10.toFixed(1)}p</text>
  <text x="872" y="192" font-family="Consolas,monospace" font-size="14" fill="#64748B">/ litre</text>
  <text x="732" y="214" font-family="Segoe UI,Arial,sans-serif" font-size="13" fill="#CBD5E1">55L tank: £${nat.E10.tank55.toFixed(2)} · Low ${nat.E10.low.toFixed(1)}p</text>

  <rect x="958" y="124" width="224" height="100" rx="12" fill="#0B1424" stroke="#1E3352"/>
  <text x="978" y="152" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#94A3B8">DIESEL (B7) AVG</text>
  <text x="978" y="192" font-family="Consolas,monospace" font-size="36" font-weight="700" fill="#60A5FA">${Number(nat.B7S.avg).toFixed(1)}p</text>
  <text x="1118" y="192" font-family="Consolas,monospace" font-size="14" fill="#64748B">/ litre</text>
  <text x="978" y="214" font-family="Segoe UI,Arial,sans-serif" font-size="13" fill="#CBD5E1">55L tank: £${nat.B7S.tank55.toFixed(2)} · Low ${nat.B7S.low.toFixed(1)}p</text>

  <rect x="712" y="240" width="224" height="84" rx="12" fill="#0B1424" stroke="#1E3352"/>
  <text x="732" y="266" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#94A3B8">MOTORWAY PREMIUM</text>
  <text x="732" y="302" font-family="Consolas,monospace" font-size="28" font-weight="700" fill="#FBBF24">+${seg.motorway.premiumE10Ppl.toFixed(1)}p/L</text>
  <text x="868" y="302" font-family="Segoe UI,Arial,sans-serif" font-size="13" fill="#CBD5E1">(+£${seg.motorway.premiumE10Tank55.toFixed(2)})</text>

  <rect x="958" y="240" width="224" height="84" rx="12" fill="#0B1424" stroke="#1E3352"/>
  <text x="978" y="266" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="700" fill="#94A3B8">HMRC TAX ON E10</text>
  <text x="978" y="302" font-family="Consolas,monospace" font-size="28" font-weight="700" fill="#F87171">${taxPct.toFixed(1)}%</text>
  <text x="1080" y="302" font-family="Segoe UI,Arial,sans-serif" font-size="13" fill="#CBD5E1">(£${(totalTax * 0.55).toFixed(2)}/55L)</text>

  <!-- Mini tax bar -->
  <rect x="712" y="344" width="${Math.round(470 * (fuelMargin / e10))}" height="12" rx="4" fill="#0D9488"/>
  <rect x="${712 + Math.round(470 * (fuelMargin / e10)) + 2}" y="344" width="${Math.round(470 * (DUTY_PPL / e10)) - 2}" height="12" fill="#DC2626"/>
  <rect x="${712 + Math.round(470 * ((fuelMargin + DUTY_PPL) / e10)) + 2}" y="344" width="${Math.max(12, 470 - Math.round(470 * ((fuelMargin + DUTY_PPL) / e10)) - 2)}" height="12" rx="4" fill="#EA580C"/>
  <text x="712" y="376" font-family="Segoe UI,Arial,sans-serif" font-size="12" fill="#94A3B8">Teal: Fuel &amp; margin · Red: ${DUTY_PPL.toFixed(2)}p Duty · Orange: 20% VAT (incl. VAT on duty)</text>
</svg>
`;
fs.writeFileSync(path.join(assetsDir, 'hero-banner.svg'), heroSvg, 'utf8');

// 2. Generate live-updated SVG breakdown & brand chart (zero dependencies!)
const selected = ['Costco', 'Morrisons', 'Texaco', "Sainsbury's", 'Tesco', 'Esso', 'Asda', 'Shell', 'BP'];
const brandChart = selected.map((name) => d.brands.find((b) => b.name === name && b.e10 !== null)).filter(Boolean);
const minVal = Math.floor(Math.min(...brandChart.map((b) => b.e10)) - 3);
const maxVal = Math.ceil(Math.max(...brandChart.map((b) => b.e10)) + 2);
const cw = 1200;
const bw = cw - 128;
const wFuel = Math.round(bw * (fuelMargin / e10));
const wDuty = Math.round(bw * (DUTY_PPL / e10));
const wVat = bw - wFuel - wDuty;

const brandBarsSvg = brandChart
  .map((b, i) => {
    const y = 326 + i * 33;
    const barMax = cw - 425;
    const w = Math.max(24, Math.round(((b.e10 - minVal) / Math.max(1, maxVal - minVal)) * barMax));
    const col = b.membersOnly ? '#7C3AED' : b.isSupermarket ? '#059669' : '#2563EB';
    const lbl = escXml(b.name + (b.membersOnly ? ' *' : ''));
    return `
      <text x="64" y="${y + 18}" font-family="Segoe UI,Arial,sans-serif" font-size="16" font-weight="700" fill="#0F172A">${lbl}</text>
      <rect x="210" y="${y}" width="${barMax}" height="24" rx="6" fill="#F1F5F9"/>
      <rect x="210" y="${y}" width="${w}" height="24" rx="6" fill="${col}"/>
      <text x="${210 + barMax + 18}" y="${y + 17}" font-family="Consolas,monospace" font-size="15" font-weight="700" fill="#0F172A">${b.e10.toFixed(1)}p (n=${b.nE10})</text>`;
  })
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700" viewBox="0 0 1200 700">
  <rect width="1200" height="700" fill="#F6F3EC"/>
  <rect x="24" y="24" width="1152" height="652" rx="18" fill="#FFFFFF" stroke="#DDD7CB" stroke-width="2"/>
  <text x="64" y="68" font-family="Segoe UI,Arial,sans-serif" font-size="28" font-weight="700" fill="#0F172A">UK E10 Petrol Breakdown &amp; Live Brand Averages (${escXml(prettyDate)})</text>
  <text x="64" y="98" font-family="Segoe UI,Arial,sans-serif" font-size="16" fill="#475569">Source: GOV.UK Fuel Finder (OGL v3.0) via UKFuelPrices.uk · ${d.networkHealth.totalActive.toLocaleString()} active stations · 55L average tank</text>
  <rect x="64" y="132" width="${wFuel}" height="56" fill="#0D9488"/>
  <rect x="${64 + wFuel}" y="132" width="${wDuty}" height="56" fill="#DC2626"/>
  <rect x="${64 + wFuel + wDuty}" y="132" width="${wVat}" height="56" fill="#EA580C"/>
  <text x="${64 + wFuel / 2}" y="166" text-anchor="middle" font-family="Consolas,monospace" font-size="16" font-weight="700" fill="#FFFFFF">${fuelMargin.toFixed(2)}p Fuel (${fuelPct.toFixed(1)}%)</text>
  <text x="${64 + wFuel + wDuty / 2}" y="166" text-anchor="middle" font-family="Consolas,monospace" font-size="16" font-weight="700" fill="#FFFFFF">${DUTY_PPL.toFixed(2)}p Duty (${dutyPct.toFixed(1)}%)</text>
  <text x="${64 + wFuel + wDuty + wVat / 2}" y="166" text-anchor="middle" font-family="Consolas,monospace" font-size="15" font-weight="700" fill="#FFFFFF">${vatTotal.toFixed(2)}p VAT</text>
  <text x="64" y="218" font-family="Consolas,monospace" font-size="15" font-weight="700" fill="#B91C1C">Total HMRC Tax: ${totalTax.toFixed(2)}p/L (£${(totalTax * 0.55).toFixed(2)} on 55L = ${taxPct.toFixed(1)}%) · Includes ${vatOnDuty.toFixed(2)}p/L (£${(vatOnDuty * 0.55).toFixed(2)}) VAT charged on Fuel Duty</text>
  <line x1="64" y1="250" x2="1136" y2="250" stroke="#E2E8F0" stroke-width="2"/>
  <text x="64" y="286" font-family="Segoe UI,Arial,sans-serif" font-size="20" font-weight="700" fill="#0F172A">Major UK Brand E10 Averages (p/L, fresh stations)</text>
  ${brandBarsSvg}
  <line x1="64" y1="628" x2="1136" y2="628" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="64" y="654" font-family="Segoe UI,Arial,sans-serif" font-size="13" fill="#64748B">*Costco requires paid membership  ·  Green = Supermarket  ·  Blue = Branded  ·  Purple = Members  ·  Auto-updated daily</text>
</svg>
`;
fs.writeFileSync(path.join(assetsDir, 'uk-fuel-tax-breakdown-chart.svg'), svg, 'utf8');

// 3. Rewrite README.md with fresh date, live numbers & links
const nationsRows = d.nations
  .map((n) => `| [${n.name}](https://ukfuelprices.uk${n.url}) | ${n.stations} | ${fmtP(n.e10)} | ${fmtP(n.b7s)} | ${fmtP(n.e5)} | ${fmtP(n.e10Low)} | ${fmtGbp(n.tank55E10)} |`)
  .join('\n');

const regionRows = d.regions
  .map((r) => `| [${r.name}](https://ukfuelprices.uk${r.url}) | ${r.stations} | ${fmtP(r.e10)} | ${fmtP(r.b7s)} | ${fmtP(r.e5)} | ${fmtP(r.e10Low)} | ${fmtGbp(r.tank55E10)} |`)
  .join('\n');

const brandRows = [...d.brands]
  .filter((b) => b.e10 !== null)
  .sort((a, b) => a.e10 - b.e10)
  .map((b) => {
    const tag = b.membersOnly ? 'Members' : b.isSupermarket ? 'Supermarket' : 'Branded';
    return `| [${b.name}](https://ukfuelprices.uk${b.url}) | ${tag} | ${b.nE10} | ${fmtP(b.e10)} | ${fmtP(b.b7s)} | ${fmtP(b.e5)} | ${fmtGbp(b.tank55E10)} |`;
  })
  .join('\n');

const badgeDate = encodeURIComponent(day.replace(/-/g, '--'));
const gapP = (seg.branded.e10 - seg.supermarket.e10).toFixed(1);
const gapTank = ((seg.branded.e10 - seg.supermarket.e10) * 0.55).toFixed(2);

const readme = `<p align="center">
  <img src="assets/hero-banner.svg" alt="UK Fuel Price Stats &amp; CSVs — UKFuelPrices.uk" width="100%" />
</p>

<h1 align="center">UK Fuel Price Stats &amp; Open Data (Auto-Updated Daily)</h1>

<p align="center">
  <a href="https://ukfuelprices.uk/"><img src="https://img.shields.io/badge/Live%20Map-UKFuelPrices.uk-2563EB?style=flat-square" alt="Live Map" /></a>
  <img src="https://img.shields.io/badge/Stations-${d.networkHealth.totalActive.toLocaleString().replace(/,/g, '%2C')}%20Active-059669?style=flat-square" alt="Active Stations" />
  <img src="https://img.shields.io/badge/Auto%20Update-Daily%2008%3A05%20UTC-0D9488?style=flat-square" alt="Daily Auto Update" />
  <img src="https://img.shields.io/badge/Data%20Licence-OGL%20v3.0-0F172A?style=flat-square" alt="OGL v3.0" />
  <img src="https://img.shields.io/badge/Updated-${badgeDate}-F59E0B?style=flat-square" alt="Last Updated ${day}" />
</p>

Daily auto-updated **UK petrol and diesel price datasets** (CSVs, JSON, live SVG chart, and Python/Node API scripts) compiled from official **GOV.UK Fuel Finder** open data (Open Government Licence v3.0) via **[UKFuelPrices.uk](https://ukfuelprices.uk/)**.

---

## Live Explorer &amp; Useful UK Fuel Tools

- **Interactive UK Map (5-min live sync, free, no login):** [UKFuelPrices.uk](https://ukfuelprices.uk/)
- **National UK Price Index &amp; Tax Breakdown:** [ukfuelprices.uk/uk/](https://ukfuelprices.uk/uk/)
- **Supermarket vs Branded Comparison:** [ukfuelprices.uk/supermarket-fuel-prices/](https://ukfuelprices.uk/supermarket-fuel-prices/)
- **Super Unleaded (E5) Prices:** [ukfuelprices.uk/super-unleaded-prices/](https://ukfuelprices.uk/super-unleaded-prices/)
- **Motorway Service Station Prices:** [ukfuelprices.uk/motorways/](https://ukfuelprices.uk/motorways/)
- **HMRC Mileage Allowance Calculator:** [ukfuelprices.uk/hmrc-mileage-calculator/](https://ukfuelprices.uk/hmrc-mileage-calculator/)
- **AI Fuel Finder:** [ukfuelprices.uk/ai-fuel-finder/](https://ukfuelprices.uk/ai-fuel-finder/)
- **Press Desk &amp; Live JSON Feed:** [ukfuelprices.uk/press/](https://ukfuelprices.uk/press/)

---

## Visual Breakdown (${prettyDate})

<p align="center">
  <img src="assets/uk-fuel-tax-breakdown-chart.svg" alt="UK E10 Petrol Breakdown and Brand Averages" width="100%" />
</p>

---

## UK Headline Averages (${prettyDate})

*Source timestamp: \`${d.generatedAt}\` · \`${d.networkHealth.totalActive.toLocaleString()}\` active stations tracked · Refreshed daily by GitHub Actions*

| Fuel Grade | Avg (p/L) | Median | Low (p/L) | High (p/L) | Spread | 55L Tank | 30-Day Δ | Fresh Sites |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Petrol (E10)** | \`${nat.E10.avg.toFixed(1)}p\` | \`${nat.E10.median.toFixed(1)}p\` | \`${nat.E10.low.toFixed(1)}p\` | \`${nat.E10.high.toFixed(1)}p\` | \`${nat.E10.spread.toFixed(1)}p\` | \`£${nat.E10.tank55.toFixed(2)}\` | \`${nat.E10.delta30d}p\` | \`${nat.E10.n.toLocaleString()}\` |
| **Diesel (B7)** | \`${nat.B7S.avg.toFixed(1)}p\` | \`${nat.B7S.median.toFixed(1)}p\` | \`${nat.B7S.low.toFixed(1)}p\` | \`${nat.B7S.high.toFixed(1)}p\` | \`${nat.B7S.spread.toFixed(1)}p\` | \`£${nat.B7S.tank55.toFixed(2)}\` | \`${nat.B7S.delta30d}p\` | \`${nat.B7S.n.toLocaleString()}\` |
| **Super Unleaded (E5)** | \`${nat.E5.avg.toFixed(1)}p\` | \`${nat.E5.median.toFixed(1)}p\` | \`${nat.E5.low.toFixed(1)}p\` | \`${nat.E5.high.toFixed(1)}p\` | \`${nat.E5.spread.toFixed(1)}p\` | \`£${nat.E5.tank55.toFixed(2)}\` | \`${nat.E5.delta30d}p\` | \`${nat.E5.n.toLocaleString()}\` |
| **Premium Diesel (B7P)** | \`${nat.B7P.avg.toFixed(1)}p\` | \`${nat.B7P.median.toFixed(1)}p\` | \`${nat.B7P.low.toFixed(1)}p\` | \`${nat.B7P.high.toFixed(1)}p\` | \`${nat.B7P.spread.toFixed(1)}p\` | \`£${nat.B7P.tank55.toFixed(2)}\` | \`${nat.B7P.delta30d}p\` | \`${nat.B7P.n.toLocaleString()}\` |

### Tax Breakdown on Average \`${e10.toFixed(1)}p/L\` E10 (\`55L = £${nat.E10.tank55.toFixed(2)}\`)

| Component | Per Litre | 55L Tank | Share |
|---|---:|---:|---:|
| Crude oil, refining, E10 bioethanol, delivery &amp; retailer margin | \`${fuelMargin.toFixed(2)}p\` | \`£${(fuelMargin * 0.55).toFixed(2)}\` | \`${fuelPct.toFixed(1)}%\` |
| Flat HMRC Fuel Duty *(5p cut extended until 30 Jun 2027)* | \`${DUTY_PPL.toFixed(2)}p\` | \`£${(DUTY_PPL * 0.55).toFixed(2)}\` | \`${dutyPct.toFixed(1)}%\` |
| 20% VAT *(includes \`${vatOnDuty.toFixed(2)}p/L\` / \`£${(vatOnDuty * 0.55).toFixed(2)}\` charged ON Fuel Duty)* | \`${vatTotal.toFixed(2)}p\` | \`£${(vatTotal * 0.55).toFixed(2)}\` | \`${vatPct.toFixed(1)}%\` |
| **Total Tax to HMRC** | **\`${totalTax.toFixed(2)}p\`** | **\`£${(totalTax * 0.55).toFixed(2)}\`** | **\`${taxPct.toFixed(1)}%\`** |

### Segments &amp; Live Momentum
- **Supermarkets (\`${seg.supermarket.nE10.toLocaleString()}\` sites):** \`${seg.supermarket.e10.toFixed(1)}p/L\` E10 (\`£${seg.supermarket.tank55E10.toFixed(2)}\` / 55L)
- **Branded (\`${seg.branded.nE10.toLocaleString()}\` sites):** \`${seg.branded.e10.toFixed(1)}p/L\` E10 (\`£${seg.branded.tank55E10.toFixed(2)}\` / 55L) — \`${gapP}p/L\` (\`£${gapTank}\`) difference vs supermarkets
- **Motorway Services (\`${seg.motorway.nE10}\` sites):** \`${seg.motorway.e10.toFixed(1)}p/L\` E10 (\`+${seg.motorway.premiumE10Ppl.toFixed(1)}p/L\` / \`+£${seg.motorway.premiumE10Tank55.toFixed(2)}\` per 55L vs UK average)
- **Past 24h Updates:** \`${mom.last24h.priceChanges}\` official changes (\`${mom.last24h.priceDown}\` cuts vs \`${mom.last24h.priceUp}\` rises)
- **Past 7d Updates:** \`${mom.last7d.priceChanges.toLocaleString()}\` official changes

---

## UK Nations

| Nation | Total Sites | E10 Avg | B7 Diesel Avg | E5 Avg | E10 Low | 55L E10 |
|---|---:|---:|---:|---:|---:|---:|
${nationsRows}

## English Regions

| Region | Total Sites | E10 Avg | B7 Diesel Avg | E5 Avg | E10 Low | 55L E10 |
|---|---:|---:|---:|---:|---:|---:|
${regionRows}

## All Tracked Brands (Sorted by E10 Average)

| Brand | Type | E10 Fresh | E10 Avg | B7 Avg | E5 Avg | 55L E10 |
|---|---|---:|---:|---:|---:|---:|
${brandRows}

---

## Repository Structure

\`\`\`text
data/
  latest.json                            # Latest full public JSON snapshot (auto-updated daily)
  uk-fuel-summary-latest.csv             # National averages, segments, tax breakdown & momentum
  uk-fuel-nations-latest.csv             # 4 UK nations
  uk-fuel-regions-latest.csv             # 9 English regions
  uk-fuel-brands-latest.csv              # All tracked UK brands (supermarket/member flags)
  uk-fuel-history-daily.csv              # Cumulative daily UK fuel price time series (never overwritten)
assets/
  hero-banner.svg                        # Auto-updated daily SVG hero banner (live date & KPIs)
  social-preview-1280x640.png            # Evergreen GitHub social preview PNG (for link shares)
  uk-fuel-tax-breakdown-chart.svg        # Auto-updated daily SVG chart
  uk-fuel-map-preview.png                # Live interactive map screenshot
datapackage.json                         # Frictionless Data Package schema for all 5 CSVs
scripts/
  update_snapshot.mjs                    # Daily GitHub Actions updater (zero dependencies)
examples/
  fetch_uk_fuel_stats.py                 # Zero-dependency Python live fetcher
  fetch_uk_fuel_stats.mjs                # Zero-dependency Node 18+ live fetcher
\`\`\`

## Quick Start — Live API (No Key Required)

\`\`\`bash
curl https://ukfuelprices.uk/api/press-summary
\`\`\`

\`\`\`bash
# Python (stdlib only)
python3 examples/fetch_uk_fuel_stats.py

# Node.js 18+
node examples/fetch_uk_fuel_stats.mjs
\`\`\`

<p align="center">
  <img src="assets/uk-fuel-map-preview.png" alt="Live UK Fuel Prices Map on UKFuelPrices.uk" width="100%" />
</p>

## Attribution &amp; Licence

Contains public sector information licensed under the **Open Government Licence v3.0** (GOV.UK Fuel Finder dataset). Compilation, updater script, and example scripts are MIT-licensed — see [LICENSE](LICENSE).

*Maintained independently by [UKFuelPrices.uk](https://ukfuelprices.uk/). Not affiliated with or endorsed by GOV.UK, HMRC, or the Competition and Markets Authority (CMA).*
`;

fs.writeFileSync(path.join(root, 'README.md'), readme, 'utf8');
console.log(`OK updated for ${day} (E10 ${e10.toFixed(1)}p, ${d.networkHealth.totalActive} stations)`);
