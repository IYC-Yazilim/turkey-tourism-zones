# Turkey Tourism Zones Dataset (`@iyc-yazilim/turkey-tourism-zones`)

Open-source JSON & TypeScript dataset of **Turkey's 81 provinces, 972 official U-ETDS districts, 58 airports (IATA), 53 intercity bus terminals, and neighbor tourism transfer corridors**.

Built and maintained by **[IYC Yazılım](https://iyc.com.tr/)** for the **[IYC TransferSistem](https://iyc.com.tr/transfersistem/)** VIP transfer, airport dispatch, and D2 U-ETDS operations platform.

---

## What's Included?

| File | Description |
| :--- | :--- |
| `data/zones.json` | Complete dataset of **1,528** geocoded tourism, airport, terminal, district & neighbor corridor zones |
| `data/provinces.json` | All **81 Turkish provinces** with U-ETDS plate codes, districts, airports, bus terminals & neighbor hubs |
| `data/airports.json` | **58 civil airports** across Turkey with IATA codes, coordinates & U-ETDS district codes |
| `data/bus-terminals.json` | **53 major intercity bus terminals** (otogar) used in Aegean, Mediterranean & Black Sea tourism transfers |

---

## Installation (Node.js / Bun / TypeScript)

```bash
npm install @iyc-yazilim/turkey-tourism-zones
# or
bun add @iyc-yazilim/turkey-tourism-zones
```

## Quick Usage

### TypeScript / JavaScript
```ts
import {
  getProvinces,
  getAirports,
  getZonesByCity,
  findNearestAirport,
} from '@iyc-yazilim/turkey-tourism-zones';

// All 81 Turkish provinces
console.log(getProvinces().length); // 81

// All airports in Turkey
const airports = getAirports();

// All zones in Antalya (airports, districts, terminals, corridors)
const antalyaZones = getZonesByCity('Antalya');

// Find nearest airport to a hotel coordinate (e.g. Belek, Antalya)
const nearest = findNearestAirport(36.8625, 31.0556);
console.log(nearest?.name, nearest?.distanceKm);
```

### Python (Direct JSON)
```python
import json, urllib.request

url = "https://raw.githubusercontent.com/IYC-Yazilim/turkey-tourism-zones/main/data/airports.json"
airports = json.loads(urllib.request.urlopen(url).read().decode("utf-8"))
print(len(airports), airports[0]["name"])
```

### PHP (Direct JSON)
```php
<?php
$airports = json_decode(
  file_get_contents('https://raw.githubusercontent.com/IYC-Yazilim/turkey-tourism-zones/main/data/airports.json'),
  true
);
echo count($airports) . " airports loaded.";
```

---

## Türkçe Özet

Bu açık kaynak veri seti; Türkiye'nin **81 ili, 972 resmi U-ETDS ilçesi, 58 havalimanı, 53 şehirlerarası otobüs terminali ve komşu turizm koridorlarını** (İzmir–Kuşadası, Antalya–Fethiye, Trabzon–Uzungöl/Ayder, İstanbul–Sapanca/Bursa vb.) koordinat ve U-ETDS kodlarıyla birlikte sunar.

- **VIP Transfer & D2 U-ETDS Yazılımı:** [IYC TransferSistem](https://iyc.com.tr/transfersistem/)
- **Otel & Turizm Web Siteleri:** [IYC Website](https://iyc.com.tr/website/)
- **Kurumsal Bulut Hosting:** [IYC Hosting](https://iyc.com.tr/hosting/)
- **SEO + GEO & Dijital Marka Yönetimi:** [IYC Dijital Marka](https://iyc.com.tr/dijital-pazarlama/)

---

## License

MIT © [IYC Yazılım](https://iyc.com.tr/)
