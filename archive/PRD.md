# Product Requirements Document (PRD)

## ForecastIQ: Lean-Prediction Market Platform

**Version:** 1.1 (Updated)  
**Date:** February 5, 2026  
**Status:** Draft  
**Audience:** Internal Development Team, Executive Stakeholders

---

## Executive Summary

ForecastIQ is a modern React application that brings prediction markets to monthly business reviews using Lean Management principles. The platform enables executives (CEO, COO, Program Managers) to create target-based predictions grounded in continuous improvement metrics, track progress through bowling charts, and generate A3 problem-solving reports when targets are missed.

**Core Value Proposition:**
Transform monthly business reviews from status updates into data-driven forecasting exercises where prediction accuracy is measured, learned from, and continuously improved — with real-time anonymous voting that captures true team sentiment.

**In-Meeting Workflow:**
Real-time QR code voting during meetings to capture team sentiment instantly, followed by immediate A3 triggers for missed targets.

---

## Problem Statement

Monthly business reviews often suffer from:
- **Vague targets** without quantifiable confidence levels
- **No accountability** for forecast accuracy
- **Reactive rather than predictive** culture
- **Missed learning opportunities** when targets aren't met
- **Disconnected metrics** that don't tell a cohesive story
- **Information asymmetry** where leaders don't know true team sentiment
- **Hidden disagreement** where participants don't speak up in group settings

ForecastIQ solves these by embedding real-time, anonymous prediction markets into the Lean management framework with a mobile-first approach.

---

## TTI vs. KPI Framework

| Type | Focus | Examples | Use in ForecastIQ |
|------|-------|----------|-------------------|
| **TTI (Target to Improve)** | Transformational metrics that change the business | Revenue growth %, new customer acquisition, market share, strategic initiatives | **Primary focus** — these are the predictions |
| **KPI (Key Performance Indicator)** | Operational metrics that manage the business | Daily active users, response time, defect rate | Secondary — for context, not predictions |

**ForecastIQ focuses primarily on TTI metrics** where strategic predictions matter most and team calibration is critical.

---

## Target Users

| Role | Primary Use Cases |
|------|------------------|
| **CEO/COO** | Create strategic predictions, review team accuracy, drive accountability |
| **Program Managers** | Project timelines, milestone predictions, organizational health forecasts |
| **Meeting Owner** | Pre-meeting prep, in-meeting QR code activation, post-meeting follow-up |
| **Executive Team** | Weekly standups, monthly reviews, quarterly planning |

---

## Meeting Types Supported

| Meeting Type | Frequency | Use Case |
|--------------|-----------|----------|
| **Monthly Business Reviews** | Monthly | Primary — deep-dive TTI predictions |
| **Weekly Leadership Standups** | Weekly | Quick pulse checks, near-term forecasts |

---

## Lean Management Framework Integration

### Monthly Business Review Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    MONTHLY BUSINESS REVIEW CYCLE                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  24 HOURS BEFORE MEETING:                                         │
│  ├── Meeting owner reviews materials                               │
│  ├── Identifies TTI metrics needing discussion                     │
│  ├── Pre-creates markets (hidden/pending)                        │
│  └── Notifies team of agenda items                               │
│                                                                   │
│  DURING MEETING:                                                  │
│  ├── Owner presents material on specific TTI metric                 │
│  ├── QR code displayed → unique URL per market                     │
│  ├── Participants scan with phones (mobile-first)                 │
│  ├── 5-minute prediction window opens                              │
│  ├── Anonymous voting (reputation only, no monetary stakes)         │
│  ├── Market closes → real-time results displayed                   │
│  └── Discussion continues with data-backed insights                 │
│                                                                   │
│  END OF MEETING:                                                  │
│  ├── All markets archived                                          │
│  ├── A3 reports auto-triggered IMMEDIATELY for missed targets      │
│  └── Reputation scores updated                                     │
│                                                                   │
│  POST-MEETING:                                                    │
│  ├── Follow-up items captured                                      │
│  ├── Bowling chart updated with new data points                    │
│  └── Calendar invites sent for next month's review                 │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Weekly Standup Flow (Abbreviated)

```
┌─────────────────────────────────────────────────────────────────┐
│                    WEEKLY LEADERSHIP STANDUP                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  DURING STANDUP:                                                  │
│  ├── Quick status update on active TTI metrics                    │
│  ├── Optional: Create ad-hoc market for immediate question        │
│  ├── QR code → quick 2-minute pulse check                         │
│  └── Immediate results inform discussion                          │
│                                                                   │
│  END OF STANDUP:                                                  │
│  ├── Brief summary of sentiment                                   │
│  └── Flag any concerning trends for deeper monthly review         │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Market Creation Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    MARKET CREATION WORKFLOW                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  SUGGESTION PHASE:                                               │
│  ├── Any participant can suggest a market topic                   │
│  ├── Submit proposed question with metric context                 │
│  └── Notification sent to meeting owner                           │
│                                                                   │
│  CONFIGURATION PHASE (Flexible Timing):                          │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │ OPTION A: PRESET WITH TIMER                                │   │
│  │ ├── Owner configures full market in advance                 │   │
│  │ ├── Set voting duration (e.g., 2/5/10 minutes)            │   │
│  │ ├── Market remains HIDDEN until activated                  │   │
│  │ └── Timer starts automatically when owner activates         │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │ OPTION B: OPEN CONFIGURATION IN MEETING                   │   │
│  │ ├── Owner creates market during meeting                    │   │
│  │ ├── Configure on the fly (question, metrics, timer)       │   │
│  │ └── Activates with one click when ready                   │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│  APPROVAL PHASE:                                                 │
│  ├── Meeting owner reviews suggestion                             │
│  ├── Approve, reject, or modify                                  │
│  └── If approved, market is queued for meeting                   │
│                                                                   │
│  ACTIVATION PHASE:                                                │
│  ├── Owner clicks "Go Live"                                       │
│  ├── Unique QR code generated                                      │
│  ├── Timer starts (countdown visible on screen)                   │
│  └── Market visible to all participants                          │
│                                                                   │
│  VOTING PHASE:                                                   │
│  ├── QR code displayed on screen                                  │
│  ├── Participants scan → mobile web page                          │
│  ├── Live countdown timer ("4:32 remaining")                     │
│  ├── Votes accumulate in real-time                                │
│  ├── Time expires → market closes automatically                  │
│  └── Results displayed immediately                                │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### QR Code & Mobile-First Experience

```
┌─────────────────────────────────────────────────────────────────┐
│                    QR CODE VOTING EXPERIENCE                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  IN MEETING:                                                     │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │                                                         │     │
│  │     ┌─────────────────────────────────────────┐         │     │
│  │     │                                         │         │     │
│  │     │          📱 SCAN TO VOTE                  │         │     │
│  │     │                                         │         │     │
│  │     │     ┌─────────────────────────┐          │         │     │
│  │     │     │   ████████  ████████   │          │         │     │
│  │     │     │   ████████  ████████   │          │         │     │
│  │     │     │   ████████  ████████   │          │         │     │
│  │     │     └─────────────────────────┘          │         │     │
│  │     │           [QR CODE DISPLAY]               │         │     │
│  │     │                                         │         │     │
│  │     │        forecastiq.app/vote/abc123        │         │     │
│  │     │                                         │         │     │
│  │     └─────────────────────────────────────────┘         │     │
│  │                                                         │     │
│  │           "Will revenue exceed $5.5M?"                  │     │
│  │              Time remaining: 4:32                      │     │
│  │                                                         │     │
│  └─────────────────────────────────────────────────────────┘     │
│                                                                   │
│  ON MOBILE (After Scan):                                          │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │  ForecastIQ  ☰                            🔔 3         │     │
│  ├─────────────────────────────────────────────────────────┤     │
│  │                                                         │     │
│  │  Will revenue exceed $5.5M in Q1?                        │     │
│  │                                                         │     │
│  │  ○ YES - I believe we will hit this target             │     │
│  │  ○ NO  - I don't think we'll make it                   │     │
│  │                                                         │     │
│  │  [Optional: Add brief rationale]                        │     │
│  │  ┌─────────────────────────────────────────────────┐   │     │
│  │  │                                                 │   │     │
│  │  └─────────────────────────────────────────────────┘   │     │
│  │                                                         │     │
│  │              [ SUBMIT VOTE ]                           │     │
│  │                                                         │     │
│  │  🔒 Your vote is anonymous                             │     │
│  └─────────────────────────────────────────────────────────┘     │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Privacy & Anonymity Model

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRIVACY & ANONYMITY MODEL                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ANONYMITY LEVELS:                                               │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │ FULL ANONYMITY (In-Meeting Voting)                        │   │
│  │ ├── Votes are completely anonymous                        │   │
│  │ ├── Only aggregate results shown                         │   │
│  │ ├── No record of individual votes                         │   │
│  │ └── Used for: Real-time meeting pulse checks              │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │ REPUTATION TRACKING (Post-Meeting)                       │   │
│  │ ├── Historical accuracy score per user                    │   │
│  │ ├── Leaderboard shows calibration over time               │   │
│  │ └── Individual votes NOT revealed                        │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │ OPT-IN IDENTIFICATION                                    │   │
│  │ ├── User can choose to reveal their vote                 │   │
│  │ ├── Enables: "I voted yes because..." discussions       │   │
│  │ └── Always voluntary                                     │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │ REPUTATION IS THE ONLY PRIZE                             │   │
│  │ ├── No monetary stakes                                   │   │
│  │ ├── No points/currency system                            │   │
│  │ └── Recognition for: Accuracy, calibration, wisdom        │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Bowling Chart Integration

**Visual Tracking:**
```
                    BOWLING CHART - Q1 2026 Predictions
    ┌─────────────────────────────────────────────────────────┐
    │                                                         │
    │    100% │                              ●───────● 95%    │
    │         │                         ●────┘               │
    │     80% │                    ●────┘                    │
    │         │               ●───┘                          │
    │     60% │          ●───┘                              │
    │         │     ●───┘                                   │
    │     40% │●───┘                                        │
    │         │                                             │
    │     20% │                                             │
    │         │                                             │
    │      0% │─────────────────────────────────────────────│
    │         Jan    Feb    Mar    Q1 Actual    Accuracy   │
    │                                                         │
    │    ─── Prediction   ●─── Actual   ─── Target (100%)   │
    │                                                         │
    │    Target: Revenue $5.5M     Actual: $5.8M (+5.5%)    │
    │    Prediction: 72%           Accuracy Score: 95/100   │
    │    Reputation: ⭐⭐⭐⭐⭐ (Top 10% this quarter)         │
    │                                                         │
    └─────────────────────────────────────────────────────────┘
```

### Timer Configuration UI

```
┌─────────────────────────────────────────────────────────────────┐
│                    MARKET TIMING CONFIGURATION                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                                                             │ │
│  │  📊 Market Configuration                                     │ │
│  │                                                             │ │
│  │  Question: "Will revenue exceed $5.5M in Q1?"              │ │
│  │  [Edit]                                                    │ │
│  │                                                             │ │
│  │  ┌─────────────────────────────────────────────────────┐   │ │
│  │  │ TIMING OPTIONS                                      │   │ │
│  │  │                                                     │   │ │
│  │  │  ● PRESET WITH TIMER (Prepare in advance)          │   │ │
│  │  │     ┌─────────────────────────────────────────┐    │   │ │
│  │  │     │ Voting Duration: [ 5 ▼ ] minutes         │    │   │ │
│  │  │     └─────────────────────────────────────────┘    │   │ │
│  │  │     Market visible: [ HIDDEN ▼ ]                 │   │ │
│  │  │     (Activates when you click "Go Live")         │   │ │
│  │  │                                                     │   │ │
│  │  │  ○ CREATE LIVE (Configure now)                    │   │ │
│  │  │     Configure and activate during meeting          │   │ │
│  │  │                                                     │   │ │
│  │  └─────────────────────────────────────────────────────┘   │ │
│  │                                                             │ │
│  │  ┌─────────────────────────────────────────────────────┐   │ │
│  │  │ PRESET TIMER OPTIONS                               │   │ │
│  │  │                                                     │   │ │
│  │  │  [2 min]  [5 min ▼]  [10 min]  [Custom: __ min]   │   │ │
│  │  │     Quick pulse  Standard   Deep dive    Flexible  │   │ │
│  │  │                                                     │   │ │
│  │  └─────────────────────────────────────────────────────┘   │ │
│  │                                                             │ │
│  │                    [ 💾 SAVE ]    [ ▶ GO LIVE ]            │ │
│  │                                                             │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### A3 Report Auto-Generation (Immediate Trigger)

```
┌─────────────────────────────────────────────────────────────────┐
│                    A3 PROBLEM SOLVING REPORT                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ⚠️  TRIGGERED IMMEDIATELY AFTER MEETING                        │
│                                                                   │
│  ─────────────────────────────────────────────────────────────   │
│                                                                   │
│  PROBLEM: Q1 Revenue target missed by $200K (96% of goal)        │
│                                                                   │
│  MARKET DETAILS:                                                 │
│  │ Question: "Will revenue exceed $5.5M?"                       │
│  │ Prediction: 72% confidence (YES)                             │
│  │ Actual: NO (came in at $5.3M)                               │
│  │ Accuracy Score: 72/100                                      │
│                                                                   │
│  ─────────────────────────────────────────────────────────────   │
│                                                                   │
│  BACKGROUND:                                                     │
│  Predicted 72% confidence during monthly review on [date]        │
│  Team sentiment was optimistic based on pipeline visibility      │
│  Actual results came in 3 weeks later at $5.3M                    │
│                                                                   │
│  CURRENT STATE:                                                  │
│  │ Q1 Revenue: $5.3M actual vs $5.5M target                    │
│  │ Gap: $200K (3.6% below target)                             │
│  │ Market Correct: NO                                         │
│                                                                   │
│  TARGET CONDITION:                                               │
│  │ Achieve prediction accuracy > 85% in Q2                     │
│  │ Improve calibration on revenue forecasts                    │
│                                                                   │
│  ROOT CAUSE ANALYSIS:                                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ What information did we miss or misinterpret?           │   │
│  │                                                         │   │
│  │ [Structured input or AI-assisted analysis]               │   │
│  │                                                         │   │
│  │ Key Factors Identified:                                 │   │
│  │ 1. [Factor 1]                                           │   │
│  │ 2. [Factor 2]                                           │   │
│  │ 3. [Factor 3]                                           │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  COUNTERMEASURES:                                               │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ # │ Countermeasure              │ Owner │ Due    │ Status │  │
│  │──┼─────────────────────────────┼───────┼────────┼────────│  │
│  │ 1 │ [Action item 1]             │       │        │   ⬜   │  │
│  │ 2 │ [Action item 2]             │       │        │   ⬜   │  │
│  │ 3 │ [Action item 3]             │       │        │   ⬜   │  │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  PLAN:                                                           │
│  │ Timeline: [Dates]                                           │
│  │ Checkpoints: [Review dates]                                 │
│                                                                   │
│  FOLLOW-UP:                                                      │
│  │ Review progress in: [Next monthly review]                    │
│  │ Success criteria: [What success looks like]                 │
│                                                                   │
│  ─────────────────────────────────────────────────────────────   │
│                                                                   │
│  [ EXPORT TO NOTION ]  [ SHARE WITH TEAM ]  [ ARCHIVE ]         │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Functional Requirements

### 1. Market Creation (Meeting Owner)

| ID | Requirement | Priority |
|----|-------------|----------|
| MRK-001 | Create binary prediction markets with Yes/No outcomes | P0 |
| MRK-002 | Set prediction duration (in-meeting, 24h, 7d, 30d) | P0 |
| MRK-003 | Attach TTI metric definitions to markets | P0 |
| MRK-004 | Define target thresholds (e.g., "Revenue > $5.5M") | P0 |
| MRK-005 | Add description and success criteria | P0 |
| MRK-006 | Generate unique QR code for each market | P0 |
| MRK-007 | **Timing Flexibility**: Preset markets with timer (configurable 2/5/10 min) | P0 |
| MRK-008 | **Timing Flexibility**: Create and configure markets live during meeting | P0 |
| MRK-009 | Preset markets remain hidden until "Go Live" is clicked | P0 |
| MRK-010 | Timer starts automatically when market goes live | P0 |
| MRK-011 | Extend timer option during voting | P1 |
| MRK-012 | Participant suggestion queue with approve/reject | P0 |
| MRK-013 | Clone previous period markets for recurring targets | P1 |
| MRK-014 | Template library for common TTI metrics | P2 |

### 2. QR Code & Mobile Voting

| ID | Requirement | Priority |
|----|-------------|----------|
| QR-001 | Generate unique URL per market | P0 |
| QR-002 | Display QR code on meeting screen | P0 |
| QR-003 | Mobile-optimized voting interface | P0 |
| QR-004 | Configurable voting duration (2/5/10 minutes or custom) | P0 |
| QR-005 | Timer starts when owner clicks "Go Live" | P0 |
| QR-006 | Live countdown timer visible on screen | P0 |
| QR-007 | Real-time vote accumulation displayed | P0 |
| QR-008 | Auto-close when timer expires | P0 |
| QR-009 | Extend timer option (if needed) | P1 |
| QR-010 | Handle multiple concurrent markets | P1 |
| QR-011 | Preset markets remain hidden until activated | P0 |
| QR-012 | Create and configure markets live during meeting | P0 |

### 3. Privacy & Reputation

| ID | Requirement | Priority |
|----|-------------|----------|
| PRV-001 | Full anonymity during voting | P0 |
| PRV-002 | No individual vote tracking | P0 |
| PRV-003 | Post-meeting reputation/accuracy scoring | P0 |
| PRV-004 | Anonymous leaderboard (calibration over time) | P1 |
| PRV-005 | Opt-in identity reveal for discussion | P2 |
| PRV-006 | Data export for compliance (no individual votes) | P1 |

### 4. Prediction Trading

| ID | Requirement | Priority |
|----|-------------|----------|
| TRD-001 | View all active markets with current prices | P0 |
| TRD-002 | Vote Yes/No on predictions | P0 |
| TRD-003 | Add optional rationale comment | P1 |
| TRD-004 | View historical accuracy score | P0 |
| TRD-005 | View calibration trends over time | P1 |
| TRD-006 | See team sentiment (aggregate only) | P0 |

### 5. Bowling Charts

| ID | Requirement | Priority |
|----|-------------|----------|
| BWL-001 | Visual bowling chart for each TTI metric | P0 |
| BWL-002 | Plot prediction line vs. actual results | P0 |
| BWL-003 | Show target (100%) reference line | P0 |
| BWL-004 | Monthly/quarterly toggle | P1 |
| BWL-005 | Accuracy score calculation per prediction | P0 |
| BWL-006 | Export as PNG/PDF | P1 |
| BWL-007 | Trend analysis (3-month rolling) | P2 |
| BWL-008 | Reputation score visualization | P1 |

### 6. A3 Report Generation

| ID | Requirement | Priority |
|----|-------------|----------|
| A3-001 | Auto-trigger IMMEDIATELY when prediction misses >10% | P0 |
| A3-002 | Pre-fill problem statement from market data | P0 |
| A3-003 | Structured sections (Background, Current State, Target) | P0 |
| A3-004 | Root cause analysis template | P1 |
| A3-005 | Countermeasure planning with ownership | P1 |
| A3-006 | Export to Notion/Doc | P1 |
| A3-007 | AI-assisted root cause suggestions | P2 |

### 7. Teams Integration

| ID | Requirement | Priority |
|----|-------------|----------|
| TMSG-001 | Send notification when new market created | P0 |
| TMSG-002 | Send reminder 1 hour before meeting | P0 |
| TMSG-003 | Notify when prediction is correct/incorrect | P0 |
| TMSG-004 | Post A3 report to channel IMMEDIATELY when triggered | P0 |
| TMSG-005 | Weekly digest of accuracy scores | P2 |

### 8. Calendar Integration

| ID | Requirement | Priority |
|----|-------------|----------|
| CAL-001 | Sync meeting schedule with Outlook/Google Calendar | P0 |
| CAL-002 | Auto-create calendar events for markets | P0 |
| CAL-003 | Reminder notifications | P1 |
| CAL-004 | Auto-schedule recurring monthly review meetings | P2 |

### 9. Executive Dashboard

| ID | Requirement | Priority |
|----|-------------|----------|
| DSH-001 | Overview of all active predictions | P0 |
| DSH-002 | Upcoming meeting schedule with markets | P0 |
| DSH-003 | Team accuracy/reputation leaderboard | P1 |
| DSH-004 | Market sentiment trends | P1 |
| DSH-005 | A3 reports queue (triggered) | P0 |
| DSH-006 | Bowling charts visualization | P0 |
| DSH-007 | Export metrics to PDF | P2 |

---

## Technical Architecture

### Frontend Stack

```
┌─────────────────────────────────────────────────────────────────┐
│                      REACT APPLICATION                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │
│  │   Next.js   │  │    TypeScript │  │   Tailwind  │               │
│  │   (App)     │  │             │  │   CSS       │               │
│  │   Mobile-First│ │             │  │             │               │
│  └─────────────┘  └─────────────┘  └─────────────┘               │
│                                                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │
│  │  Recharts   │  │   React     │  │   React     │               │
│  │  (Charts)   │  │   Query     │  │   Hook Form │               │
│  └─────────────┘  └─────────────┘  └─────────────┘               │
│                                                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │
│  │ MSAL React  │  │   Zustand   │  │  QRCode     │               │
│  │ (Teams Auth)│  │  (State)    │  │  Generator  │               │
│  └─────────────┘  └─────────────┘  └─────────────┘               │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Backend Integration

**SocialPredict Open Source Backend:**

| Component | Integration |
|-----------|-------------|
| Market Engine | SocialPredict Go API |
| User Management | SocialPredict Auth (SSO) |
| Prediction Storage | SocialPredict Database |
| Trading Logic | SocialPredict Market Maker |

**Architecture Diagram:**
```
┌─────────────────────────────────────────────────────────────────┐
│                     FORECASTIQ ARCHITECTURE                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│   ┌───────────────┐                                             │
│   │   REACT UI     │                                             │
│   │   (Next.js)    │                                             │
│   │ Mobile-First   │                                             │
│   └───────┬───────┘                                             │
│           │                                                     │
│   ┌───────▼───────┐     ┌──────────────┐                       │
│   │   API Gateway  │────►│  NextAuth.js │                       │
│   │   (REST/GraphQL)│     │  (Auth)      │                       │
│   └───────┬───────┘     └──────────────┘                       │
│           │                                                     │
│   ┌───────▼───────┐     ┌──────────────┐                       │
│   │   Backend     │────►│ SocialPredict │                       │
│   │   Services    │     │   API         │                       │
│   │  (Node.js)    │     │  (Go)         │                       │
│   └───────┬───────┘     └──────────────┘                       │
│           │                                                     │
│   ┌───────▼───────┐     ┌──────────────┐                       │
│   │  Integrations │     │   Database    │                       │
│   │  - Teams API  │     │  (PostgreSQL) │                       │
│   │  - Calendar   │     └──────────────┘                       │
│   │  - Notion     │                                             │
│   └───────────────┘                                             │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## User Stories

### Epic 1: Meeting Preparation

| ID | User Story | Points |
|----|------------|--------|
| US-001 | As a Meeting Owner, I can review materials 24h before meeting so I'm prepared | 3 |
| US-002 | As a Meeting Owner, I can create prediction markets in advance so they're ready for the meeting | 5 |
| US-003 | As a Participant, I can suggest market topics so I can influence meeting agenda | 2 |
| US-004 | As a Meeting Owner, I can approve/reject suggested markets so agenda stays focused | 2 |

### Epic 2: In-Meeting Voting

| ID | User Story | Points |
|----|------------|--------|
| US-005 | As a Meeting Owner, I can preset markets with timers in advance so they're ready when the meeting starts | 5 |
| US-005a | As a Meeting Owner, I can create markets on-the-fly during the meeting so I can react to discussion topics | 3 |
| US-005b | As a Meeting Owner, I can set custom voting durations (2/5/10 minutes) so it fits the meeting flow | 2 |
| US-006 | As a Meeting Owner, I can click "Go Live" to activate a market and start the timer so voting begins immediately | 3 |
| US-007 | As a Participant, I can scan QR code and see the countdown timer so I know how long I have to vote | 3 |
| US-007a | As a Participant, I can see real-time vote results during voting so I understand shifting sentiment | 2 |
| US-008 | As a Meeting Owner, I can see live results update as votes come in so discussion is data-informed | 3 |
| US-009 | As a Participant, I can vote without logging in so barriers are low | 3 |
| US-010 | As a Meeting Owner, I can extend the timer if needed so late joiners can participate | P1 |

### Epic 3: Privacy & Reputation

| ID | User Story | Points |
|----|------------|--------|
| US-010 | As a Voter, my individual vote is never revealed so I can be honest | P0 |
| US-011 | As a Participant, I can see my historical accuracy so I improve calibration | 3 |
| US-012 | As a Team Member, I can see the leaderboard so I benchmark my forecasting | 2 |
| US-013 | As a Voter, I can optionally reveal my vote so I can explain my reasoning | P2 |

### Epic 4: Bowling Charts & Analytics

| ID | User Story | Points |
|----|------------|--------|
| US-014 | As an Executive, I can view bowling charts so I can track prediction accuracy trends | 5 |
| US-015 | As a Manager, I can see my accuracy score so I can improve my forecasting | 3 |
| US-016 | As a Leader, I can export bowling charts for presentations | 2 |
| US-017 | As a Participant, I can see reputation trends so I track improvement | 2 |

### Epic 5: A3 Problem Solving

| ID | User Story | Points |
|----|------------|--------|
| US-018 | As a Manager, I receive an A3 report IMMEDIATELY when prediction misses >10% so I can act fast | 5 |
| US-019 | As a Problem Solver, I can use the A3 template so I structure my analysis properly | 3 |
| US-020 | As a Leader, I can export A3 reports to Notion so documentation is centralized | 2 |
| US-021 | As a Participant, I get AI suggestions for root causes so I speed up analysis | 3 |

### Epic 6: Integrations

| ID | User Story | Points |
|----|------------|--------|
| US-022 | As a Teams User, I receive notifications so I don't miss meetings | 3 |
| US-023 | As a Calendar User, I see prediction close dates so I plan ahead | 2 |
| US-024 | As a Dashboard User, I see all my predictions in one view so I stay informed | 5 |
| US-025 | As an Admin, I can configure Teams channels so notifications go to the right places | 2 |

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Prediction Accuracy | 80% average across all markets | Score at market settle |
| Adoption Rate | 90% of exec team participates in voting | Voting participation rate |
| Anonymity Trust | 95% of votes are honest (not herd-following) | Vote variance analysis |
| A3 Completion Rate | 100% of missed targets generate A3 | Auto-trigger tracking |
| Forecast Calibration | Brier Score < 0.25 | Weekly aggregation |
| Meeting Engagement | 80% scan QR code during meetings | Meeting participation |

---

## Phased Roadmap

### Phase 1: MVP (Sprint 1-4)
- React mobile-first app with SocialPredict backend
- QR code generation and display
- In-meeting anonymous voting (5-minute window)
- Basic bowling chart visualization
- Teams notifications
- Executive dashboard

### Phase 2: Enhanced Analytics (Sprint 5-6)
- A3 report auto-generation (immediate trigger)
- Calendar integration
- Advanced bowling chart features
- Participant suggestion workflow
- Export functionality

### Phase 3: Integrations & Advanced (Sprint 7-8)
- Notion/Confluence integration
- AI-assisted root cause analysis
- Advanced leaderboards
- Reputation tracking refinements
- Weekly standup templates

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Low anonymity trust | High | Clear privacy policy, no vote tracking, voluntary participation |
| Low QR scan rate | Medium | Make it seamless, no app install required, clear instructions |
| SocialPredict API complexity | Medium | Create abstraction layer, thorough testing |
| Teams API changes | Low | Use stable GraphQL APIs, version pinning |
| Prediction accuracy remains low | Medium | Training modules, calibration exercises |

---

## Appendix

### A. TTI Metric Examples

| Category | TTI Example | Typical Target |
|----------|--------------|----------------|
| Revenue | Q1 Revenue | $5.5M (+15% YoY) |
| Growth | New Customer Acquisition | 50 new accounts |
| Market | Market Share | 12% (+1%) |
| Product | NPS Score | 65 (+5) |
| Efficiency | Cash Conversion Cycle | 45 days (-5) |

### B. Accuracy Scoring

```
Accuracy Score = 100 - |Prediction% - Actual Outcome%|

Example 1:
- Predicted 72% confident YES
- Actual outcome: YES (100%)
- Score = 100 - |72 - 100| = 72 points

Example 2:
- Predicted 80% confident NO
- Actual outcome: NO (0%)
- Score = 100 - |80 - 0| = 20 points

Example 3 (Borderline):
- Predicted 55% confident YES
- Actual outcome: YES (100%)
- Score = 100 - |55 - 100| = 45 points
```

### C. Reputation Levels

| Accuracy Score | Reputation Level | Badge |
|----------------|------------------|-------|
| 90-100 | 🔮 Oracle | Top 5% |
| 80-89 | 📊 Expert | Top 15% |
| 70-79 | 🎯 Skilled | Top 30% |
| 60-69 | 📈 Learner | Improving |
| <60 | 🌱 Growing | Keep practicing |

### D. Teams Notification Templates

| Event | Template |
|-------|----------|
| Pre-Meeting | "Monthly Review in 24h. Markets ready: [Topic 1], [Topic 2]" |
| Market Created | "[Owner] created prediction: {market_name}. QR code in meeting." |
| QR Live | "🗳️ Voting open! {question}. Scan: {url}" |
| Results | "Market settled: {outcome}. Your accuracy: {score}/100" |
| A3 Trigger | "⚠️ A3 Report: {market_name} missed by {diff}%. Auto-generated." |

---

**Document Owner:** [Product Manager]  
**Reviewers:** CEO, COO, Engineering Lead  
**Next Review:** [Date]
