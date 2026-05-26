# Mane Group — Digital Ecosystem

A high-end, scalable digital ecosystem for **Mane Group**, a mobility and logistics company operating across Nigeria.

## Structure

- **Mane Logistics** (public website) — Car hire, fleet marketplace, fleet tracking
- **Mane Delivery** (web app) — On-demand parcel and goods delivery with live tracking

Design: premium, trust-driven, black/white/gold. Tailored for the Nigerian market.

## Contents

### Mane Logistics (Website)

| Page | Description |
|------|-------------|
| [index.html](index.html) | Homepage — hero, How It Works (hire / owner / business), services overview, coverage, trust |
| [services.html](services.html) | Car hire services, fleet options (Sedans, SUVs, Luxury, Coaster, Hummer buses, Toyota Hiace buses), security services |
| [register-car.html](register-car.html) | Car registration portal for owners (details, documents, driver option) |
| [book-car.html](book-car.html) | Car hiring flow — city, car type, duration, add-ons, estimated price |
| [book-confirmation.html](book-confirmation.html) | Post-booking — assigned driver, car details, live tracking placeholder |
| [fleet-owner.html](fleet-owner.html) | Owner dashboard — map, vehicle status, earnings, booking history |
| [fleet-admin.html](fleet-admin.html) | Mane admin — all cars on map, active trips, approve/reject vehicles, revenue, deploy security |

### Mane Delivery (Web App)

| Page | Description |
|------|-------------|
| [delivery/index.html](delivery/index.html) | Customer — pickup/delivery location, type (Bike/Car/Van), estimated price, request rider |
| [delivery/track.html](delivery/track.html) | Live tracking — rider info, ETA, map placeholder, call/chat |
| [delivery/rider.html](delivery/rider.html) | Rider app — receive requests, accept/decline, map, Mark Picked Up / Mark Delivered |
| [delivery/admin.html](delivery/admin.html) | Delivery admin — active riders, deliveries, failed/cancelled, earnings per rider |

## Coverage (stated on site)

- **Mane Logistics**: Lagos, Abuja, Port Harcourt, Ibadan, Benin, Uyo, Calabar, Enugu, Owerri.
- **Mane Delivery**: Akwa Ibom only (Uyo, Eket, Ikot Ekpene, Oron, and across the state).

## Tech notes

- **Stack**: Static HTML + [Tailwind CSS](https://tailwindcss.com) (CDN) + vanilla JS. No build step.
- **Maps**: [Leaflet](https://leafletjs.com) + OpenStreetMap — real maps on all tracking/dashboard pages. No API key required. For production you can swap to Google Maps (tracking, routing) if needed.
- **Payments**: [Paystack](https://paystack.com) inline popup — car hire (book-confirmation) and delivery (track) both have “Pay now” with card/bank/USSD. **Set your key** in `js/paystack-config.js`: replace `pk_test_xxxxxxxx` with your Paystack public key from [dashboard.paystack.com](https://dashboard.paystack.com).
- **Car hire rates**: Live/launch-ready pricing in `js/car-hire-rates.js`. Rates **vary by city** (Lagos, Abuja, PH, Ibadan, etc.), car type (standard/SUV/luxury/bus), duration (4h/8h/24h), within-state vs out-of-state, plus security/bouncer add-ons. **Overtime** is ₦5,000/hour (configurable). Edit `RATES_BY_CITY`, `CAR_MULTIPLIER`, `ADDONS`, `OVERTIME_PER_HOUR` for your launch.
- **Backend / real-time**: Not included. For production: Firebase or AWS + WebSockets for live GPS.

## Run locally

Open `index.html` in a browser, or use a local server:

```bash
cd mane-group
npx serve .
# or: python3 -m http.server 8000
```

Then visit `http://localhost:3000` (or `http://localhost:8000`).

## License

Proprietary — Mane Group.
