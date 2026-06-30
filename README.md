# Mane Group — Mobility Ecosystem

A premium digital ecosystem for **Mane Group** combining **logistics**, **car hire**, and a **car listing marketplace** across Nigeria.

Built on the existing static HTML/CSS/JS architecture — extended, not rebuilt. Dark theme (Syne + Plus Jakarta Sans), Paystack payments, Leaflet maps.

## Modules

| Module | Path | Features |
|--------|------|----------|
| **Logistics** | `logistics/` | Instant/scheduled booking, live tracking, proof of delivery, AI route preview, corporate accounts |
| **Car Hire** | `book-car.html`, `book-confirmation.html` | Hourly–monthly rental, chauffeur/self-drive, calendar availability, ID verification UI, digital inspection |
| **Marketplace** | `marketplace/` | Browse/sell, filters, verified badges, AI recommendations, favorites |

## User roles & dashboards

Sign in at `auth/login.html` (demo mode — pick a role, any password).

| Role | Dashboard |
|------|-----------|
| Customer | `dashboard/customer.html` |
| Car Owner | `dashboard/owner.html` |
| Rider / Driver | `dashboard/rider.html` |
| Fleet Manager | `dashboard/fleet-manager.html` |
| Agent / Broker | `dashboard/agent.html` |
| Administrator | `dashboard/admin.html` |

Legacy pages `fleet-owner.html` and `fleet-admin.html` remain linked from dashboards.

## Shared JavaScript

| File | Purpose |
|------|---------|
| `js/mane-app.js` | Auth session (localStorage), notifications, favorites, tabs, shell UI |
| `js/mane-data.js` | Mock listings & delivery pricing (replace with API) |
| `js/car-hire-rates.js` | Live car hire pricing |
| `js/maps.js` | Leaflet map helpers |
| `js/paystack.js` | Paystack inline payments |

## Production roadmap

The UI demonstrates full ecosystem flows. For production, connect:

- **Auth**: OAuth2 / JWT API with MFA and role-based access control
- **Database**: PostgreSQL or Supabase for users, bookings, listings, deliveries
- **Real-time**: WebSockets for live GPS and status updates
- **Notifications**: SendGrid (email), Termii/Twilio (SMS), WhatsApp Business API
- **AI routes**: Google Routes API or Mapbox Optimization API
- **Inspection**: S3/Cloudinary for 360° media + damage ML pipeline

## Run locally

```bash
cd mane-group
npx serve .
```

Open `http://localhost:3000` — start at `index.html`.

## Paystack

Set your public key in `js/paystack-config.js`.

## License

Proprietary — Mane Group.
