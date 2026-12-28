<p align="center">
  <img src="assets/hero-banner.svg" alt="UK Fuel Price Stats &amp; CSVs — UKFuelPrices.uk" width="100%" />
</p>

<h1 align="center">UK Fuel Price Stats &amp; Open Data (Auto-Updated Daily)</h1>

<p align="center">
  <a href="https://ukfuelprices.uk/"><img src="https://img.shields.io/badge/Live%20Map-UKFuelPrices.uk-2563EB?style=flat-square" alt="Live Map" /></a>
  <img src="https://img.shields.io/badge/Stations-8%2C167%20Active-059669?style=flat-square" alt="Active Stations" />
  <img src="https://img.shields.io/badge/Auto%20Update-Daily%2008%3A05%20UTC-0D9488?style=flat-square" alt="Daily Auto Update" />
  <img src="https://img.shields.io/badge/Data%20Licence-OGL%20v3.0-0F172A?style=flat-square" alt="OGL v3.0" />
  <img src="https://img.shields.io/badge/Updated-2026--12--28-F59E0B?style=flat-square" alt="Last Updated 2026-12-28" />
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

## Visual Breakdown (28 December 2026)

<p align="center">
  <img src="assets/uk-fuel-tax-breakdown-chart.svg" alt="UK E10 Petrol Breakdown and Brand Averages" width="100%" />
</p>

---

## UK Headline Averages (28 December 2026)

*Source timestamp: `2026-12-28T09:00:49.956Z` · `8,167` active stations tracked · Refreshed daily by GitHub Actions*

| Fuel Grade | Avg (p/L) | Median | Low (p/L) | High (p/L) | Spread | 55L Tank | 30-Day Δ | Fresh Sites |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Petrol (E10)** | `147.0p` | `146.9p` | `131.9p` | `186.9p` | `55.0p` | `£80.85` | `-9p` | `6,971` |
| **Diesel (B7)** | `178.8p` | `178.9p` | `144.9p` | `230.0p` | `85.1p` | `£98.34` | `-9.9p` | `7,346` |
| **Super Unleaded (E5)** | `164.8p` | `164.9p` | `139.9p` | `211.9p` | `72.0p` | `£90.64` | `-10.4p` | `4,318` |
| **Premium Diesel (B7P)** | `198.7p` | `199.9p` | `159.9p` | `220.9p` | `61.0p` | `£109.29` | `-9.5p` | `3,647` |

### Tax Breakdown on Average `147.0p/L` E10 (`55L = £80.85`)

| Component | Per Litre | 55L Tank | Share |
|---|---:|---:|---:|
| Crude oil, refining, E10 bioethanol, delivery &amp; retailer margin | `69.55p` | `£38.25` | `47.3%` |
| Flat HMRC Fuel Duty *(5p cut extended until 30 Jun 2027)* | `52.95p` | `£29.12` | `36.0%` |
| 20% VAT *(includes `10.59p/L` / `£5.82` charged ON Fuel Duty)* | `24.50p` | `£13.48` | `16.7%` |
| **Total Tax to HMRC** | **`77.45p`** | **`£42.60`** | **`52.7%`** |

### Segments &amp; Live Momentum
- **Supermarkets (`1,746` sites):** `146.1p/L` E10 (`£80.36` / 55L)
- **Branded (`5,117` sites):** `146.8p/L` E10 (`£80.74` / 55L) — `0.7p/L` (`£0.39`) difference vs supermarkets
- **Motorway Services (`108` sites):** `170.9p/L` E10 (`+23.9p/L` / `+£13.15` per 55L vs UK average)
- **Past 24h Updates:** `912` official changes (`516` cuts vs `396` rises)
- **Past 7d Updates:** `13,747` official changes

---

## UK Nations

| Nation | Total Sites | E10 Avg | B7 Diesel Avg | E5 Avg | E10 Low | 55L E10 |
|---|---:|---:|---:|---:|---:|---:|
| [Northern Ireland](https://ukfuelprices.uk/northern-ireland/) | 596 | 138.0p | 166.6p | 147.4p | 131.9p | £75.90 |
| [Wales](https://ukfuelprices.uk/wales/) | 469 | 146.1p | 178.0p | 163.0p | 138.9p | £80.36 |
| [England](https://ukfuelprices.uk/england/) | 6288 | 147.6p | 179.7p | 165.6p | 136.9p | £81.18 |
| [Scotland](https://ukfuelprices.uk/scotland/) | 814 | 147.9p | 179.8p | 165.2p | 137.7p | £81.35 |

## English Regions

| Region | Total Sites | E10 Avg | B7 Diesel Avg | E5 Avg | E10 Low | 55L E10 |
|---|---:|---:|---:|---:|---:|---:|
| [North East](https://ukfuelprices.uk/region/north-east/) | 306 | 144.1p | 177.2p | 162.3p | 139.6p | £79.26 |
| [Yorkshire and the Humber](https://ukfuelprices.uk/region/yorkshire-and-the-humber/) | 630 | 146.1p | 178.6p | 164.0p | 139.5p | £80.36 |
| [North West](https://ukfuelprices.uk/region/north-west/) | 878 | 146.6p | 179.4p | 164.3p | 137.9p | £80.63 |
| [East Midlands](https://ukfuelprices.uk/region/east-midlands/) | 647 | 147.9p | 179.7p | 165.6p | 138.6p | £81.35 |
| [West Midlands](https://ukfuelprices.uk/region/west-midlands/) | 667 | 148.0p | 179.2p | 165.8p | 136.9p | £81.40 |
| [South West](https://ukfuelprices.uk/region/south-west/) | 786 | 148.1p | 179.4p | 165.6p | 138.9p | £81.46 |
| [London](https://ukfuelprices.uk/region/london/) | 512 | 148.3p | 180.6p | 167.1p | 139.9p | £81.57 |
| [East of England](https://ukfuelprices.uk/region/east-of-england/) | 747 | 148.6p | 180.2p | 166.4p | 137.6p | £81.73 |
| [South East](https://ukfuelprices.uk/region/south-east/) | 1050 | 148.7p | 180.8p | 167.3p | 136.9p | £81.79 |

## All Tracked Brands (Sorted by E10 Average)

| Brand | Type | E10 Fresh | E10 Avg | B7 Avg | E5 Avg | 55L E10 |
|---|---|---:|---:|---:|---:|---:|
| [Go](https://ukfuelprices.uk/brand/go/) | Branded | 35 | 136.4p | 165.8p | 146.7p | £75.02 |
| [Nicholl Oils](https://ukfuelprices.uk/brand/nicholl-oils/) | Branded | 23 | 137.5p | 167.1p | 152.9p | £75.63 |
| [Maxol](https://ukfuelprices.uk/brand/maxol/) | Branded | 91 | 137.7p | 167.0p | 147.4p | £75.73 |
| [Solo](https://ukfuelprices.uk/brand/solo/) | Branded | 25 | 138.4p | 167.2p | 151.5p | £76.12 |
| [Emo](https://ukfuelprices.uk/brand/emo/) | Branded | 12 | 138.6p | 167.6p | — | £76.23 |
| [Costco](https://ukfuelprices.uk/brand/costco/) | Members | 23 | 138.9p | 171.0p | 149.2p | £76.40 |
| [Circle K](https://ukfuelprices.uk/brand/circle-k/) | Branded | 39 | 139.6p | 166.1p | 148.2p | £76.78 |
| [Tate Oil](https://ukfuelprices.uk/brand/tate-oil/) | Branded | 6 | 143.9p | 176.8p | 164.0p | £79.15 |
| [Morrisons](https://ukfuelprices.uk/brand/morrisons/) | Supermarket | 310 | 144.0p | 176.3p | 160.8p | £79.20 |
| [Texaco](https://ukfuelprices.uk/brand/texaco/) | Branded | 388 | 145.1p | 176.6p | 162.8p | £79.81 |
| [Spar](https://ukfuelprices.uk/brand/spar/) | Branded | 25 | 145.3p | 176.0p | 156.2p | £79.92 |
| [Jet](https://ukfuelprices.uk/brand/jet/) | Branded | 301 | 145.4p | 177.7p | 164.1p | £79.97 |
| [Sainsbury's](https://ukfuelprices.uk/brand/sainsbury-s/) | Supermarket | 273 | 145.4p | 177.7p | 157.4p | £79.97 |
| [Co-op](https://ukfuelprices.uk/brand/co-op/) | Branded | 21 | 145.4p | 177.4p | 158.1p | £79.97 |
| [Valero](https://ukfuelprices.uk/brand/valero/) | Branded | 172 | 145.7p | 177.3p | 165.1p | £80.13 |
| [Tesco](https://ukfuelprices.uk/brand/tesco/) | Supermarket | 496 | 145.9p | 178.7p | 156.5p | £80.25 |
| [Total](https://ukfuelprices.uk/brand/total/) | Branded | 31 | 146.0p | 178.8p | 165.9p | £80.30 |
| [Harvest Energy](https://ukfuelprices.uk/brand/harvest-energy/) | Branded | 13 | 146.1p | 179.7p | 168.4p | £80.36 |
| [Essar](https://ukfuelprices.uk/brand/essar/) | Branded | 44 | 146.2p | 177.0p | 165.9p | £80.41 |
| [Applegreen](https://ukfuelprices.uk/brand/applegreen/) | Branded | 13 | 146.5p | 177.5p | 160.9p | £80.58 |
| [Esso](https://ukfuelprices.uk/brand/esso/) | Branded | 1081 | 147.0p | 179.0p | 164.6p | £80.85 |
| [EG On The Move](https://ukfuelprices.uk/brand/eg-on-the-move/) | Branded | 154 | 147.1p | 180.7p | 166.8p | £80.91 |
| [Independent](https://ukfuelprices.uk/brand/independent/) | Branded | 330 | 147.5p | 177.6p | 162.6p | £81.13 |
| [Murco](https://ukfuelprices.uk/brand/murco/) | Branded | 141 | 147.6p | 178.9p | 167.5p | £81.18 |
| [Asda](https://ukfuelprices.uk/brand/asda/) | Supermarket | 672 | 147.7p | 180.5p | 169.1p | £81.23 |
| [Gulf](https://ukfuelprices.uk/brand/gulf/) | Branded | 257 | 147.8p | 179.8p | 166.2p | £81.29 |
| [Shell](https://ukfuelprices.uk/brand/shell/) | Branded | 825 | 148.7p | 180.9p | 170.8p | £81.79 |
| [BP](https://ukfuelprices.uk/brand/bp/) | Branded | 1021 | 149.4p | 181.0p | 169.2p | £82.17 |
| [Pace](https://ukfuelprices.uk/brand/pace/) | Branded | 28 | 149.5p | 180.1p | 165.9p | £82.23 |
| [Gleaner](https://ukfuelprices.uk/brand/gleaner/) | Branded | 23 | 151.1p | 181.3p | 170.7p | £83.11 |
| [Highland Fuels](https://ukfuelprices.uk/brand/highland-fuels/) | Branded | 18 | 151.1p | 180.3p | 171.5p | £83.11 |
| [Central Convenience](https://ukfuelprices.uk/brand/central-convenience/) | Branded | 17 | 151.8p | 182.2p | 165.4p | £83.49 |
| [Welcome Break](https://ukfuelprices.uk/brand/welcome-break/) | Branded | 38 | 165.8p | 182.8p | 177.8p | £91.19 |

---

## Repository Structure

```text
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
```

## Quick Start — Live API (No Key Required)

```bash
curl https://ukfuelprices.uk/api/press-summary
```

```bash
# Python (stdlib only)
python3 examples/fetch_uk_fuel_stats.py

# Node.js 18+
node examples/fetch_uk_fuel_stats.mjs
```

<p align="center">
  <img src="assets/uk-fuel-map-preview.png" alt="Live UK Fuel Prices Map on UKFuelPrices.uk" width="100%" />
</p>

## Attribution &amp; Licence

Contains public sector information licensed under the **Open Government Licence v3.0** (GOV.UK Fuel Finder dataset). Compilation, updater script, and example scripts are MIT-licensed — see [LICENSE](LICENSE).

*Maintained independently by [UKFuelPrices.uk](https://ukfuelprices.uk/). Not affiliated with or endorsed by GOV.UK, HMRC, or the Competition and Markets Authority (CMA).*
