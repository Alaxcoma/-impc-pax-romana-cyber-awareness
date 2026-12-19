# Cybersecurity Awareness for IMPC PAX ROMANA

A responsive, single-page Next.js educational website for a public-facing cybersecurity awareness campaign. The site covers phishing and online scams, mobile money fraud and WhatsApp impersonation, and password security and personal information.

## Stack
- Next.js 14 (App Router)
- React 18 + TypeScript
- Plain CSS (custom responsive design system)
- Lucide React icons

## Run locally

Requirements: Node.js 18.17 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Content and statistics

The Ghana statistics are sourced from the Cyber Security Authority (CSA) Annual Report 2024:
- 15,146 contacts received through the reporting points of contact in 2024.
- 2,751 were categorised as actual incidents.
- GHS 23,334,662 in reported financial losses associated with cybercrime incidents.
- Online fraud represented 44% of the reported incident-category breakdown.

The Africa statistic is from INTERPOL's 2025 Africa Cyberthreat Assessment: cybercrime accounted for more than 30% of all reported crime in Western and Eastern Africa, according to the countries surveyed. This is a regional finding, not a Ghana-only statistic.

Sources:
- https://www.csa.gov.gh/resources/Annual%20Report%202024.pdf
- https://www.interpol.int/News-and-Events/News/2025/New-INTERPOL-report-warns-of-sharp-rise-in-cybercrime-in-Africa

Statistics are labelled by source and reporting year. They should not be interpreted as a complete count of all cybercrime incidents or as current-year totals.

## Design notes
- Responsive layout for desktop, tablet and mobile.
- Custom CSS illustrations are included for all three educational topics; no third-party image service is required for those visuals.
- No forms, trackers, analytics, login, or collection of personal information are included.
- Google Fonts are loaded remotely. For fully offline use, replace the font import in `app/globals.css` with locally hosted font files.
