import Link from 'next/link'
import { ArrowLeft, Globe, Check } from 'lucide-react'

export default function TradingViewPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/platforms" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Platforms
          </Link>
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">TradingView Integration</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Access advanced charting and analysis powered by TradingView. Trade directly from TradingView charts with our broker integration.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  Connect Account
                </Link>
                <Link href="https://www.tradingview.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                  Open TradingView
                </Link>
              </div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 flex items-center justify-center">
              <Globe className="h-48 w-48 text-primary/30" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Why TradingView?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: '100,000+ Indicators', description: 'Access the largest library of indicators and strategies created by the trading community.' },
              { title: 'Social Trading', description: 'Follow other traders, share ideas, and learn from the community.' },
              { title: 'Multi-Chart Layout', description: 'View multiple instruments simultaneously with customisable chart layouts.' },
              { title: 'Custom Scripts', description: 'Create and test custom indicators and strategies using Pine Script.' },
              { title: 'Advanced Alerts', description: 'Set price, indicator, and strategy alerts with push notifications.' },
              { title: 'Broader Markets', description: 'Access stocks, crypto, forex, futures, and more from a single platform.' },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border bg-card p-6">
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">How to Connect</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { step: 1, title: 'Open Account', description: 'Create your TradeCircle account and complete verification.' },
              { step: 2, title: 'Link in TradingView', description: 'Select TradeCircle as your broker in TradingView and log in.' },
              { step: 3, title: 'Start Trading', description: 'Place trades directly from TradingView charts.' },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold">
                  {s.step}
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
