import Link from 'next/link'
import { ArrowLeft, BarChart3, Check } from 'lucide-react'

export default function MT5Page() {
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
              <h1 className="text-4xl font-bold tracking-tight">MetaTrader 5</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                The industry-standard trading platform with advanced technical analysis, algorithmic trading, and copy trading.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  Download MT5
                </Link>
                <Link href="/register" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                  Open MT5 Account
                </Link>
              </div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 flex items-center justify-center">
              <BarChart3 className="h-48 w-48 text-primary/30" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Platform Features</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold mb-4">Technical Analysis</h3>
              <ul className="space-y-3">
                {['38+ built-in technical indicators', '44 analytical tools', '21 timeframes', 'Unlimited chart customisation', 'Multi-chart view'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Algorithmic Trading</h3>
              <ul className="space-y-3">
                {['Expert Advisors (EAs)', 'MQL5 programming language', 'Strategy Tester', 'Virtual hosting', 'Code Base marketplace'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Trading Tools</h3>
              <ul className="space-y-3">
                {['Market depth (Level II)', 'One-click trading', 'Multiple order types', 'Built-in economic calendar', 'Internal mail system'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Platform Access</h3>
              <ul className="space-y-3">
                {['Windows, macOS, Linux', 'iOS and Android apps', 'Web terminal', 'Multi-device sync', 'MAM/PAMM accounts'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
