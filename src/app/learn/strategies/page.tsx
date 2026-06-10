import Link from 'next/link'
import { ArrowLeft, Clock, ChevronRight } from 'lucide-react'

const strategies = [
  {
    id: 1,
    title: 'Scalping',
    description: 'Scalping involves making many small trades to profit from small price movements. Trades typically last seconds to minutes, targeting just a few pips per trade.',
    keyPoints: [
      'Very short holding periods (seconds to minutes)',
      'High number of trades per day (10-100+)',
      'Small profit targets (1-5 pips)',
      'Requires tight spreads and fast execution',
      'Best on 1-minute to 5-minute charts',
    ],
    difficulty: 'Advanced',
  },
  {
    id: 2,
    title: 'Day Trading',
    description: 'Day traders open and close positions within the same trading day. They avoid overnight risk by closing all trades before the market closes.',
    keyPoints: [
      'All positions closed before market close',
      'No overnight risk or swap charges',
      'Uses 5-minute to 1-hour charts',
      'Requires time to monitor markets',
      'Multiple trades per day (5-20)',
    ],
    difficulty: 'Intermediate',
  },
  {
    id: 3,
    title: 'Swing Trading',
    description: 'Swing traders hold positions for several days to weeks, capturing medium-term price movements and trends.',
    keyPoints: [
      'Positions held from days to weeks',
      'Uses daily and weekly charts',
      'Fewer trades, larger targets',
      'Can be done part-time',
      'Requires patience and discipline',
    ],
    difficulty: 'Beginner',
  },
  {
    id: 4,
    title: 'Position Trading',
    description: 'Position traders hold trades for weeks to months, following long-term trends. They focus on fundamental analysis alongside technical analysis.',
    keyPoints: [
      'Long-term approach (weeks to months)',
      'Based on fundamental analysis',
      'Uses weekly and monthly charts',
      'Larger stop losses needed',
      'Minimal time commitment',
    ],
    difficulty: 'Beginner',
  },
  {
    id: 5,
    title: 'Trend Following',
    description: 'Trend followers identify the direction of the market and trade in that direction. They buy when prices are rising and sell when prices are falling.',
    keyPoints: [
      'Trade in the direction of the trend',
      'Use moving averages to identify trends',
      'Buy dips in uptrends, sell rallies in downtrends',
      'Works across all timeframes',
      'Requires patience during consolidation',
    ],
    difficulty: 'Intermediate',
  },
  {
    id: 6,
    title: 'Breakout Trading',
    description: 'Breakout traders enter positions when price breaks through support or resistance levels with increased volume, expecting the move to continue.',
    keyPoints: [
      'Enter when price breaks key levels',
      'Look for volume confirmation',
      'Set stop loss on the other side of the breakout',
      'Works well with chart patterns',
      'Can result in large moves',
    ],
    difficulty: 'Intermediate',
  },
]

export default function StrategiesPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/learn" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Learn
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Trading Strategies</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover different trading strategies and find one that suits your style and schedule.
          </p>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              10 articles
            </span>
            <span>All Levels</span>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {strategies.map((strategy) => (
              <article key={strategy.id} className="rounded-xl border bg-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">{strategy.title}</h2>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    strategy.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-600' :
                    strategy.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-600' :
                    'bg-red-500/10 text-red-600'
                  }`}>
                    {strategy.difficulty}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{strategy.description}</p>
                <ul className="mt-4 space-y-1">
                  {strategy.keyPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Start Trading Today</h2>
          <p className="mt-2 text-muted-foreground">Put your strategies to the test with a free demo account.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Open Demo Account
            </Link>
            <Link href="/trading-terms-glossary" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Next: Glossary →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
