import Link from 'next/link'
import {
  ArrowRight,
  Zap,
  Headphones,
  Shield,
  LayoutGrid,
  BarChart3,
  Check,
  Clock,
  Globe,
  DollarSign,
  Users,
  Award,
} from 'lucide-react'

const reasons = [
  {
    icon: DollarSign,
    title: 'Competitive Spreads',
    description:
      'Trade with spreads as low as 0.1 pips on major forex pairs. Transparent pricing with no hidden fees or commissions.',
  },
  {
    icon: Zap,
    title: 'Fast Execution',
    description:
      'Average execution speed under 40 milliseconds. No requotes, no rejections — your trades are filled instantly.',
  },
  {
    icon: Headphones,
    title: '24/7 Client Support',
    description:
      'Our multilingual support team is available around the clock via live chat, phone, and email in 20+ languages.',
  },
  {
    icon: Shield,
    title: 'Regulated & Secure',
    description:
      'Licensed by tier-1 regulators including FCA, CySEC, and ASIC. Client funds held in segregated bank accounts.',
  },
  {
    icon: LayoutGrid,
    title: 'Multiple Platforms',
    description:
      'Choose from our web trader, mobile app, MetaTrader 5, or TradingView integration — trade your way.',
  },
  {
    icon: BarChart3,
    title: 'Wide Range of Markets',
    description:
      'Access 500+ instruments across forex, stocks, commodities, indices, cryptocurrencies, and synthetic indices.',
  },
]

const stats = [
  { value: '0.1', suffix: 'pips', label: 'Lowest Spreads' },
  { value: '<40', suffix: 'ms', label: 'Execution Speed' },
  { value: '500', suffix: '+', label: 'Trading Instruments' },
  { value: '24/7', suffix: '', label: 'Client Support' },
]

const comparison = [
  { feature: 'Spreads from', tc: '0.1 pips', c1: '0.2 pips', c2: '0.3 pips' },
  { feature: 'Execution speed', tc: '< 40ms', c1: '100ms', c2: '150ms' },
  { feature: 'Maximum leverage', tc: '1:1000', c1: '1:500', c2: '1:200' },
  { feature: 'Minimum deposit', tc: '$0', c1: '$100', c2: '$250' },
  { feature: 'Trading instruments', tc: '500+', c1: '300+', c2: '200+' },
  { feature: 'Demo account', tc: 'Free', c1: 'Free', c2: 'Free' },
  { feature: 'Negative balance protection', tc: 'Yes', c1: 'Yes', c2: 'No' },
  { feature: 'Copy trading', tc: 'Yes', c1: 'No', c2: 'Yes' },
]

export default function WhyChooseUsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">Why Choose TradeCircle</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We provide the technology, pricing, and support that traders need to succeed —
              whether you&apos;re just starting out or you&apos;re a seasoned professional.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-white">
                  {stat.value}
                  <span className="text-[#ff4758]">{stat.suffix}</span>
                </div>
                <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Reasons */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">6 Reasons to Trade with Us</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a successful trading experience, all in one place.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="rounded-xl border bg-card p-6 hover:shadow-lg transition-all hover:border-[#ff4758]/20"
              >
                <div className="rounded-full bg-[#ff4758]/10 p-3 w-fit">
                  <reason.icon className="h-6 w-6 text-[#ff4758]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{reason.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How We Compare</h2>
          <div className="overflow-x-auto rounded-xl border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left py-4 px-6 font-semibold">Feature</th>
                  <th className="text-center py-4 px-6 font-semibold text-[#ff4758]">TradeCircle</th>
                  <th className="text-center py-4 px-6 font-semibold text-muted-foreground">Competitor A</th>
                  <th className="text-center py-4 px-6 font-semibold text-muted-foreground">Competitor B</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature} className="border-b last:border-0">
                    <td className="py-4 px-6 text-muted-foreground">{row.feature}</td>
                    <td className="py-4 px-6 text-center font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-green-500" />
                        {row.tc}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center text-muted-foreground">{row.c1}</td>
                    <td className="py-4 px-6 text-center text-muted-foreground">{row.c2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Built for Every Trader</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Whether you&apos;re a beginner exploring the markets for the first time or a
                professional managing large portfolios, TradeCircle adapts to your needs.
                Our tiered account system means you only pay for the features you need.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Start with a free demo account to practice with virtual funds, then upgrade
                to a live account with zero minimum deposit. As you grow, unlock tighter
                spreads, higher leverage, and dedicated account management.
              </p>
              <div className="space-y-3">
                {[
                  'Free demo account with $10,000 virtual funds',
                  'No minimum deposit on standard accounts',
                  'Negative balance protection included',
                  'Segregated client funds at tier-1 banks',
                  'Copy trading and social features',
                  'Advanced risk management tools',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-[#ff4758] shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-card border p-6">
                <Clock className="h-8 w-8 text-[#ff4758] mb-3" />
                <h4 className="font-semibold">Lightning Fast</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Sub-40ms execution on all order types
                </p>
              </div>
              <div className="rounded-xl bg-card border p-6">
                <Globe className="h-8 w-8 text-[#ff4758] mb-3" />
                <h4 className="font-semibold">Global Markets</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Trade across 5 global asset classes
                </p>
              </div>
              <div className="rounded-xl bg-card border p-6">
                <Users className="h-8 w-8 text-[#ff4758] mb-3" />
                <h4 className="font-semibold">3M+ Traders</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Trusted by millions worldwide
                </p>
              </div>
              <div className="rounded-xl bg-card border p-6">
                <Award className="h-8 w-8 text-[#ff4758] mb-3" />
                <h4 className="font-semibold">Award Winning</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  50+ industry awards and accolades
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Experience the Difference</h2>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Open a free demo account and see why millions of traders choose TradeCircle.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
            >
              Open Free Account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-transparent px-8 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
