import Link from 'next/link'
import { ArrowLeft, Monitor, Download, Check } from 'lucide-react'

export default function WebTraderPage() {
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
              <h1 className="text-4xl font-bold tracking-tight">Web Trader</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Trade directly from your browser with no downloads required. Our Web Trader offers a full-featured trading experience.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  Start Trading Now
                </Link>
                <Link href="/register" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                  Try Demo
                </Link>
              </div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 flex items-center justify-center">
              <Monitor className="h-48 w-48 text-primary/30" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Features</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Advanced Charting', description: 'Multiple chart types, 80+ indicators, and drawing tools for technical analysis.' },
              { title: 'One-Click Trading', description: 'Execute trades instantly with one-click execution for fast market entry.' },
              { title: 'Real-Time Data', description: 'Live streaming prices for all trading instruments with minimal latency.' },
              { title: 'Customisable Interface', description: 'Personalise your workspace with drag-and-drop panels and layouts.' },
              { title: 'Risk Management Tools', description: 'Built-in stop loss, take profit, and trailing stop functionality.' },
              { title: 'Multiple Order Types', description: 'Market, limit, stop, and conditional orders supported.' },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border bg-card p-6">
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
