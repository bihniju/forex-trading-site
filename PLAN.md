# Deriv.com 1-1 Clone — Sub-Pages Implementation Plan

## Goal
Create 1:1 copies of ALL deriv.com sub-pages with matching URL paths. Landing page is complete. Now building all linked pages.

## URL Mapping (Deriv → TradeCircle)

### New Pages to Create (pages that don't exist)

| Deriv URL | File Path | Section |
|-----------|-----------|---------|
| `/markets/derived-indices/synthetic-indices` | `src/app/markets/derived-indices/synthetic-indices/page.tsx` | Markets |
| `/markets/etfs` | `src/app/markets/etfs/page.tsx` | Markets |
| `/trade/cfds` | `src/app/trade/cfds/page.tsx` | Trade |
| `/trade/options` | `src/app/trade/options/page.tsx` | Trade |
| `/trading-specifications` | `src/app/trading-specifications/page.tsx` | Trade |
| `/trading-platforms/tradingview` | `src/app/trading-platforms/tradingview/page.tsx` | Platforms |
| `/trading-platforms/deriv-mt5` | `src/app/trading-platforms/deriv-mt5/page.tsx` | Platforms |
| `/trading-platforms/deriv-ctrader` | `src/app/trading-platforms/deriv-ctrader/page.tsx` | Platforms |
| `/trading-platforms/deriv-trader` | `src/app/trading-platforms/deriv-trader/page.tsx` | Platforms |
| `/trading-platforms/deriv-bot` | `src/app/trading-platforms/deriv-bot/page.tsx` | Platforms |
| `/trading-app-mobile` | `src/app/trading-app-mobile/page.tsx` | Platforms |
| `/p2p` | `src/app/p2p/page.tsx` | Platforms |
| `/payment-methods` | `src/app/payment-methods/page.tsx` | Payments |
| `/trading-calculators` | `src/app/trading-calculators/page.tsx` | Tools |
| `/mt5-trading-signals` | `src/app/mt5-trading-signals/page.tsx` | Tools |
| `/trading-competitions` | `src/app/trading-competitions/page.tsx` | Promotions |
| `/spread-advantage-hours` | `src/app/spread-advantage-hours/page.tsx` | Promotions |
| `/promotions` | `src/app/promotions/page.tsx` | Promotions |
| `/who-we-are` | `src/app/who-we-are/page.tsx` | About |
| `/why-choose-us` | `src/app/why-choose-us/page.tsx` | About |
| `/our-principles` | `src/app/our-principles/page.tsx` | About |
| `/derivlife` | `src/app/derivlife/page.tsx` | About |
| `/newsroom` | `src/app/newsroom/page.tsx` | About |
| `/regulatory` | `src/app/regulatory/page.tsx` | Legal |
| `/terms-and-conditions` | `src/app/terms-and-conditions/page.tsx` | Legal |
| `/terms-and-conditions/risk-disclosure` | `src/app/terms-and-conditions/risk-disclosure/page.tsx` | Legal |
| `/privacy-policy` | `src/app/privacy-policy/page.tsx` | Legal |
| `/responsible` | `src/app/responsible/page.tsx` | Legal |
| `/fraud-prevention` | `src/app/fraud-prevention/page.tsx` | Legal |
| `/trading-terms-glossary` | `src/app/trading-terms-glossary/page.tsx` | Learn |
| `/help-centre` | `src/app/help-centre/page.tsx` | Support |
| `/contact-us` | `src/app/contact-us/page.tsx` | Support |
| `/markets/stock-indices` | `src/app/markets/stock-indices/page.tsx` | Markets |
| `/markets/cryptocurrencies` | `src/app/markets/cryptocurrencies/page.tsx` | Markets |

### Existing Pages to Keep (URL already matches or close enough)
- `/` — Home
- `/markets/forex` — Forex
- `/markets/stocks` — Stocks
- `/markets/commodities` — Commodities

### Pages to Keep but Remove (replaced by deriv-matching URLs)
- `/markets/indices` → replaced by `/markets/stock-indices`
- `/markets/crypto` → replaced by `/markets/cryptocurrencies`
- `/platforms/*` → replaced by `/trading-platforms/*`
- `/about/*` → replaced by `/who-we-are`, `/why-choose-us`, etc.
- `/terms` → replaced by `/terms-and-conditions`
- `/privacy` → replaced by `/privacy-policy`
- `/risk-disclosure` → replaced by `/terms-and-conditions/risk-disclosure`
- `/help` → replaced by `/help-centre`
- `/contact` → replaced by `/contact-us`
- `/learn/glossary` → replaced by `/trading-terms-glossary`
- `/tools/calculator` → replaced by `/trading-calculators`
- `/blog` → replaced by `/newsroom`
- `/dashboard/cfds` → replaced by `/trade/cfds`
- `/dashboard/options` → replaced by `/trade/options`

## Implementation Order

### Phase 1: Markets (4 new pages)
1. `/markets/stock-indices`
2. `/markets/cryptocurrencies`
3. `/markets/derived-indices/synthetic-indices`
4. `/markets/etfs`

### Phase 2: Trade (3 new pages)
5. `/trade/cfds`
6. `/trade/options`
7. `/trading-specifications`

### Phase 3: Platforms (6 new pages)
8. `/trading-platforms/tradingview`
9. `/trading-platforms/deriv-mt5`
10. `/trading-platforms/deriv-ctrader`
11. `/trading-platforms/deriv-trader`
12. `/trading-platforms/deriv-bot`
13. `/trading-app-mobile`
14. `/p2p`

### Phase 4: About (5 new pages)
15. `/who-we-are`
16. `/why-choose-us`
17. `/our-principles`
18. `/derivlife`
19. `/newsroom`

### Phase 5: Legal (6 new pages)
20. `/regulatory`
21. `/terms-and-conditions`
22. `/terms-and-conditions/risk-disclosure`
23. `/privacy-policy`
24. `/responsible`
25. `/fraud-prevention`

### Phase 6: Support & Learn (3 new pages)
26. `/help-centre`
27. `/contact-us`
28. `/trading-terms-glossary`

### Phase 7: Tools & Promotions & Payments (7 new pages)
29. `/trading-calculators`
30. `/mt5-trading-signals`
31. `/trading-competitions`
32. `/spread-advantage-hours`
33. `/promotions`
34. `/payment-methods`
35. `/p2p`

### Phase 8: Navigation Updates
36. Update Header.tsx — all nav links
37. Update Footer.tsx — all footer links
38. Update internal cross-references

### Phase 9: Cleanup
39. Remove old pages that are now replaced
40. Run `npm run build` to verify all routes

## Total: ~35 new pages + navigation updates
