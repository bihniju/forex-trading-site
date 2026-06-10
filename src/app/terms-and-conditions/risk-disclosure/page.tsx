import Link from 'next/link'
import { ArrowLeft, AlertTriangle, TrendingDown, Zap, BarChart3, Monitor, ShieldAlert } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const riskCategories = [
  {
    icon: TrendingDown,
    title: 'CFD Trading Risks',
    color: 'bg-red-500/10 text-red-600',
    points: [
      'CFDs are complex financial instruments. Before trading, you should ensure you understand how they work and the associated risks.',
      'CFD trading carries a high risk of losing money rapidly due to leverage. You may lose more than your initial deposit.',
      'The price of CFDs is derived from the price of an underlying asset (e.g., a currency pair, commodity, or index). CFD prices may not reflect the underlying market price exactly.',
      'CFDs are not suitable for long-term investment. They are designed for short-term trading and speculative purposes.',
      'You should not invest in CFDs unless you have sufficient knowledge and experience to understand the risks involved.',
    ],
  },
  {
    icon: Zap,
    title: 'Leverage Risks',
    color: 'bg-orange-500/10 text-orange-600',
    points: [
      'Leverage allows you to control a large position with a relatively small amount of capital. While this can magnify profits, it can equally magnify losses.',
      'A small adverse price movement can result in losses that exceed your initial deposit.',
      'Leveraged trading requires you to maintain margin in your account. If your account balance falls below the required margin level, your positions may be forcibly closed (liquidated) at a loss.',
      'High leverage ratios increase both the potential for profit and the potential for significant loss. You should only use leverage if you fully understand the implications.',
    ],
  },
  {
    icon: BarChart3,
    title: 'Market Risks',
    color: 'bg-blue-500/10 text-blue-600',
    points: [
      'Financial markets are inherently volatile and subject to rapid and unpredictable price movements.',
      'Economic data releases, interest rate decisions, geopolitical events, and changes in market sentiment can cause significant price gaps and increased volatility.',
      'During major news events or market openings, prices may gap significantly from previous levels, potentially triggering stop-loss orders at worse-than-expected prices (slippage).',
      'Certain market conditions, including periods of low liquidity, may result in wider spreads and difficulty executing trades at desired prices.',
      'Correlation between assets may change during periods of stress, causing portfolio risks to increase beyond expected levels.',
    ],
  },
  {
    icon: Monitor,
    title: 'Technology Risks',
    color: 'bg-purple-500/10 text-purple-600',
    points: [
      'Electronic trading systems, including our platform and internet connectivity, may experience delays, interruptions, or failures.',
      'Hardware or software failures, power outages, or network issues may prevent you from executing trades or managing your positions in a timely manner.',
      'While TradeCircle invests heavily in technology infrastructure, we cannot guarantee uninterrupted access to our trading platform.',
      'You should maintain alternative means of accessing your account and managing your positions in case of technology failures.',
    ],
  },
  {
    icon: ShieldAlert,
    title: 'Derivatives Risks',
    color: 'bg-primary/10 text-primary',
    points: [
      'Derivatives, including CFDs and other leveraged products, are complex instruments that may involve obligations to make or receive delivery of the underlying asset.',
      'The value of derivatives is affected by changes in the price, volatility, and time to expiry of the underlying asset.',
      'Some derivative products may have limited liquidity, making it difficult to close positions at favourable prices.',
      'Counterparty risk exists in all derivative transactions. While TradeCircle mitigates this through segregation of funds and regulatory compliance, the risk cannot be entirely eliminated.',
    ],
  },
]

const additionalWarnings = [
  {
    title: 'Not Investment Advice',
    text: 'The information provided on our platform is for general informational and educational purposes only. It does not constitute investment advice, financial advice, trading advice, or any other form of professional advice. You should consult with a qualified financial advisor before making any investment decisions.',
  },
  {
    title: 'Past Performance',
    text: 'Past performance is not indicative of future results. Any historical data, backtesting results, or simulated trading results presented on the platform should not be relied upon as a guarantee or prediction of future performance.',
  },
  {
    title: 'Affordability',
    text: 'You should only trade with funds that you can afford to lose. Trading should not be considered a savings or investment vehicle for essential financial goals such as retirement, education, or emergency funds. Never trade with borrowed money or money that is needed for essential living expenses.',
  },
  {
    title: 'Psychological Impact',
    text: 'Trading can be emotionally demanding. The pressure of managing leveraged positions, coupled with the potential for significant financial losses, can cause stress and anxiety. Be aware of the psychological impact of trading and seek support if needed.',
  },
]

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
          <p className="mt-4 text-lg text-muted-foreground">
            Important information about the risks associated with trading financial instruments through TradeCircle.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-2 border-yellow-500/50 bg-yellow-500/5 p-6 mb-12">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-yellow-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-semibold">Risk Warning</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  CFDs are complex instruments with a high risk of losing money rapidly due to leverage. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. <strong>Between 74-89% of retail investor accounts lose money when trading CFDs.</strong> You should consider whether you can afford to take the high risk of losing your money.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {riskCategories.map((category) => (
              <Card key={category.title}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`rounded-lg p-2 ${category.color}`}>
                      <category.icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {category.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Additional Warnings</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {additionalWarnings.map((warning) => (
              <div key={warning.title} className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">{warning.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{warning.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Need More Information?</h2>
          <p className="mt-2 text-muted-foreground">We encourage you to seek independent financial advice before trading.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" size="lg">
              <Link href="/contact-us">Contact Us</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/responsible">Responsible Trading</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
