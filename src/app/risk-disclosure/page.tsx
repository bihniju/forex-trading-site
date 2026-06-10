import Link from 'next/link'
import { ArrowLeft, AlertTriangle } from 'lucide-react'

export default function RiskDisclosurePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Risk Disclosure</h1>
          <p className="mt-4 text-lg text-muted-foreground">Important information about the risks of trading</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-2 border-yellow-500/50 bg-yellow-500/5 p-6 mb-12">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-yellow-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-semibold">Risk Warning</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  CFDs are complex instruments with a high risk of losing money rapidly due to leverage. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
                </p>
              </div>
            </div>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <h2>General Risk Warning</h2>
            <p>Trading leveraged products such as CFDs carries significant risk and may not be suitable for all investors. Before trading, you should carefully consider your investment objectives, level of experience, and risk appetite.</p>

            <h2>Leverage Risk</h2>
            <p>Leverage amplifies both profits and losses. While leverage can increase your potential returns, it can also magnify your losses beyond your initial investment. You may lose more than your deposited funds.</p>

            <h2>Market Risk</h2>
            <p>Financial markets are volatile and subject to rapid price movements. Factors such as economic data, political events, and market sentiment can cause significant and unpredictable price changes.</p>

            <h2>Liquidity Risk</h2>
            <p>During periods of low liquidity, spreads may widen significantly and it may be difficult to execute trades at your desired price. Slippage may occur, resulting in trades being executed at prices different from those quoted.</p>

            <h2>Counterparty Risk</h2>
            <p>There is a risk that the counterparty to a trade may default on their obligations. We mitigate this risk through segregated client funds and regulatory compliance.</p>

            <h2>Technology Risk</h2>
            <p>Electronic trading systems may experience delays, interruptions, or failures. While we invest heavily in technology infrastructure, we cannot guarantee uninterrupted service.</p>

            <h2>Not Investment Advice</h2>
            <p>The information provided on our platform is for general informational purposes only and does not constitute investment advice. You should consult with a qualified financial advisor before making investment decisions.</p>

            <h2>Affordability</h2>
            <p>You should only trade with funds that you can afford to lose. Trading should not be considered a savings or investment vehicle for essential financial goals such as retirement or education.</p>

            <h2>Past Performance</h2>
            <p>Past performance is not indicative of future results. Historical data and backtesting results do not guarantee future performance.</p>

            <h2>Additional Information</h2>
            <p>Before opening an account, we encourage you to read our Terms & Conditions and Client Agreement. If you have any questions about the risks involved, please contact our support team.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
