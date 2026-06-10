'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Search } from 'lucide-react'

const glossaryTerms = [
  { term: 'Ask Price', definition: 'The price at which a market maker is willing to sell a currency. Also known as the offer price.' },
  { term: 'Base Currency', definition: 'The first currency in a currency pair. For example, in EUR/USD, EUR is the base currency.' },
  { term: 'Bid Price', definition: 'The price at which a market maker is willing to buy a currency. This is the price at which you can sell.' },
  { term: 'Bull Market', definition: 'A market characterized by rising prices and optimistic sentiment.' },
  { term: 'Bear Market', definition: 'A market characterized by falling prices and pessimistic sentiment.' },
  { term: 'CFD', definition: 'Contract for Difference. A financial instrument that allows traders to speculate on price movements without owning the underlying asset.' },
  { term: 'Cross Rate', definition: 'A currency pair that does not include the US dollar (e.g., EUR/GBP, GBP/JPY).' },
  { term: 'Drawdown', definition: 'The decline from a peak to a trough in a trading account balance, measured as a percentage.' },
  { term: 'Equity', definition: 'The value of a trading account, including unrealized profits and losses from open positions.' },
  { term: 'Exotic Pair', definition: 'A currency pair consisting of one major currency and one currency from an emerging economy (e.g., USD/TRY).' },
  { term: 'Fundamental Analysis', definition: 'Analysis method that uses economic, financial, and political factors to predict currency movements.' },
  { term: 'Gap', definition: 'An area on a chart where no trading has occurred, causing a jump between one period\'s close and the next period\'s open.' },
  { term: 'Hedge', definition: 'A position taken to reduce the risk of adverse price movements in an existing position.' },
  { term: 'Interbank Market', definition: 'The network of banks and financial institutions that trade currencies directly with each other.' },
  { term: 'Leverage', definition: 'The use of borrowed capital to increase the potential return of an investment. In Forex, leverage amplifies both profits and losses.' },
  { term: 'Limit Order', definition: 'An order to buy or sell a currency at a specified price or better.' },
  { term: 'Liquidity', definition: 'The ease with which a currency can be bought or sold in the market without affecting its price.' },
  { term: 'Lot', definition: 'A standardized quantity of a financial instrument. In Forex, a standard lot is 100,000 units of the base currency.' },
  { term: 'Margin', definition: 'The collateral required to open and maintain a leveraged position. It is a percentage of the total position value.' },
  { term: 'Margin Call', definition: 'A broker\'s demand for additional funds when the margin account falls below the required level.' },
  { term: 'Major Pair', definition: 'A currency pair that includes the US dollar and one of the other major currencies (EUR, GBP, JPY, CHF, AUD, CAD, NZD).' },
  { term: 'Minor Pair', definition: 'A currency pair that does not include the US dollar (e.g., EUR/GBP, EUR/JPY).' },
  { term: 'Pip', definition: 'The smallest price movement in a currency pair. For most pairs, it is 0.0001 (1/100 of a percent).' },
  { term: 'Pipette', definition: 'One-tenth of a pip. Used for more precise pricing in some currency pairs.' },
  { term: 'Quote Currency', definition: 'The second currency in a currency pair. For example, in EUR/USD, USD is the quote currency.' },
  { term: 'Risk Management', definition: 'The practice of identifying, analyzing, and mitigating trading risks to protect capital.' },
  { term: 'Spread', definition: 'The difference between the bid and ask price. It represents the broker\'s commission on a trade.' },
  { term: 'Stop Loss', definition: 'An order placed to close a trade at a predetermined price to limit potential losses.' },
  { term: 'Take Profit', definition: 'An order placed to close a trade at a predetermined price to lock in profits.' },
  { term: 'Technical Analysis', definition: 'Analysis method that uses historical price data, charts, and indicators to predict future price movements.' },
  { term: 'Volatility', definition: 'The degree of price variation in a market over time. Higher volatility means larger price swings.' },
  { term: 'Swap', definition: 'The interest rate differential between two currencies in a pair, charged or credited for overnight positions.' },
  { term: 'Volume', definition: 'The total amount of a financial instrument that has been traded during a specific time period.' },
  { term: 'Whipsaw', definition: 'A market condition where price moves rapidly in one direction, then quickly reverses.' },
]

export default function GlossaryPage() {
  const [search, setSearch] = useState('')
  const [activeLetter, setActiveLetter] = useState<string | null>(null)

  const letters = [...new Set(glossaryTerms.map(t => t.term[0].toUpperCase()))].sort()

  const filtered = glossaryTerms.filter(term => {
    const matchesSearch = search === '' ||
      term.term.toLowerCase().includes(search.toLowerCase()) ||
      term.definition.toLowerCase().includes(search.toLowerCase())
    const matchesLetter = activeLetter === null || term.term[0].toUpperCase() === activeLetter
    return matchesSearch && matchesLetter
  })

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/learn" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Learn
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Trading Glossary</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Comprehensive guide to trading terms and definitions.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search terms..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setActiveLetter(null) }}
              className="w-full rounded-lg border bg-background pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setActiveLetter(null)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                activeLetter === null ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'
              }`}
            >
              All
            </button>
            {letters.map(letter => (
              <button
                key={letter}
                onClick={() => setActiveLetter(activeLetter === letter ? null : letter)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  activeLetter === letter ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filtered.map((term, i) => (
              <div key={i} className="rounded-lg border bg-card p-4">
                <h3 className="font-semibold">{term.term}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{term.definition}</p>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No terms found matching your search.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
