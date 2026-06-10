import Link from 'next/link'
import { ArrowLeft, Check } from 'lucide-react'

export default function DemoAccountPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/accounts" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Accounts
          </Link>
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Demo Account</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Practice trading risk-free with $10,000 in virtual funds. Perfect for learning the markets and testing strategies.
              </p>
              <Link href="/register" className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                Open Free Demo Account
              </Link>
            </div>
            <div className="rounded-xl border bg-card p-8">
              <h2 className="text-xl font-bold mb-4">Demo Account Features</h2>
              <ul className="space-y-3">
                {['$10,000 virtual funds', 'Real-time market data', 'All trading instruments', 'Full charting tools', 'No risk involved', 'Unlimited duration', 'Instant account creation', 'Same conditions as live'].map((f) => (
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
