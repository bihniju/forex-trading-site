import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Terms & Conditions</h1>
          <p className="mt-4 text-lg text-muted-foreground">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 prose prose-gray dark:prose-invert max-w-none">
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using the TradeCircle trading platform and services (&quot;Services&quot;), you agree to be bound by these Terms & Conditions (&quot;Terms&quot;). If you do not agree to these Terms, you must not use our Services.</p>

          <h2>2. Eligibility</h2>
          <p>To use our Services, you must be at least 18 years of age and have the legal capacity to enter into a binding agreement. Our Services are not available to residents of certain jurisdictions where CFD trading is prohibited.</p>

          <h2>3. Account Registration</h2>
          <p>To access our trading services, you must create an account by providing accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</p>

          <h2>4. Trading Conditions</h2>
          <p>Trading involves significant risk of loss. You acknowledge that:</p>
          <ul>
            <li>CFDs are complex instruments and carry a high risk of losing money rapidly due to leverage</li>
            <li>Past performance is not indicative of future results</li>
            <li>You should only trade with money you can afford to lose</li>
            <li>We do not provide investment advice</li>
          </ul>

          <h2>5. Deposits and Withdrawals</h2>
          <p>You may deposit funds using approved payment methods. Withdrawals will be processed to the same method used for deposit where possible. We reserve the right to apply fees for certain transactions as outlined in our Fee Schedule.</p>

          <h2>6. Spread and Commission</h2>
          <p>Trading costs include spreads and may include commissions on certain account types. Spreads are variable and may widen during periods of low liquidity or high volatility.</p>

          <h2>7. Leverage and Margin</h2>
          <p>Leverage allows you to control larger positions with smaller capital. Higher leverage amplifies both profits and losses. We reserve the right to change leverage settings based on market conditions.</p>

          <h2>8. Risk Disclosure</h2>
          <p>Before trading, you must read and acknowledge our Risk Disclosure statement, which details the risks associated with leveraged trading products.</p>

          <h2>9. Intellectual Property</h2>
          <p>All content, trademarks, and intellectual property on our platform are owned by TradeCircle or its licensors. You may not reproduce, distribute, or create derivative works without our written consent.</p>

          <h2>10. Limitation of Liability</h2>
          <p>TradeCircle shall not be liable for any losses arising from market fluctuations, system failures, or events beyond our reasonable control.</p>

          <h2>11. Amendments</h2>
          <p>We reserve the right to modify these Terms at any time. Material changes will be communicated via email or through our platform.</p>

          <h2>12. Governing Law</h2>
          <p>These Terms are governed by the laws of England and Wales. Any disputes shall be resolved through binding arbitration in London.</p>
        </div>
      </section>
    </div>
  )
}
