import Link from 'next/link'
import { ArrowLeft, Check } from 'lucide-react'

export default function LiveAccountPage() {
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
              <h1 className="text-4xl font-bold tracking-tight">Live Trading Account</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Open a live account and trade real markets with competitive spreads and fast execution.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  Open Live Account
                </Link>
                <Link href="/accounts/demo" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                  Try Demo First
                </Link>
              </div>
            </div>
            <div className="rounded-xl border bg-card p-8">
              <h2 className="text-xl font-bold mb-4">Account Benefits</h2>
              <ul className="space-y-3">
                {['Spreads from 0.1 pips', 'No minimum deposit', '500+ trading instruments', 'Up to 1:1000 leverage', 'Instant deposits', 'Fast withdrawals', '24/7 support', 'Negative balance protection'].map((f) => (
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
