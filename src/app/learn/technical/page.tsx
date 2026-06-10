import Link from 'next/link'
import { ArrowLeft, Clock, ChevronRight } from 'lucide-react'

const topics = [
  {
    id: 1,
    title: 'Introduction to Technical Analysis',
    description: 'Technical analysis is the study of price movements using charts. It helps traders identify patterns and predict future price directions based on historical data.',
    keyPoints: [
      'Price action is the foundation of technical analysis',
      'Markets can be analyzed through patterns, trends, and indicators',
      'Technical analysis works across all timeframes',
      'Combining multiple tools increases accuracy',
    ],
  },
  {
    id: 2,
    title: 'Support and Resistance Levels',
    description: 'Support is a price level where buying pressure is strong enough to prevent further decline. Resistance is where selling pressure prevents further price increases.',
    keyPoints: [
      'Support: Price floor where buyers step in',
      'Resistance: Price ceiling where sellers appear',
      'Broken support becomes resistance (and vice versa)',
      'Key levels are more significant on higher timeframes',
    ],
  },
  {
    id: 3,
    title: 'Trend Lines and Channels',
    description: 'Trend lines connect highs or lows to visualize market direction. Channels are parallel lines that contain price action within a defined range.',
    keyPoints: [
      'Uptrend: Higher highs and higher lows',
      'Downtrend: Lower highs and lower lows',
      'Sideways: Range-bound between support and resistance',
      'Channel trading works well in ranging markets',
    ],
  },
  {
    id: 4,
    title: 'Moving Averages',
    description: 'Moving averages smooth out price data to identify trends. They calculate the average price over a specific number of periods.',
    keyPoints: [
      'SMA (Simple Moving Average): Equal weight to all periods',
      'EMA (Exponential Moving Average): More weight to recent prices',
      'Common periods: 20, 50, 100, 200',
      'Crossover strategies use two moving averages',
    ],
  },
  {
    id: 5,
    title: 'RSI and MACD Indicators',
    description: 'RSI measures momentum and identifies overbought/oversold conditions. MACD shows trend direction and momentum through signal line crossovers.',
    keyPoints: [
      'RSI above 70 = overbought, below 30 = oversold',
      'MACD bullish when MACD line crosses above signal line',
      'Divergence signals potential reversals',
      'Use indicators alongside price action',
    ],
  },
  {
    id: 6,
    title: 'Candlestick Patterns',
    description: 'Japanese candlestick patterns provide visual cues about market sentiment and potential price reversals or continuations.',
    keyPoints: [
      'Doji: Indecision in the market',
      'Hammer/Pin Bar: Potential reversal signal',
      'Engulfing Pattern: Strong momentum shift',
      'Morning/Evening Star: Three-candle reversal patterns',
    ],
  },
]

export default function TechnicalPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/learn" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Learn
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Technical Analysis</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Learn to read charts, identify patterns, and use indicators to make informed trading decisions.
          </p>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              15 articles
            </span>
            <span>Intermediate Level</span>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          {topics.map((topic) => (
            <article key={topic.id} className="rounded-xl border bg-card p-6 md:p-8">
              <h2 className="text-2xl font-bold">{topic.title}</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{topic.description}</p>
              <ul className="mt-6 space-y-2">
                {topic.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <ChevronRight className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Practice Your Analysis</h2>
          <p className="mt-2 text-muted-foreground">Open a demo account and apply your technical analysis skills risk-free.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Open Demo Account
            </Link>
            <Link href="/learn/strategies" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Next: Trading Strategies →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
