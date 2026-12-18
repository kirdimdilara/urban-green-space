# GreenPulse GIS — Yeşil Alan Kaybı, Kişi Başına Yeşil Alan Oranı & Müdahale Portalı

Internal municipal geospatial decision-support system for **GMT 352** aligned with **UN SDG 13 (Climate Action)** and **SDG 11 (Sustainable Cities and Communities)**.
Pilot study area: **Türkiye** (Ankara, İstanbul, İzmir, Antalya, Konya, Bursa).

## Core Features
- **Staff-Only Login Gate:** No public/citizen reporting and no registration screen. Access is restricted to municipal engineers and officers (`@belediye.gov.tr` / `sicil-*`).
- **Climate-Induced Green Space Loss Map:** Every loss zone is symbolized by its verified root cause (`Drought & Heat Stress`, `Extreme Rainfall & Runoff`, `Climate-Linked Wildfire`, `Pest & Climate Stress`, `Remediation Action`).
- **Dual Basemaps:** Built-in layer switcher for **Satellite Imagery** (Esri World Imagery) and **Street Map** (OpenStreetMap).
- **Per-Capita Green Space Metrics:** Neighborhood-level green space area ($m^2$), population, and per-capita ratio ($m^2$/person) compared against the WHO minimum benchmark (9 $m^2$/person).
- **City Summary Table (`sehir_oranlari.html`):** Aggregates green space totals, population, average per-capita ratio, and deficit status across pilot cities.
- **Bilingual UI (TR/EN):** Instant language toggle across all pages.
- **Live Updates Panel (Left):** Real-time stream of verified field investigations and municipal remediation actions.

## Files Included
- `index.html` — Main GIS portal with staff-only login, TR/EN toggle, left live-updates feed, dual-basemap Türkiye map, cause-based symbol legend, and engineer investigation form.
- `sehir_oranlari.html` — City-level and neighborhood-level per-capita green space ratios table displaying city-level and neighborhood-level per-capita green space ratios.
- `tokens.css` — Design tokens (colors, typography, radii, shadows).
- `style.css` — Layout, responsive panels, map switcher, legend, tables, and live feed styling.
- `app.js` — Bilingual dictionary (TR/EN), municipal login logic, Leaflet map with Satellite/Street basemaps, cause-specific SVG/CSS symbols, live updates stream, and per-capita calculation engine.
- `README.md` — Project documentation.

## Demo Login
- **Email:** `muhendis@belediye.gov.tr`
- **Password:** `GreenPulse2026!`
