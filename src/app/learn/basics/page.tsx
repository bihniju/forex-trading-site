import Link from 'next/link'
import { ArrowLeft, Clock, ChevronRight } from 'lucide-react'

const topics = [
  {
    id: 1,
    title: 'What is Forex Trading?',
    description: 'The foreign exchange market (Forex or FX) is the largest and most liquid financial market in the world. It involves the buying and selling of currencies with the aim of making a profit from fluctuations in exchange rates.',
    keyPoints: [
      'Forex trades are done in currency pairs (e.g., EUR/USD)',
      'The market operates 24 hours a day, 5 days a week',
      'Daily trading volume exceeds $6.6 trillion',
      'Traders profit from currency price movements',
    ],
  },
  {
    id: 2,
    title: 'How Currency Pairs Work',
    description: 'In Forex, currencies are traded in pairs. The first currency is the base currency, and the second is the quote currency. The exchange rate shows how much of the quote currency you need to buy one unit of the base currency.',
    keyPoints: [
      'Major pairs include EUR/USD, GBP/USD, USD/JPY',
      'Minor pairs (crosses) don\'t include USD',
      'Exotic pairs include one major and one emerging market currency',
      'The spread is the difference between bid and ask price',
    ],
  },
  {
    id: 3,
    title: 'Bid and Ask Prices',
    description: 'Every currency pair has two prices: the bid (sell) price and the ask (buy) price. The bid is what buyers are willing to pay, while the ask is what sellers want to receive.',
    keyPoints: [
      'Bid price: The price at which you can sell',
      'Ask price: The price at which you can buy',
      'Spread: The difference between bid and ask',
      'Tighter spreads mean lower trading costs',
    ],
  },
  {
    id: 4,
    title: 'Understanding Leverage',
    description: 'Leverage allows you to control a larger position with a smaller amount of capital. For example, with 1:100 leverage, you can control $100,000 with just $1,000.',
    keyPoints: [
      'Magnifies both profits and losses',
      'Common leverage ratios: 1:50, 1:100, 1:500',
      'Higher leverage = higher risk',
      'Always use proper risk management',
    ],
  },
  {
    id: 5,
    title: 'Lots and Position Sizing',
    description: 'Trading volumes are measured in lots. A standard lot is 100,000 units of the base currency. Mini lots (10,000) and micro lots (1,000) are also available.',
    keyPoints: [
      'Standard lot: 100,000 units',
      'Mini lot: 10,000 units',
      'Micro lot: 1,000 units',
      'Nano lot: 100 units (some brokers)',
    ],
  },
  {
    id: 6,
    title: 'Long vs Short Positions',
    description: 'Going long means buying a currency pair expecting it to rise. Going short means selling a currency pair expecting it to fall.',
    keyPoints: [
      'Long: Buy low, sell high',
      'Short: Sell high, buy low',
      'Both directions offer profit opportunities',
      'You can profit in both rising and falling markets',
    ],
  },
]

export default function BasicsPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/learn" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Learn
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Trading Basics</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know before placing your first trade.
          </p>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              12 articles
            </span>
            <span>Beginner Level</span>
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
          <h2 className="text-2xl font-bold">Ready to Start?</h2>
          <p className="mt-2 text-muted-foreground">Practice what you&apos;ve learned with a free demo account.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Open Demo Account
            </Link>
            <Link href="/learn/technical" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Next: Technical Analysis →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
