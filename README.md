<p align="center">
  <img src="assets/hero-banner.svg" alt="UK Fuel Price Stats &amp; CSVs — UKFuelPrices.uk" width="100%" />
</p>

<h1 align="center">UK Fuel Price Stats &amp; Open Data (Auto-Updated Daily)</h1>

<p align="center">
  <a href="https://ukfuelprices.uk/"><img src="https://img.shields.io/badge/Live%20Map-UKFuelPrices.uk-2563EB?style=flat-square" alt="Live Map" /></a>
  <img src="https://img.shields.io/badge/Stations-8%2C167%20Active-059669?style=flat-square" alt="Active Stations" />
  <img src="https://img.shields.io/badge/Auto%20Update-Daily%2008%3A05%20UTC-0D9488?style=flat-square" alt="Daily Auto Update" />
  <img src="https://img.shields.io/badge/Data%20Licence-OGL%20v3.0-0F172A?style=flat-square" alt="OGL v3.0" />
  <img src="https://img.shields.io/badge/Updated-2026--12--31-F59E0B?style=flat-square" alt="Last Updated 2026-12-31" />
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

## Visual Breakdown (31 December 2026)

<p align="center">
  <img src="assets/uk-fuel-tax-breakdown-chart.svg" alt="UK E10 Petrol Breakdown and Brand Averages" width="100%" />
</p>

---

## UK Headline Averages (31 December 2026)

*Source timestamp: `2026-12-31T08:50:29.055Z` · `8,167` active stations tracked · Refreshed daily by GitHub Actions*

| Fuel Grade | Avg (p/L) | Median | Low (p/L) | High (p/L) | Spread | 55L Tank | 30-Day Δ | Fresh Sites |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Petrol (E10)** | `147.0p` | `146.9p` | `131.9p` | `182.0p` | `50.1p` | `£80.85` | `-7.2p` | `5,602` |
| **Diesel (B7)** | `178.3p` | `177.9p` | `144.9p` | `224.0p` | `79.1p` | `£98.07` | `-9.1p` | `6,764` |
| **Super Unleaded (E5)** | `164.6p` | `163.9p` | `141.9p` | `201.9p` | `60.0p` | `£90.53` | `-8.5p` | `3,453` |
| **Premium Diesel (B7P)** | `198.3p` | `199.9p` | `159.9p` | `226.9p` | `67.0p` | `£109.07` | `-9p` | `3,355` |

### Tax Breakdown on Average `147.0p/L` E10 (`55L = £80.85`)

| Component | Per Litre | 55L Tank | Share |
|---|---:|---:|---:|
| Crude oil, refining, E10 bioethanol, delivery &amp; retailer margin | `69.55p` | `£38.25` | `47.3%` |
| Flat HMRC Fuel Duty *(5p cut extended until 30 Jun 2027)* | `52.95p` | `£29.12` | `36.0%` |
| 20% VAT *(includes `10.59p/L` / `£5.82` charged ON Fuel Duty)* | `24.50p` | `£13.48` | `16.7%` |
| **Total Tax to HMRC** | **`77.45p`** | **`£42.60`** | **`52.7%`** |

### Segments &amp; Live Momentum
- **Supermarkets (`1,238` sites):** `146.5p/L` E10 (`£80.58` / 55L)
- **Branded (`4,295` sites):** `146.7p/L` E10 (`£80.68` / 55L) — `0.2p/L` (`£0.11`) difference vs supermarkets
- **Motorway Services (`69` sites):** `170.0p/L` E10 (`+23.0p/L` / `+£12.65` per 55L vs UK average)
- **Past 24h Updates:** `3021` official changes (`2745` cuts vs `245` rises)
- **Past 7d Updates:** `8,574` official changes

---

## UK Nations

| Nation | Total Sites | E10 Avg | B7 Diesel Avg | E5 Avg | E10 Low | 55L E10 |
|---|---:|---:|---:|---:|---:|---:|
| [Northern Ireland](https://ukfuelprices.uk/northern-ireland/) | 596 | 138.3p | 166.6p | 147.2p | 131.9p | £76.07 |
| [Wales](https://ukfuelprices.uk/wales/) | 469 | 146.2p | 177.6p | 163.4p | 138.9p | £80.41 |
| [England](https://ukfuelprices.uk/england/) | 6288 | 147.4p | 179.0p | 165.3p | 135.9p | £81.07 |
| [Scotland](https://ukfuelprices.uk/scotland/) | 814 | 148.0p | 179.3p | 165.4p | 136.9p | £81.40 |

## English Regions

| Region | Total Sites | E10 Avg | B7 Diesel Avg | E5 Avg | E10 Low | 55L E10 |
|---|---:|---:|---:|---:|---:|---:|
| [North East](https://ukfuelprices.uk/region/north-east/) | 306 | 144.3p | 176.6p | 162.5p | 139.7p | £79.37 |
| [Yorkshire and the Humber](https://ukfuelprices.uk/region/yorkshire-and-the-humber/) | 630 | 145.9p | 178.0p | 163.9p | 139.5p | £80.25 |
| [North West](https://ukfuelprices.uk/region/north-west/) | 878 | 146.5p | 178.8p | 164.4p | 137.9p | £80.58 |
| [West Midlands](https://ukfuelprices.uk/region/west-midlands/) | 667 | 147.5p | 178.4p | 166.0p | 136.9p | £81.13 |
| [South West](https://ukfuelprices.uk/region/south-west/) | 786 | 147.7p | 178.7p | 165.0p | 138.9p | £81.23 |
| [East Midlands](https://ukfuelprices.uk/region/east-midlands/) | 647 | 147.9p | 179.1p | 165.2p | 137.7p | £81.35 |
| [London](https://ukfuelprices.uk/region/london/) | 512 | 148.1p | 180.0p | 166.8p | 138.9p | £81.46 |
| [South East](https://ukfuelprices.uk/region/south-east/) | 1050 | 148.2p | 180.1p | 166.1p | 135.9p | £81.51 |
| [East of England](https://ukfuelprices.uk/region/east-of-england/) | 747 | 148.4p | 179.5p | 166.1p | 137.6p | £81.62 |

## All Tracked Brands (Sorted by E10 Average)

| Brand | Type | E10 Fresh | E10 Avg | B7 Avg | E5 Avg | 55L E10 |
|---|---|---:|---:|---:|---:|---:|
| [Go](https://ukfuelprices.uk/brand/go/) | Branded | 5 | 135.9p | 164.1p | 142.9p | £74.75 |
| [Nicholl Oils](https://ukfuelprices.uk/brand/nicholl-oils/) | Branded | 15 | 137.6p | 167.2p | — | £75.68 |
| [Maxol](https://ukfuelprices.uk/brand/maxol/) | Branded | 70 | 137.8p | 167.1p | 147.6p | £75.79 |
| [Circle K](https://ukfuelprices.uk/brand/circle-k/) | Branded | 19 | 138.4p | 165.7p | 147.9p | £76.12 |
| [Solo](https://ukfuelprices.uk/brand/solo/) | Branded | 12 | 138.5p | 165.4p | 150.6p | £76.18 |
| [Emo](https://ukfuelprices.uk/brand/emo/) | Branded | 11 | 138.6p | 166.9p | — | £76.23 |
| [Costco](https://ukfuelprices.uk/brand/costco/) | Members | 22 | 138.6p | 170.8p | 149.2p | £76.23 |
| [Tate Oil](https://ukfuelprices.uk/brand/tate-oil/) | Branded | 5 | 142.9p | 175.2p | 164.0p | £78.60 |
| [Morrisons](https://ukfuelprices.uk/brand/morrisons/) | Supermarket | 221 | 144.1p | 175.6p | 160.8p | £79.26 |
| [Texaco](https://ukfuelprices.uk/brand/texaco/) | Branded | 318 | 144.8p | 176.2p | 162.1p | £79.64 |
| [Co-op](https://ukfuelprices.uk/brand/co-op/) | Branded | 18 | 144.9p | 177.1p | 157.1p | £79.69 |
| [Spar](https://ukfuelprices.uk/brand/spar/) | Branded | 23 | 145.1p | 175.6p | 156.1p | £79.81 |
| [Jet](https://ukfuelprices.uk/brand/jet/) | Branded | 246 | 145.2p | 177.3p | 162.9p | £79.86 |
| [Sainsbury's](https://ukfuelprices.uk/brand/sainsbury-s/) | Supermarket | 222 | 145.2p | 177.3p | 157.2p | £79.86 |
| [Valero](https://ukfuelprices.uk/brand/valero/) | Branded | 122 | 145.4p | 176.7p | 164.2p | £79.97 |
| [Total](https://ukfuelprices.uk/brand/total/) | Branded | 25 | 145.9p | 177.4p | 165.2p | £80.25 |
| [Essar](https://ukfuelprices.uk/brand/essar/) | Branded | 41 | 145.9p | 176.3p | 166.2p | £80.25 |
| [Harvest Energy](https://ukfuelprices.uk/brand/harvest-energy/) | Branded | 12 | 146.4p | 179.3p | 168.3p | £80.52 |
| [Applegreen](https://ukfuelprices.uk/brand/applegreen/) | Branded | 13 | 146.5p | 177.5p | 160.9p | £80.58 |
| [EG On The Move](https://ukfuelprices.uk/brand/eg-on-the-move/) | Branded | 158 | 146.5p | 179.2p | 166.3p | £80.58 |
| [Esso](https://ukfuelprices.uk/brand/esso/) | Branded | 917 | 146.6p | 178.3p | 164.0p | £80.63 |
| [Tesco](https://ukfuelprices.uk/brand/tesco/) | Supermarket | 248 | 146.8p | 178.3p | 157.6p | £80.74 |
| [Gulf](https://ukfuelprices.uk/brand/gulf/) | Branded | 218 | 147.1p | 178.6p | 165.3p | £80.91 |
| [Murco](https://ukfuelprices.uk/brand/murco/) | Branded | 121 | 147.3p | 178.2p | 165.9p | £81.02 |
| [Independent](https://ukfuelprices.uk/brand/independent/) | Branded | 273 | 147.7p | 177.6p | 162.0p | £81.23 |
| [Asda](https://ukfuelprices.uk/brand/asda/) | Supermarket | 552 | 148.1p | 180.0p | 169.4p | £81.46 |
| [Shell](https://ukfuelprices.uk/brand/shell/) | Branded | 700 | 148.4p | 180.2p | 170.0p | £81.62 |
| [BP](https://ukfuelprices.uk/brand/bp/) | Branded | 887 | 149.1p | 180.3p | 168.4p | £82.01 |
| [Pace](https://ukfuelprices.uk/brand/pace/) | Branded | 25 | 150.3p | 180.3p | 161.7p | £82.67 |
| [Gleaner](https://ukfuelprices.uk/brand/gleaner/) | Branded | 22 | 150.4p | 180.5p | 169.7p | £82.72 |
| [Highland Fuels](https://ukfuelprices.uk/brand/highland-fuels/) | Branded | 16 | 151.0p | 180.5p | 166.3p | £83.05 |
| [Central Convenience](https://ukfuelprices.uk/brand/central-convenience/) | Branded | 14 | 152.0p | 182.0p | 165.5p | £83.60 |
| [Welcome Break](https://ukfuelprices.uk/brand/welcome-break/) | Branded | 13 | 152.4p | 182.8p | 164.4p | £83.82 |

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
