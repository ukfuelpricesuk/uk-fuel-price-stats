"""Fetch live UK petrol & diesel summary stats from UKFuelPrices.uk (no API key needed)."""

import json
import urllib.request

URL = "https://ukfuelprices.uk/api/press-summary"


def main():
    req = urllib.request.Request(URL, headers={"User-Agent": "uk-fuel-price-stats-example/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    nat = data["national"]
    print(f"UK Fuel Prices Snapshot — {data['day']} ({data['networkHealth']['totalActive']} active stations)")
    print(f"Source: {data['source']} via https://ukfuelprices.uk/")
    print()
    for code, label in [("E10", "Petrol (E10)"), ("B7S", "Diesel (B7)"), ("E5", "Super (E5)"), ("B7P", "Premium Diesel")]:
        g = nat[code]
        print(f"  {label:<16} avg {g['avg']:.1f}p/L | low {g['low']:.1f}p | high {g['high']:.1f}p | 55L £{g['tank55']:.2f} | n={g['n']}")

    print()
    seg = data["segments"]
    print(f"  Supermarkets E10 : {seg['supermarket']['e10']:.1f}p/L (n={seg['supermarket']['nE10']})")
    print(f"  Branded E10      : {seg['branded']['e10']:.1f}p/L (n={seg['branded']['nE10']})")
    print(f"  Motorway E10     : {seg['motorway']['e10']:.1f}p/L (+£{seg['motorway']['premiumE10Tank55']:.2f} per 55L vs UK avg)")


if __name__ == "__main__":
    main()
