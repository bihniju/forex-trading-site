import Link from 'next/link'
import { ArrowRight, Check, Zap, TrendingUp, Shield } from 'lucide-react'

const accountTypes = [
  {
    name: 'Demo Account',
    description: 'Practice trading with virtual funds. Perfect for beginners and strategy testing.',
    price: 'Free',
    deposit: 'No deposit required',
    features: ['$10,000 virtual funds', 'All markets available', 'Real-time data', 'Unlimited time', 'No risk'],
    cta: 'Open Demo',
    href: '/accounts/demo',
    popular: false,
  },
  {
    name: 'Standard Account',
    description: 'Our most popular account type for retail traders.',
    price: '$0',
    deposit: 'Min. deposit: $0',
    features: ['Spreads from 0.1 pips', 'No commissions', '500+ instruments', 'Up to 1:500 leverage', '24/7 support'],
    cta: 'Open Standard',
    href: '/accounts/live',
    popular: true,
  },
  {
    name: 'Professional Account',
    description: 'For experienced traders seeking enhanced trading conditions.',
    price: '$0',
    deposit: 'Min. deposit: $10,000',
    features: ['Spreads from 0.0 pips', 'Raw commissions', 'Up to 1:1000 leverage', 'Dedicated account manager', 'Priority support'],
    cta: 'Open Professional',
    href: '/accounts/live',
    popular: false,
  },
]

export default function AccountsPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">Trading Accounts</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the account that suits your trading style. All accounts include access to our full range of markets.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {accountTypes.map((account) => (
              <div key={account.name} className={`rounded-xl border bg-card p-6 md:p-8 relative ${account.popular ? 'border-primary shadow-md' : ''}`}>
                {account.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <h2 className="text-xl font-bold">{account.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{account.description}</p>
                <div className="mt-6">
                  <span className="text-3xl font-bold">{account.price}</span>
                  <span className="text-sm text-muted-foreground ml-2">{account.deposit}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {account.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={account.href} className={`mt-8 block w-full rounded-md py-3 text-sm font-medium text-center transition-colors ${
                  account.popular
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border border-input bg-background hover:bg-accent hover:text-accent-foreground'
                }`}>
                  {account.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Open an Account?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto rounded-full bg-primary/10 p-3 w-fit">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold">Fast Execution</h3>
              <p className="mt-2 text-sm text-muted-foreground">Average execution speed under 40ms</p>
            </div>
            <div className="text-center">
              <div className="mx-auto rounded-full bg-primary/10 p-3 w-fit">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold">Competitive Spreads</h3>
              <p className="mt-2 text-sm text-muted-foreground">Spreads from 0.1 pips</p>
            </div>
            <div className="text-center">
              <div className="mx-auto rounded-full bg-primary/10 p-3 w-fit">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold">Regulated & Safe</h3>
              <p className="mt-2 text-sm text-muted-foreground">Segregated client funds</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
