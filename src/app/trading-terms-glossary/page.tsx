'use client'

import { useState, useMemo } from 'react'
import {
  Search,
  ArrowRight,
  ChevronUp,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface GlossaryTerm {
  term: string
  definition: string
  category: string
}

const glossaryTerms: GlossaryTerm[] = [
  { term: 'Ask', definition: 'The price at which a seller is willing to sell a currency pair. Also known as the offer price. The ask is always higher than the bid.', category: 'Pricing' },
  { term: 'Base Currency', definition: 'The first currency in a currency pair. For example, in EUR/USD, the Euro is the base currency. It represents the value of one unit of the base currency in terms of the quote currency.', category: 'Pairs' },
  { term: 'Bid', definition: 'The price at which a buyer is willing to buy a currency pair. The bid is always lower than the ask. The difference between bid and ask is the spread.', category: 'Pricing' },
  { term: 'Bull Market', definition: 'A market condition characterised by rising prices and optimistic sentiment. Traders expect prices to continue rising and may take long positions.', category: 'Market' },
  { term: 'Bear Market', definition: 'A market condition characterised by falling prices and pessimistic sentiment. Traders expect prices to continue declining and may take short positions.', category: 'Market' },
  { term: 'Broker', definition: 'A financial intermediary that facilitates buying and selling of financial instruments between traders and liquidity providers. TradeCircle is your trusted forex broker.', category: 'General' },
  { term: 'CFD', definition: 'Contract for Difference. A derivative product that allows you to trade on the price movement of an asset without owning the underlying instrument. You profit from price differences between entry and exit.', category: 'Products' },
  { term: 'Chips', definition: 'A colloquial term for small positions or profits. Often used when traders close small winning positions to lock in gains.', category: 'Slang' },
  { term: 'Closing Price', definition: 'The final price at which a financial instrument trades during a trading session. Used for calculating daily profit and loss and marking positions to market.', category: 'General' },
  { term: 'Commission', definition: 'A fee charged by the broker for executing a trade. Some accounts charge fixed commissions per lot, while others use spread-only pricing with no additional commission.', category: 'Costs' },
  { term: 'Cross Rate', definition: 'A currency pair that does not include the US Dollar. For example, EUR/GBP or AUD/JPY. Cross rates are derived from the exchange rates of each currency against the USD.', category: 'Pairs' },
  { term: 'Currency Pair', definition: 'Two currencies quoted together in a forex trade. The value of one currency is expressed relative to the other. Example: EUR/USD = 1.0850 means 1 Euro equals 1.0850 US Dollars.', category: 'Pairs' },
  { term: 'Day Trading', definition: 'Opening and closing positions within the same trading day. Day traders aim to profit from short-term price movements and avoid overnight holding costs.', category: 'Strategy' },
  { term: 'Demo Account', definition: 'A practice account with virtual funds that simulates real market conditions. Ideal for beginners to learn trading without risking real money. TradeCircle offers free unlimited demo accounts.', category: 'General' },
  { term: 'Drawdown', definition: 'The decline from a peak in account equity to a subsequent trough. Measured as a percentage. A 50% drawdown means the account has lost half its peak value.', category: 'Risk' },
  { term: 'Equity', definition: 'The total value of a trading account, calculated as balance plus or minus unrealised profit and loss from open positions. Equity represents the true worth of your account at any moment.', category: 'Account' },
  { term: 'Exotic Pair', definition: 'A currency pair consisting of one major currency and one currency from an emerging or smaller economy. Examples include USD/TRY, EUR/ZAR, and USD/SEK. Exotic pairs typically have wider spreads.', category: 'Pairs' },
  { term: 'Fundamental Analysis', definition: 'A method of evaluating assets by analysing economic indicators, interest rates, political events, and other macroeconomic factors that influence supply and demand.', category: 'Analysis' },
  { term: 'Gap', definition: 'An area on a chart where no trading has occurred, appearing as an empty space between candles. Gaps typically occur over weekends or after major news events when the market reopens at a different price.', category: 'Technical' },
  { term: 'Hedging', definition: 'An investment strategy used to offset potential losses in one position by taking an opposite position in a related asset. Hedging reduces overall portfolio risk.', category: 'Strategy' },
  { term: 'Leverage', definition: 'Using borrowed capital to increase the potential return of an investment. With 1:100 leverage, a $1,000 deposit controls $100,000 worth of currency. Leverage magnifies both profits and losses.', category: 'Risk' },
  { term: 'Limit Order', definition: 'An order to buy or sell at a specific price or better. A buy limit order executes at the specified price or lower. A sell limit order executes at the specified price or higher.', category: 'Orders' },
  { term: 'Liquidity', definition: 'The ability to buy or sell an asset quickly without significantly affecting its price. High liquidity means tight spreads and fast execution. Major forex pairs have the highest liquidity.', category: 'Market' },
  { term: 'Lot', definition: 'A standard unit of measurement in forex trading. A standard lot is 100,000 units of the base currency. A mini lot is 10,000 units and a micro lot is 1,000 units.', category: 'General' },
  { term: 'Margin', definition: 'The amount of funds required in your account to open and maintain a position. Margin is a good faith deposit, not a fee. With 1% margin, you control positions worth 100x your margin.', category: 'Risk' },
  { term: 'Margin Call', definition: 'A broker warning that your account equity has fallen below the required margin level. If not addressed by depositing more funds or closing positions, the broker may auto-close positions.', category: 'Risk' },
  { term: 'Major Pair', definition: 'A currency pair that includes the US Dollar paired with another major currency. The eight major pairs are EUR/USD, USD/JPY, GBP/USD, USD/CHF, AUD/USD, USD/CAD, NZD/USD, and USD/SGD.', category: 'Pairs' },
  { term: 'Open Position', definition: 'An active trade that has not been closed. An open position can be either long (buy) or short (sell) and is subject to market price fluctuations until closed.', category: 'General' },
  { term: 'Overnight Financing', definition: 'A cost or credit applied to positions held open past the daily market close (5 PM EST). Also known as swap or rollover. The charge reflects interest rate differentials between the two currencies.', category: 'Costs' },
  { term: 'Pip', definition: 'Price Interest Point. The smallest standard price movement in a currency pair. For most pairs, a pip is 0.0001 (the fourth decimal place). For JPY pairs, a pip is 0.01 (the second decimal place).', category: 'General' },
  { term: 'Pip Value', definition: 'The monetary value of a one-pip movement in a currency pair. For a standard lot in EUR/USD, one pip equals $10. Pip value depends on the lot size and the currency pair traded.', category: 'General' },
  { term: 'Scalping', definition: 'A trading strategy that involves making numerous small trades to profit from minor price changes. Scalpers typically hold positions for seconds to minutes and target small profit margins.', category: 'Strategy' },
  { term: 'Spread', definition: "The difference between the bid and ask price of a currency pair. The spread represents the broker's commission and is measured in pips. Tight spreads mean lower trading costs.", category: 'Costs' },
  { term: 'Stop Loss', definition: 'An order placed to automatically close a position at a predetermined price to limit potential losses. Essential for risk management. Once triggered, the position is closed at market price.', category: 'Orders' },
  { term: 'Take Profit', definition: 'An order placed to automatically close a position when it reaches a specified profit target. Ensures profits are locked in without the need to manually monitor the trade.', category: 'Orders' },
  { term: 'Technical Analysis', definition: 'A method of evaluating assets by analysing statistical trends from trading activity, including price movement and volume. Traders use charts, indicators, and patterns to forecast future price movements.', category: 'Analysis' },
  { term: 'Trailing Stop', definition: 'A dynamic stop loss that moves with the market price in your favour. If the price moves 50 pips in your favour, a 20-pip trailing stop would move 30 pips in your favour, locking in profits.', category: 'Orders' },
  { term: 'Volatility', definition: 'A statistical measure of the dispersion of returns for a given security or market index. High volatility means large price swings and potentially higher profit opportunities, but also higher risk.', category: 'Market' },
  { term: 'Volume', definition: 'The total number of shares, contracts, or lots traded in a security or market during a given period. Volume is used to confirm trends and identify reversal points.', category: 'Technical' },
  { term: 'Yield', definition: 'The income return on an investment, expressed as a percentage. In forex, yield refers to the interest earned from holding a currency position, influenced by the interest rate differential.', category: 'General' },
]

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export default function TradingTermsGlossaryPage() {
  const [search, setSearch] = useState('')
  const [activeLetter, setActiveLetter] = useState<string | null>(null)

  const filteredTerms = useMemo(() => {
    let terms = glossaryTerms
    if (search) {
      terms = terms.filter(
        (t) =>
          t.term.toLowerCase().includes(search.toLowerCase()) ||
          t.definition.toLowerCase().includes(search.toLowerCase())
      )
    }
    if (activeLetter) {
      terms = terms.filter((t) => t.term[0].toUpperCase() === activeLetter)
    }
    return terms.sort((a, b) => a.term.localeCompare(b.term))
  }, [search, activeLetter])

  const groupedTerms = useMemo(() => {
    const groups: Record<string, GlossaryTerm[]> = {}
    filteredTerms.forEach((term) => {
      const letter = term.term[0].toUpperCase()
      if (!groups[letter]) groups[letter] = []
      groups[letter].push(term)
    })
    return groups
  }, [filteredTerms])

  const availableLetters = useMemo(() => {
    return new Set(glossaryTerms.map((t) => t.term[0].toUpperCase()))
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            TradeCircle Education
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Trading Terms Glossary
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive A-Z glossary of forex and CFD trading terms.
            Understand the language of the markets.
          </p>

          {/* Search */}
          <div className="relative mt-8 max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search trading terms..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setActiveLetter(null)
              }}
              className="w-full rounded-xl border bg-background pl-12 pr-4 py-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758] transition-colors"
            />
          </div>

          {/* Stats */}
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span>{glossaryTerms.length} terms defined</span>
            <span className="h-1 w-1 rounded-full bg-muted-foreground" />
            <span>{Object.keys(groupedTerms).length} categories</span>
          </div>
        </div>
      </section>

      {/* Alphabetical Navigation */}
      <section className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b py-3">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-1">
            <button
              onClick={() => {
                setActiveLetter(null)
                setSearch('')
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                !activeLetter && !search
                  ? 'bg-[#ff4758] text-white'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              All
            </button>
            {alphabet.map((letter) => {
              const isAvailable = availableLetters.has(letter)
              return (
                <button
                  key={letter}
                  onClick={() => {
                    if (isAvailable) {
                      setActiveLetter(activeLetter === letter ? null : letter)
                      setSearch('')
                    }
                  }}
                  disabled={!isAvailable}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                    activeLetter === letter
                      ? 'bg-[#ff4758] text-white'
                      : isAvailable
                        ? 'text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer'
                        : 'text-muted-foreground/30 cursor-not-allowed'
                  }`}
                >
                  {letter}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Terms List */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {filteredTerms.length === 0 ? (
            <div className="text-center py-16">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium">No terms found</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a different search term or clear the filter.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearch('')
                  setActiveLetter(null)
                }}
              >
                Clear Search
              </Button>
            </div>
          ) : (
            <div className="space-y-10">
              {Object.entries(groupedTerms).map(([letter, terms]) => (
                <div key={letter} id={`letter-${letter}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl font-bold text-[#ff4758]">{letter}</span>
                    <div className="h-px flex-1 bg-border" />
                    <Badge variant="outline">{terms.length}</Badge>
                  </div>
                  <div className="space-y-3">
                    {terms.map((item) => (
                      <div
                        key={item.term}
                        className="rounded-xl border bg-card p-5 hover:shadow-sm transition-all hover:border-[#ff4758]/30"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1.5">
                              <h3 className="font-semibold text-lg">{item.term}</h3>
                              <Badge variant="secondary" className="text-[10px]">
                                {item.category}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {item.definition}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Category Summary */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-8">Browse by Category</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {['Pricing', 'Pairs', 'Market', 'General', 'Risk', 'Orders', 'Strategy', 'Costs', 'Analysis', 'Technical', 'Products', 'Account', 'Slang'].map(
              (category) => {
                const count = glossaryTerms.filter((t) => t.category === category).length
                return (
                  <div
                    key={category}
                    className="flex items-center justify-between rounded-lg border bg-card px-4 py-3 hover:border-[#ff4758]/30 transition-colors"
                  >
                    <span className="text-sm font-medium">{category}</span>
                    <Badge variant="outline">{count}</Badge>
                  </div>
                )
              }
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to Apply Your Knowledge?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Put your trading vocabulary into practice. Open a TradeCircle demo
            account with $10,000 in virtual funds and start trading risk-free.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" href="/accounts/register">
              Open Live Account
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button asChild variant="outline" size="lg" href="/accounts/demo">
              Try Demo Account
            </Button>
          </div>
        </div>
      </section>

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-[#ff4758] p-3 text-white shadow-lg hover:bg-[#ff4758]/90 transition-colors"
        aria-label="Scroll to top"
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </div>
  )
}
