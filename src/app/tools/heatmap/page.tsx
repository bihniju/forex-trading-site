import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import TradingViewWidget from '@/components/charts/TradingViewWidget'

const heatmapData = [
  { pair: 'EUR/USD', change: +0.12, volume: 'high' },
  { pair: 'GBP/USD', change: -0.08, volume: 'medium' },
  { pair: 'USD/JPY', change: +0.25, volume: 'high' },
  { pair: 'USD/CHF', change: -0.15, volume: 'medium' },
  { pair: 'AUD/USD', change: +0.05, volume: 'low' },
  { pair: 'USD/CAD', change: -0.22, volume: 'medium' },
  { pair: 'NZD/USD', change: +0.18, volume: 'low' },
  { pair: 'EUR/GBP', change: +0.03, volume: 'low' },
  { pair: 'EUR/JPY', change: +0.35, volume: 'high' },
  { pair: 'GBP/JPY', change: -0.12, volume: 'medium' },
  { pair: 'AUD/JPY', change: +0.28, volume: 'medium' },
  { pair: 'USD/SGD', change: -0.06, volume: 'low' },
  { pair: 'EUR/AUD', change: +0.14, volume: 'low' },
  { pair: 'GBP/AUD', change: -0.19, volume: 'low' },
  { pair: 'XAU/USD', change: +0.52, volume: 'high' },
]

function getHeatColor(change: number) {
  if (change > 0.3) return 'bg-green-600 text-white'
  if (change > 0.15) return 'bg-green-500 text-white'
  if (change > 0.05) return 'bg-green-400 text-green-900'
  if (change > -0.05) return 'bg-gray-400 text-white'
  if (change > -0.15) return 'bg-red-400 text-red-900'
  if (change > -0.3) return 'bg-red-500 text-white'
  return 'bg-red-600 text-white'
}

export default function HeatmapPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/tools" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Tools
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Market Heatmap</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Visualise currency pair performance at a glance. Green indicates gains, red indicates losses.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3 mb-8">
            <div className="lg:col-span-2 rounded-xl border bg-card p-6">
              <h2 className="text-lg font-semibold mb-4">Currency Strength Heatmap</h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {heatmapData.map((item) => (
                  <div
                    key={item.pair}
                    className={`rounded-lg p-3 text-center ${getHeatColor(item.change)} transition-colors`}
                  >
                    <div className="text-xs font-medium opacity-80">{item.pair}</div>
                    <div className="text-lg font-bold">
                      {item.change > 0 ? '+' : ''}{item.change.toFixed(2)}%
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="h-3 w-3 rounded bg-red-500" /> Loss
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-3 w-3 rounded bg-gray-400" /> Neutral
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-3 w-3 rounded bg-green-500" /> Gain
                </span>
              </div>
            </div>

            <div className="rounded-xl border bg-card p-6">
              <h2 className="text-lg font-semibold mb-4">Top Movers</h2>
              <div className="space-y-3">
                {[...heatmapData]
                  .sort((a, b) => Math.abs(b.change) - Math.abs(a.change))
                  .slice(0, 5)
                  .map((item) => (
                    <div key={item.pair} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                      <span className="font-medium text-sm">{item.pair}</span>
                      <span className={`text-sm font-bold ${item.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {item.change > 0 ? '+' : ''}{item.change.toFixed(2)}%
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold mb-4">EUR/USD Chart</h2>
            <TradingViewWidget symbol="FX:EURUSD" />
          </div>
        </div>
      </section>
    </div>
  )
}
