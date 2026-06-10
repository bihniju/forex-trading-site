# AGENTS.md — TradeCircle

## Project overview
- **Company**: TradeCircle
- **Site**: Professional forex trading platform inspired by deriv.com
- **Stack**: Next.js 16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui v4 (base-ui variant)
- **UI library**: lucide-react v0.x for icons
- **Fonts**: Inter (clean sans-serif)
- **Theme**: Light/dark mode via CSS variables in globals.css

## Dev environment tips

### Starting the dev server
```bash
npx next dev -p 3456
```

### Building
```bash
npm run build
```
- Currently generates 45 static routes — all should compile with zero errors
- If a new page is added, check `npm run build` output to confirm it appears in the route list

### Linting / type checking
```bash
npx next lint
npx tsc --noEmit
```

### Adding shadcn/ui components
- Config at `components.json` — uses `base-ui` variant (not radix)
- All components live in `src/components/ui/`
- The Button component (`src/components/ui/button.tsx`) was custom-rewritten to support `asChild` and `href` props — do NOT replace it with a stock shadcn Button

### Installing packages
```bash
npm install <package>
```
- Do NOT assume a package is available — check `package.json` first
- `lucide-react` is v0.x — no social media icons (use text badges instead)

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout — wraps children in ConditionalLayout
│   ├── globals.css             # Theme variables, Inter font, custom utilities
│   ├── page.tsx                # Home page
│   ├── markets/                # Market pages (forex, stocks, crypto, commodities, indices)
│   ├── dashboard/              # Mobile-first dashboard (no header/footer)
│   │   ├── layout.tsx          # Dashboard layout — bottom nav, hides nav on /profile
│   │   ├── page.tsx            # Dashboard home
│   │   ├── cfds/page.tsx
│   │   ├── options/page.tsx
│   │   ├── portfolio/page.tsx
│   │   └── profile/page.tsx    # Settings/profile — no bottom nav shown
│   ├── platforms/              # Platform pages (web-trader, mobile, mt5, tradingview)
│   ├── accounts/               # Account pages (demo, live, login, register)
│   ├── tools/                  # Tools (calculator, economic-calendar, heatmap)
│   ├── learn/                  # Education (basics, technical, strategies, glossary)
│   ├── about/                  # Company (why-us, regulation)
│   ├── blog/
│   ├── contact/
│   ├── faq/
│   ├── help/
│   └── [legal pages]/          # terms, privacy, risk-disclosure, cookies, aml
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Main nav — mega menus, mobile sheet
│   │   ├── Footer.tsx          # Site footer — 5-col links, risk warning
│   │   └── ConditionalLayout.tsx  # Skips header/footer for /dashboard routes
│   ├── charts/
│   │   ├── TradingViewWidget.tsx   # Full TradingView embed
│   │   ├── TradingViewMiniWidget.tsx # Mini chart widget
│   │   └── PriceTicker.tsx     # Scrolling market prices bar
│   ├── markets/
│   │   └── InstrumentTable.tsx # Reusable search/sort/pagination table
│   ├── dashboard/
│   │   ├── DashboardNav.tsx    # Bottom tab navigation (Home/CFDs/Options/Portfolio)
│   │   ├── BalanceCard.tsx     # Reusable balance header
│   │   └── AccountCard.tsx     # Reusable account card
│   └── ui/                     # shadcn/ui components (button, card, sheet, etc.)
├── data/
│   ├── forex-pairs.ts          # 15 forex pairs
│   ├── crypto.ts               # Top 10 crypto
│   └── stocks.ts               # Stocks, commodities, indices
└── lib/
    └── utils.ts                # cn() helper
public/
├── images/
│   ├── hero-bg.webp           # Deriv-style hero background (city street)
│   ├── hero-person.webp       # Deriv-style hero person with phone
│   ├── hero-device.webp       # Deriv-style device mockup
│   └── dashboard/             # Dashboard images
│       ├── trading-home.png   # Profile banner
│       ├── explore-deriv/     # 6 explore grid icons
│       └── higlights/         # 5 highlight cards
└── tradecircle-logo.png       # Site logo (204×76 px PNG)
```

## Key architectural decisions

### ConditionalLayout
- Wraps all pages via root layout — strips header, footer, and PriceTicker for `/dashboard` routes
- Dashboard has its own layout at `src/app/dashboard/layout.tsx`

### Dashboard layout
- **Bottom nav**: Home, CFDs, Options, Portfolio — always shown except on `/dashboard/profile`
- **No header/footer/PriceTicker** — clean mobile-first view
- **Profile page**: Clicking avatar in header navigates to `/dashboard/profile`

### Branding
- All references to "AlphaTrade" and "Deriv" have been renamed to **TradeCircle**
- Footer uses text letter badges instead of social media icons (lucide-react v0.x has none)

### Explore grid icons
- No background colors — transparent
- Images from `public/images/dashboard/explore-deriv/` (cfds.png, options.png, swapfree.png, gold.png, zerospread.png, more_icon.png)

### Highlights carousel
- Compact cards: min-w-[240px], no borders, shadow only, smaller text
- Images from `public/images/dashboard/higlights/`

### Landing page design (deriv.com clone)
- **Hero**: Dark section with hero-bg.webp (city street), hero-person.webp (man with phone, animated float), hero-device.webp (device mockup, delayed float). Gradient overlay. "Trading for Anyone Anywhere Anytime" headline. App download + Trustpilot rating badge.
- **Trade with confidence**: Award badges grid + stats counter in dark gradient card.
- **Markets**: 6-card grid (Forex, Derived Indices, Stocks, Commodities, Crypto, Stock Indices).
- **Trade all day all night**: Split layout with gradient stat cards.
- **Trade the way you want**: 5 platform cards (TradingView, MT5, Copy trading, Trader, Bot).
- **Payment methods**: Logo badges with 12+ payment methods.
- **Support**: Dark section with Live Chat/Email/Phone.
- **Testimonials**: Horizontal scrolling card carousel.
- **Get started**: 3-step process.
- **Final CTA**: "Join 3M+ global traders" with CTA buttons.
- **Regulatory**: Badges + legal disclaimer text.
- **Animations**: IntersectionObserver + CSS keyframes (fadeInUp, fadeInLeft, fadeInRight, scaleIn, float).
- All sections use `animate-on-scroll` class with data-anim attributes for staggered entrance.

## Testing instructions
- Run `npm run build` to verify all 45 routes compile
- Run `npx next lint` for ESLint
- Run `npx tsc --noEmit` for type checking
- All should pass before committing

## PR instructions
- Title format: `[TradeCircle] <Title>`
- Always run `npm run build` and `npx next lint` before committing
- If a new page is added, verify it appears in the build output route list
- If new shadcn/ui components are added, ensure `components.json` variant is `base-ui`