import Link from 'next/link'
import { ArrowLeft, Shield, TrendingDown, Clock, Ban, AlertTriangle, Wallet, Target, BookOpen } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const tips = [
  {
    icon: Target,
    title: 'Set Clear Goals',
    description: 'Define your trading objectives before you start. Know your financial goals, risk tolerance, and time horizon. Never trade without a plan.',
  },
  {
    icon: Wallet,
    title: 'Only Risk What You Can Afford to Lose',
    description: 'Never trade with money you cannot afford to lose. Never use borrowed funds or money needed for essential expenses like rent, bills, or education.',
  },
  {
    icon: TrendingDown,
    title: 'Use Stop-Loss Orders',
    description: 'Always use stop-loss orders to limit potential losses. A stop-loss automatically closes your position when the market moves against you by a predetermined amount.',
  },
  {
    icon: BookOpen,
    title: 'Educate Yourself',
    description: 'Take time to learn about the markets, trading strategies, and risk management before placing real trades. Use our free educational resources.',
  },
  {
    icon: Clock,
    title: 'Take Breaks',
    description: 'Trading can be emotionally demanding. Take regular breaks from the screen to clear your mind and avoid impulsive decisions driven by emotions.',
  },
  {
    icon: AlertTriangle,
    title: 'Avoid Emotional Trading',
    description: 'Do not trade when you are stressed, tired, or upset. Fear and greed are the biggest enemies of a trader. Stick to your trading plan.',
  },
]

const riskManagementTools = [
  {
    title: 'Stop-Loss Orders',
    description: 'Set a predefined exit point for every trade. This limits your maximum loss on any single position and removes the need to make emotional decisions in the heat of the moment.',
    action: 'Available on all trading platforms',
  },
  {
    title: 'Take-Profit Orders',
    description: 'Lock in profits automatically when your trade reaches a target level. This helps you avoid the temptation to hold positions for too long.',
    action: 'Available on all trading platforms',
  },
  {
    title: 'Position Sizing',
    description: 'Calculate the appropriate trade size based on your account balance and risk tolerance. A common rule is to risk no more than 1-2% of your account on any single trade.',
    action: 'Use our trading calculator',
  },
  {
    title: 'Maximum Leverage Limits',
    description: 'Choose an account type with leverage levels appropriate for your experience and risk appetite. Lower leverage reduces both potential profit and potential loss.',
    action: 'Configure in account settings',
  },
]

const selfExclusionOptions = [
  {
    title: 'Deposit Limits',
    description: 'Set daily, weekly, or monthly limits on the amount you can deposit into your account. Once a limit is reached, you will not be able to deposit further until the limit resets.',
    icon: Wallet,
  },
  {
    title: 'Loss Limits',
    description: 'Set a maximum loss amount per day, week, or month. When this threshold is reached, trading will be restricted for the remainder of the period.',
    icon: TrendingDown,
  },
  {
    title: 'Trading Session Limits',
    description: 'Set time limits on your trading sessions. Receive alerts when you have been trading for a specified duration to help manage fatigue.',
    icon: Clock,
  },
  {
    title: 'Self-Exclusion',
    description: 'Temporarily or permanently exclude yourself from trading. During a self-exclusion period, you will not be able to access your account or place trades.',
    icon: Ban,
  },
]

export default function ResponsibleTradingPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">Secure &amp; Responsible Trading</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              At TradeCircle, we believe that successful trading starts with responsible practices. We are committed to providing you with the tools, knowledge, and support to trade safely.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-2 border-yellow-500/50 bg-yellow-500/5 p-6 mb-12">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-yellow-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-semibold">Remember</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  CFDs are complex instruments with a high risk of losing money rapidly due to leverage. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. Only trade with funds you can afford to lose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">Responsible Trading Tips</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Follow these practical guidelines to protect yourself and trade more effectively.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip) => (
              <Card key={tip.title}>
                <CardHeader>
                  <div className="rounded-full bg-primary/10 p-2 w-fit mb-2">
                    <tip.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">Risk Management Tools</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              TradeCircle provides built-in risk management features to help you control your exposure.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {riskManagementTools.map((tool) => (
              <div key={tool.title} className="rounded-xl border bg-card p-6">
                <h3 className="text-lg font-semibold mb-2">{tool.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{tool.description}</p>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-primary">{tool.action}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">Self-Exclusion &amp; Limits</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Take control of your trading with these protective measures. You can configure these settings in your account dashboard or contact our support team for assistance.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {selfExclusionOptions.map((option) => (
              <Card key={option.title}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <option.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-base">{option.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{option.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-6">
            <div className="flex items-start gap-3">
              <Shield className="h-6 w-6 text-primary shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-semibold">Need Help?</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  If you feel that your trading is becoming a problem, please reach out to us. We are here to help. You can also contact professional support organisations such as Gamblers Anonymous or the National Council on Problem Gambling for confidential assistance.
                </p>
                <div className="mt-4">
                  <Button asChild variant="default">
                    <Link href="/contact-us">Contact Support</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Start Trading Responsibly</h2>
          <p className="mt-2 text-muted-foreground">Open a demo account to practise risk-free before trading with real funds.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" size="lg">
              <Link href="/accounts/demo">Open Demo Account</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/learn/basics">Learn the Basics</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
