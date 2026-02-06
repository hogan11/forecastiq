# ForecastIQ

**Lean Management Prediction Market Platform for Executive Meetings**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## What is ForecastIQ?

ForecastIQ brings prediction markets to monthly business reviews using Lean Management principles. It enables executives to create real-time, anonymous voting during meetings to capture true team sentiment on TTI (Target to Improve) metrics.

## Why Prediction Markets?

Traditional meetings suffer from:
- **Information asymmetry** — Leaders don't know true team sentiment
- **Hidden disagreement** — People don't speak up in groups
- **Vague targets** — No quantifiable confidence levels
- **No accountability** — Forecast accuracy is never measured

ForecastIQ solves these by making predictions visible, measurable, and anonymous.

## Key Features

### 🎯 In-Meeting Voting
- QR code voting (mobile-first, 5-minute windows)
- Real-time results displayed on screen
- Anonymous participation — reputation only, no monetary stakes

### 📊 Bowling Charts
- Visual tracking of predictions vs. actual results
- Accuracy scores over time
- Monthly/quarterly trend analysis

### 📋 A3 Problem Solving
- Auto-triggered when predictions miss by >10%
- Pre-filled from market data
- Structured root cause analysis

### 🔗 Integrations
- Microsoft Teams notifications
- Outlook/Google Calendar sync
- Notion export for documentation

## How It Works

```
┌─────────────────────────────────────────────────┐
│  24H BEFORE: Meeting owner prepares markets     │
├─────────────────────────────────────────────────┤
│  DURING MEETING:                               │
│  1. Present TTI metric                         │
│  2. Display QR code                            │
│  3. Team votes (2-5 minutes)                   │
│  4. Results displayed                          │
│  5. Data-backed discussion                     │
├─────────────────────────────────────────────────┤
│  IMMEDIATELY:                                  │
│  - A3 reports auto-generated if missed        │
│  - Bowling charts updated                      │
│  - Reputation scores adjusted                  │
└─────────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Next.js, TypeScript |
| Charts | Recharts |
| Styling | Tailwind CSS |
| Backend | SocialPredict (Go, open-source) |
| Auth | NextAuth.js (Teams SSO) |
| Integrations | Teams API, Calendar APIs |

## Project Structure

```
forecastiq/
├── PRD.md                    # Product Requirements Document
├── README.md                 # This file
├── pages/                    # Landing page prototypes
│   ├── index.html           # Home page
│   ├── features.html        # Features page
│   ├── how-it-works.html    # How it works
│   ├── pricing.html         # Pricing
│   └── demo.html            # Interactive demo
├── design/                   # UI/UX designs
│   ├── landing-page-design.png
│   ├── landing-page-variation-1.png
│   ├── landing-page-variation-2.png
│   └── landing-page-variation-3.png
└── src/                      # Application source (coming soon)
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- SocialPredict backend

### Installation

```bash
# Clone the repository
git clone https://github.com/hogan11/forecastiq.git
cd forecastiq

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev
```

## Roadmap

| Phase | Timeline | Features |
|-------|----------|----------|
| Phase 1 | Sprint 1-4 | MVP: React app, QR voting, bowling charts, Teams integration |
| Phase 2 | Sprint 5-6 | A3 reports, calendar sync, advanced analytics |
| Phase 3 | Sprint 7-8 | Notion export, AI root cause, reputation refinements |

## Contributing

This is an internal project. For questions or suggestions, contact the project owner.

## License

MIT License — see LICENSE file for details.

---

**Built with Lean Management principles and collective intelligence**
