import Link from 'next/link'
import { ArrowLeft, Check, Shield, Zap, DollarSign, Headphones, Globe, Lock } from 'lucide-react'

const advantages = [
  {
    icon: Shield,
    title: 'Regulated & Secure',
    description: 'Licensed by tier-1 regulators including FCA, CySEC, and ASIC. Client funds held in segregated accounts.',
  },
  {
    icon: Zap,
    title: 'Lightning Execution',
    description: 'Average execution speed under 40ms. No requotes, no rejections. Your trades are executed instantly.',
  },
  {
    icon: DollarSign,
    title: 'Competitive Spreads',
    description: 'Spreads as low as 0.1 pips on major pairs. No hidden fees, transparent pricing.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Multilingual support team available around the clock via live chat, phone, and email.',
  },
  {
    icon: Globe,
    title: 'Global Markets',
    description: 'Trade 500+ instruments across Forex, Stocks, Commodities, Indices, and Crypto.',
  },
  {
    icon: Lock,
    title: 'Negative Balance Protection',
    description: 'You can never lose more than your account balance. Our negative balance protection keeps you safe.',
  },
]

const comparison = [
  { feature: 'Spreads from', alpha: '0.1 pips', competitor1: '0.2 pips', competitor2: '0.3 pips' },
  { feature: 'Execution speed', alpha: '< 40ms', competitor1: '100ms', competitor2: '150ms' },
  { feature: 'Max leverage', alpha: '1:1000', competitor1: '1:500', competitor2: '1:200' },
  { feature: 'Minimum deposit', alpha: '$0', competitor1: '$100', competitor2: '$250' },
  { feature: 'Trading instruments', alpha: '500+', competitor1: '300+', competitor2: '200+' },
  { feature: 'Demo account', alpha: 'Yes', competitor1: 'Yes', competitor2: 'Yes' },
]

export default function WhyUsPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/who-we-are" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to About
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Why Choose TradeCircle</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            We provide the tools, technology, and support you need to succeed in the markets.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((advantage) => (
              <div key={advantage.title} className="rounded-xl border bg-card p-6">
                <div className="rounded-full bg-primary/10 p-3 w-fit">
                  <advantage.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{advantage.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How We Compare</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold text-primary">TradeCircle</th>
                  <th className="text-center py-4 px-4 font-semibold text-muted-foreground">Competitor A</th>
                  <th className="text-center py-4 px-4 font-semibold text-muted-foreground">Competitor B</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature} className="border-b">
                    <td className="py-4 px-4 text-muted-foreground">{row.feature}</td>
                    <td className="py-4 px-4 text-center font-medium">
                      <span className="inline-flex items-center gap-1">
                        <Check className="h-4 w-4 text-green-500" />
                        {row.alpha}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{row.competitor1}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{row.competitor2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Experience the Difference</h2>
          <p className="mt-2 text-muted-foreground">Open a free demo account and see why traders choose TradeCircle.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Open Free Account
            </Link>
            <Link href="/contact-us" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
