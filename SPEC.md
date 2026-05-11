# ReelScore — Specification

## 1. Concept & Vision

ReelScore is a short-form video intelligence tool that gives creators an honest, data-driven score before they post. Where instinct fails, data speaks. The product feels like a precision instrument — clinical, confident, and authoritative — because the people who use it are serious about going viral.

## 2. Design Language

**Aesthetic:** Dark analytical dashboard meets editorial data-viz. Think Bloomberg Terminal for creators.

**Color Palette:**
- Background: `#0f172a`
- Surface: `#1e293b`
- Border: `#334155`
- Primary (violet/scoring): `#8b5cf6`
- Secondary (cyan): `#06b6d4`
- Success: `#10b981`
- Text: `#f8fafc`
- Muted: `#94a3b8`

**Typography:** Inter (Google Fonts), weights 400/500/600/700/800

**Motion:** Subtle entrance animations (fade + translate-y), hover lifts on cards, pulsing score animations. Nothing excessive — precision over flash.

**Icons:** Lucide React (consistent, sharp, minimal)

## 3. Layout & Structure

- **NavBar:** Fixed top, logo left, nav links center, CTA right
- **Hero:** Full-viewport headline + subhead + upload CTA
- **Score Preview:** Mock interaction flow (upload → animate → radar chart result)
- **Features Grid:** 6 cards in 2-row × 3-col grid
- **How It Works:** 3-step horizontal layout with numbered badges
- **Stats Bar:** Full-width 4-metric strip
- **Testimonials:** 3 cards, horizontal scroll on mobile
- **Pricing:** 3-column card layout, center card highlighted
- **CTA Banner:** Purple gradient call-to-action
- **Footer:** Simple 4-column links + copyright

**Responsive:** Mobile-first, breakpoints at 640/768/1024/1280px

## 4. Features & Interactions

- **Upload/Link flow:** Drag-and-drop zone or paste URL field
- **Score Preview:** Animated number count-up, then reveal radar/spider chart with 5 axes
- **Radar Chart:** 5 axes — Hook, Watch-Through, Caption, Sound, Trending — with filled polygon overlay
- **Overall Score:** Large circular display (0-100)
- **Hover states:** Cards lift with shadow, buttons scale slightly
- **CTA buttons:** Primary violet gradient, secondary outlined cyan

## 5. Component Inventory

| Component | States |
|---|---|
| NavBar | Default, scrolled (add shadow) |
| UploadZone | Idle, drag-over, uploading, done |
| ScoreRing | Animating (0→score), static |
| RadarChart | Animated fill, static |
| FeatureCard | Default, hover |
| StepBadge | 1/2/3 numbered |
| StatItem | Default |
| TestimonialCard | Default |
| PricingCard | Default, highlighted (Growth) |
| CTAButton | Default, hover, active |

## 6. Technical Approach

- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (CSS `@import "tailwindcss"` + `@theme {}` block)
- **Icons:** `lucide-react`
- **Chart:** `recharts` for radar chart
- **Animation:** Tailwind + CSS keyframes
- **Build target:** Vercel (static export possible via `next build`)
- **Deploy:** `npx vercel --yes --token <token>`

## 7. File Structure

```
reel-score/
├── SPEC.md
├── package.json
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── .gitignore
├── tailwind.config.ts (optional for v4 — theme via CSS)
└── app/
    ├── globals.css
    ├── layout.tsx
    └── page.tsx
```

## 8. Pricing Tiers

| Tier | Price | Videos/mo | Features |
|---|---|---|---|
| Free | $0 | 1 | Basic score only |
| Starter | $12/mo | 5 | + Improvement tips |
| Growth | $29/mo | Unlimited | + Trend tracking + Comparison mode |