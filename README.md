<p align="center">
  <img src="assets/hero-banner.svg" alt="UK Fuel Price Stats &amp; CSVs — UKFuelPrices.uk" width="100%" />
</p>

<h1 align="center">UK Fuel Price Stats &amp; Open Data (Auto-Updated Daily)</h1>

<p align="center">
  <a href="https://ukfuelprices.uk/"><img src="https://img.shields.io/badge/Live%20Map-UKFuelPrices.uk-2563EB?style=flat-square" alt="Live Map" /></a>
  <img src="https://img.shields.io/badge/Stations-8%2C166%20Active-059669?style=flat-square" alt="Active Stations" />
  <img src="https://img.shields.io/badge/Auto%20Update-Daily%2008%3A05%20UTC-0D9488?style=flat-square" alt="Daily Auto Update" />
  <img src="https://img.shields.io/badge/Data%20Licence-OGL%20v3.0-0F172A?style=flat-square" alt="OGL v3.0" />
  <img src="https://img.shields.io/badge/Updated-2027--01--02-F59E0B?style=flat-square" alt="Last Updated 2027-01-02" />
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

## Visual Breakdown (2 January 2027)

<p align="center">
  <img src="assets/uk-fuel-tax-breakdown-chart.svg" alt="UK E10 Petrol Breakdown and Brand Averages" width="100%" />
</p>

---

## UK Headline Averages (2 January 2027)

*Source timestamp: `2027-01-02T08:40:39.358Z` · `8,166` active stations tracked · Refreshed daily by GitHub Actions*

| Fuel Grade | Avg (p/L) | Median | Low (p/L) | High (p/L) | Spread | 55L Tank | 30-Day Δ | Fresh Sites |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Petrol (E10)** | `146.6p` | `145.9p` | `131.9p` | `192.0p` | `60.1p` | `£80.63` | `-6.6p` | `4,843` |
| **Diesel (B7)** | `177.8p` | `177.9p` | `144.9p` | `224.0p` | `79.1p` | `£97.79` | `-8.8p` | `6,480` |
| **Super Unleaded (E5)** | `164.4p` | `163.9p` | `141.9p` | `201.9p` | `60.0p` | `£90.42` | `-7.7p` | `2,683` |
| **Premium Diesel (B7P)** | `197.3p` | `197.9p` | `157.9p` | `226.9p` | `69.0p` | `£108.52` | `-9.4p` | `2,378` |

### Tax Breakdown on Average `146.6p/L` E10 (`55L = £80.63`)

| Component | Per Litre | 55L Tank | Share |
|---|---:|---:|---:|
| Crude oil, refining, E10 bioethanol, delivery &amp; retailer margin | `69.22p` | `£38.07` | `47.2%` |
| Flat HMRC Fuel Duty *(5p cut extended until 30 Jun 2027)* | `52.95p` | `£29.12` | `36.1%` |
| 20% VAT *(includes `10.59p/L` / `£5.82` charged ON Fuel Duty)* | `24.43p` | `£13.44` | `16.7%` |
| **Total Tax to HMRC** | **`77.38p`** | **`£42.56`** | **`52.8%`** |

### Segments &amp; Live Momentum
- **Supermarkets (`1,279` sites):** `146.0p/L` E10 (`£80.30` / 55L)
- **Branded (`3,507` sites):** `146.5p/L` E10 (`£80.58` / 55L) — `0.5p/L` (`£0.28`) difference vs supermarkets
- **Motorway Services (`57` sites):** `170.0p/L` E10 (`+23.4p/L` / `+£12.87` per 55L vs UK average)
- **Past 24h Updates:** `1197` official changes (`1073` cuts vs `122` rises)
- **Past 7d Updates:** `12,827` official changes

---

## UK Nations

| Nation | Total Sites | E10 Avg | B7 Diesel Avg | E5 Avg | E10 Low | 55L E10 |
|---|---:|---:|---:|---:|---:|---:|
| [Northern Ireland](https://ukfuelprices.uk/northern-ireland/) | 596 | 138.3p | 166.4p | 146.9p | 131.9p | £76.07 |
| [Wales](https://ukfuelprices.uk/wales/) | 469 | 146.2p | 177.2p | 163.9p | 138.9p | £80.41 |
| [England](https://ukfuelprices.uk/england/) | 6287 | 147.0p | 178.4p | 165.2p | 135.7p | £80.85 |
| [Scotland](https://ukfuelprices.uk/scotland/) | 814 | 147.8p | 178.8p | 164.9p | 136.9p | £81.29 |

## English Regions

| Region | Total Sites | E10 Avg | B7 Diesel Avg | E5 Avg | E10 Low | 55L E10 |
|---|---:|---:|---:|---:|---:|---:|
| [North East](https://ukfuelprices.uk/region/north-east/) | 306 | 144.0p | 175.9p | 162.1p | 138.9p | £79.20 |
| [Yorkshire and the Humber](https://ukfuelprices.uk/region/yorkshire-and-the-humber/) | 630 | 145.6p | 177.5p | 164.1p | 139.5p | £80.08 |
| [North West](https://ukfuelprices.uk/region/north-west/) | 878 | 146.1p | 178.1p | 164.8p | 137.7p | £80.36 |
| [West Midlands](https://ukfuelprices.uk/region/west-midlands/) | 667 | 147.1p | 177.8p | 166.1p | 136.9p | £80.91 |
| [South West](https://ukfuelprices.uk/region/south-west/) | 787 | 147.2p | 178.0p | 164.6p | 138.5p | £80.96 |
| [East Midlands](https://ukfuelprices.uk/region/east-midlands/) | 645 | 147.5p | 178.6p | 165.6p | 137.7p | £81.13 |
| [London](https://ukfuelprices.uk/region/london/) | 512 | 147.7p | 179.5p | 166.2p | 138.9p | £81.23 |
| [South East](https://ukfuelprices.uk/region/south-east/) | 1050 | 147.7p | 179.4p | 165.5p | 135.9p | £81.23 |
| [East of England](https://ukfuelprices.uk/region/east-of-england/) | 747 | 148.1p | 178.9p | 166.0p | 135.7p | £81.46 |

## All Tracked Brands (Sorted by E10 Average)

| Brand | Type | E10 Fresh | E10 Avg | B7 Avg | E5 Avg | 55L E10 |
|---|---|---:|---:|---:|---:|---:|
| [Go](https://ukfuelprices.uk/brand/go/) | Branded | 2 | 135.4p | 163.9p | 142.9p | £74.47 |
| [Nicholl Oils](https://ukfuelprices.uk/brand/nicholl-oils/) | Branded | 9 | 137.8p | 167.6p | — | £75.79 |
| [Maxol](https://ukfuelprices.uk/brand/maxol/) | Branded | 64 | 137.8p | 167.1p | 147.4p | £75.79 |
| [Circle K](https://ukfuelprices.uk/brand/circle-k/) | Branded | 13 | 138.5p | 165.2p | 148.9p | £76.18 |
| [Costco](https://ukfuelprices.uk/brand/costco/) | Members | 23 | 138.6p | 170.5p | 147.1p | £76.23 |
| [Emo](https://ukfuelprices.uk/brand/emo/) | Branded | 6 | 139.2p | 167.9p | — | £76.56 |
| [Solo](https://ukfuelprices.uk/brand/solo/) | Branded | 8 | 139.5p | 166.1p | 151.4p | £76.72 |
| [Tate Oil](https://ukfuelprices.uk/brand/tate-oil/) | Branded | 4 | 143.7p | 176.5p | — | £79.04 |
| [Morrisons](https://ukfuelprices.uk/brand/morrisons/) | Supermarket | 226 | 143.8p | 175.3p | — | £79.09 |
| [Texaco](https://ukfuelprices.uk/brand/texaco/) | Branded | 268 | 144.6p | 175.7p | 161.4p | £79.53 |
| [Co-op](https://ukfuelprices.uk/brand/co-op/) | Branded | 11 | 144.6p | 176.6p | 157.2p | £79.53 |
| [Jet](https://ukfuelprices.uk/brand/jet/) | Branded | 192 | 144.9p | 176.7p | 161.8p | £79.69 |
| [Sainsbury's](https://ukfuelprices.uk/brand/sainsbury-s/) | Supermarket | 228 | 144.9p | 176.7p | 156.9p | £79.69 |
| [Valero](https://ukfuelprices.uk/brand/valero/) | Branded | 112 | 145.1p | 176.2p | 164.0p | £79.81 |
| [Spar](https://ukfuelprices.uk/brand/spar/) | Branded | 21 | 145.2p | 175.7p | 156.7p | £79.86 |
| [Total](https://ukfuelprices.uk/brand/total/) | Branded | 22 | 146.0p | 177.7p | 166.1p | £80.30 |
| [Essar](https://ukfuelprices.uk/brand/essar/) | Branded | 30 | 146.0p | 175.3p | 165.7p | £80.30 |
| [Esso](https://ukfuelprices.uk/brand/esso/) | Branded | 736 | 146.4p | 177.8p | 163.6p | £80.52 |
| [EG On The Move](https://ukfuelprices.uk/brand/eg-on-the-move/) | Branded | 142 | 146.4p | 179.0p | 166.1p | £80.52 |
| [Tesco](https://ukfuelprices.uk/brand/tesco/) | Supermarket | 223 | 146.7p | 177.6p | 157.4p | £80.68 |
| [Gulf](https://ukfuelprices.uk/brand/gulf/) | Branded | 172 | 146.9p | 178.1p | 165.1p | £80.80 |
| [Asda](https://ukfuelprices.uk/brand/asda/) | Supermarket | 607 | 147.2p | 178.6p | 168.0p | £80.96 |
| [Murco](https://ukfuelprices.uk/brand/murco/) | Branded | 93 | 147.4p | 177.8p | 165.2p | £81.07 |
| [Independent](https://ukfuelprices.uk/brand/independent/) | Branded | 216 | 147.6p | 177.3p | 161.3p | £81.18 |
| [Shell](https://ukfuelprices.uk/brand/shell/) | Branded | 622 | 148.1p | 179.6p | 169.0p | £81.46 |
| [Harvest Energy](https://ukfuelprices.uk/brand/harvest-energy/) | Branded | 4 | 148.7p | 178.4p | 175.9p | £81.79 |
| [BP](https://ukfuelprices.uk/brand/bp/) | Branded | 721 | 148.8p | 179.9p | 168.2p | £81.84 |
| [Pace](https://ukfuelprices.uk/brand/pace/) | Branded | 18 | 150.1p | 180.2p | 160.9p | £82.56 |
| [Gleaner](https://ukfuelprices.uk/brand/gleaner/) | Branded | 19 | 150.3p | 180.1p | 169.7p | £82.67 |
| [Central Convenience](https://ukfuelprices.uk/brand/central-convenience/) | Branded | 10 | 151.2p | 181.5p | 164.3p | £83.16 |
| [Highland Fuels](https://ukfuelprices.uk/brand/highland-fuels/) | Branded | 12 | 151.7p | 180.0p | 161.6p | £83.44 |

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
