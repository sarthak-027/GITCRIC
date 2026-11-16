# 🏏 GitCric — Cricket-Themed GitHub Profile Card Generator

> A cricket-themed GitHub profile rating web application inspired by [gitfut.com](https://gitfut.com). Enter any GitHub username, and get an authentic ICC/IPL style trading card rated out of 99, scored from real GitHub stats (commits, stars, contributions, repos, languages, streaks, and account tenure).

![GitCric Preview](/public/cards/legend.svg)

---

## 🌟 Features

- **Cricket Player Cards:** Generates authentic trading cards with tier-specific borders (Legend, Gold, Silver, Bronze), custom position badges, country flags, and top languages.
- **Scoring Engine:** Calculates 6 distinct cricket stats out of 99:
  - 🏏 **BAT (Batting):** Star power, 100★ repositories, and overall repo popularity.
  - 🎯 **BWL (Bowling):** Language versatility, forks, and pull request contributions.
  - 🧤 **FLD (Fielding):** Gists, community participation, and follower network.
  - 🏃 **FIT (Fitness):** Repo output stamina and unbroken account consistency.
  - ⚡ **SPD (Speed):** Velocity of shipping projects and multi-stack pace.
  - 🎖️ **EXP (Experience):** Open-source tenure and seniority.
- **Cricket Positions:** Automatically assigns positions:
  - **CAP (Captain):** Top 1% rating (95+ OVR)
  - **ALL (All-rounder):** Batting & Bowling both > 70
  - **BAT (Batsman):** Batting is the highest stat
  - **BWL (Bowler):** Bowling is the highest stat
  - **WK (Wicketkeeper):** Fielding is the highest stat
- **Player Archetypes:** "The Wall", "Hitman", "Captain Cool", "Spin Wizard", "Express Pace", "Magician", and more.
- **Interactive 3D Tilt:** Smooth perspective tilt following mouse movement on desktop.
- **Career Scorecard & Match Log:** Detailed career statistics table and top repository showcase.
- **Export & Share:** One-click download as PNG (via `html-to-image`) and instant Twitter / X sharing.
- **Dynamic OG Image:** OpenGraph images automatically generated via Next.js `ImageResponse` for beautiful link previews.
- **Responsive & Accessible:** Works on all screen sizes, from mobile devices to ultrawide monitors.

---

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Typography:** Google Fonts (Bebas Neue, Inter, JetBrains Mono, Oswald)
- **Icons:** Lucide React
- **Export:** HTML-to-Image
- **Deployment:** Vercel

---

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.17+ or Node.js 20+

### Installation

1. Clone or open the repository:
   ```bash
   git clone https://github.com/your-username/gitcric.git
   cd gitcric
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Set a GitHub personal access token for higher API rate limits (5,000 req/hr):
   ```bash
   cp .env.example .env.local
   # Add GITHUB_TOKEN=your_token_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```
gitcric/
├── app/
│   ├── layout.tsx              # Root layout with fonts, metadata, background glows
│   ├── page.tsx                # Landing hero page with fanned showcase cards
│   ├── [username]/
│   │   ├── page.tsx            # Dynamic player card page with 3D tilt & stats
│   │   ├── loading.tsx         # Spinning cricket ball loading state
│   │   └── opengraph-image/
│   │       └── route.tsx       # Dynamic OG image generator
│   ├── not-found.tsx           # Cricket-themed 404 (bowled out)
│   └── globals.css             # Design tokens, keyframes, and utilities
├── components/
│   ├── CricketCard.tsx         # Responsive container-query trading card
│   ├── CardFan.tsx             # 4-card hand showcase for landing page
│   ├── SearchForm.tsx          # Monospace search form with quick-try links
│   ├── StatsPanel.tsx          # Attributes (Skill moves, Weak foot, Style) & Playstyles
│   ├── CareerStats.tsx         # Career scorecard and marquee innings (top repos)
│   ├── LiveCounter.tsx         # Live pulsing counter
│   ├── StarButton.tsx          # GitHub star pill badge
│   ├── Mascot.tsx              # Vector cricket octopus mascot
│   └── ShareButtons.tsx        # PNG card download and social sharing
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── github.ts               # GitHub API client with caching and fallback
│   ├── scoring.ts              # Cricket stats scoring algorithm
│   ├── tiers.ts                # Bronze, Silver, Gold, Legend configurations
│   ├── positions.ts            # Cricket position classification
│   ├── archetypes.ts           # Archetype definitions
│   └── mock-data.ts            # Showcase profiles (torvalds, ThePrimeagen, etc.)
└── public/
    ├── mascot.svg              # Mascot SVG
    ├── count-underline.svg     # Decorative underline
    └── cards/                  # Card frame gradients and textures
```

---

## 📜 License

MIT License. Built with passion for open-source and cricket!
