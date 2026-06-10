import Link from 'next/link'
import { ArrowRight, Monitor, Smartphone, BarChart3, Globe } from 'lucide-react'

const platforms = [
  {
    icon: Monitor,
    name: 'Web Trader',
    description: 'Trade directly from your browser with no downloads required. Full charting, analysis tools, and one-click execution.',
    href: '/platforms/web-trader',
    features: ['No download required', 'Advanced charting', 'One-click trading', 'Works on any device'],
  },
  {
    icon: Smartphone,
    name: 'Mobile App',
    description: 'Trade on the go with our iOS and Android apps. Full account management and real-time market data in your pocket.',
    href: '/platforms/mobile',
    features: ['iOS & Android', 'Push notifications', 'Biometric login', 'Full account access'],
  },
  {
    icon: BarChart3,
    name: 'MetaTrader 5',
    description: 'Industry-standard platform with Expert Advisors, custom indicators, and advanced technical analysis tools.',
    href: '/platforms/mt5',
    features: ['Expert Advisors', 'Custom indicators', '38+ technical tools', 'Multi-currency'],
  },
  {
    icon: Globe,
    name: 'TradingView',
    description: 'Advanced charting and analysis powered by TradingView. Trade directly from TradingView charts.',
    href: '/platforms/tradingview',
    features: ['100k+ indicators', 'Social trading', 'Custom scripts', 'Multi-chart layout'],
  },
]

export default function PlatformsPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight">Trading Platforms</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Choose the platform that suits your trading style. All platforms offer the same competitive spreads and fast execution.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {platforms.map((platform) => (
              <Link
                key={platform.name}
                href={platform.href}
                className="group rounded-xl border bg-card p-6 md:p-8 transition-all hover:border-primary/50 hover:shadow-md"
              >
                <platform.icon className="h-10 w-10 text-primary" />
                <h2 className="mt-4 text-2xl font-bold group-hover:text-primary transition-colors">
                  {platform.name}
                </h2>
                <p className="mt-2 text-muted-foreground">{platform.description}</p>
                <ul className="mt-6 grid grid-cols-2 gap-2">
                  {platform.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
                  Learn more <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Not Sure Which Platform?</h2>
          <p className="mt-2 text-muted-foreground">Try them all with a free demo account.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Open Demo Account
            </Link>
            <Link href="/contact-us" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
