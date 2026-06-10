import Link from 'next/link';
import {
  ArrowRight,
  Shield,
  Clock,
  TrendingUp,
  BarChart3,
  Zap,
  Target,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const optionTypes = [
  {
    name: 'Digital Options',
    description: 'Predict whether the price will be above or below a set level at expiry. Known payout — fixed return on successful trades.',
    icon: Target,
    highlights: ['Fixed payout structure', 'Multiple expiry times', 'Simple up/down prediction'],
    accent: 'from-[#ff4758] to-pink-600',
  },
  {
    name: 'Multipliers',
    description: 'Amplify your profits with multiplier factors. Trade with amplified exposure while limiting your risk to the stake amount.',
    icon: TrendingUp,
    highlights: ['Amplified profit potential', 'Risk limited to stake', 'Flexible multiplier factors'],
    accent: 'from-blue-500 to-indigo-600',
  },
];

const features = [
  {
    icon: Shield,
    title: 'Defined Risk',
    description: 'Know your maximum loss before you trade. Your risk is limited to your stake — you can never lose more than you invest.',
  },
  {
    icon: Clock,
    title: 'Multiple Expiries',
    description: 'Choose from a wide range of expiry times — from 1 minute to 365 days. Trade short-term or long-term strategies.',
  },
  {
    icon: BarChart3,
    title: 'Various Underlyings',
    description: 'Trade options on forex, commodities, stocks, indices, and synthetic indices — all from one account.',
  },
  {
    icon: Zap,
    title: 'Instant Payouts',
    description: 'Results are calculated instantly at expiry. Profits are credited to your account immediately.',
  },
  {
    icon: Sparkles,
    title: 'Simple to Understand',
    description: 'No complex options chain. Just predict direction, set your stake, and trade. Perfect for beginners and pros alike.',
  },
  {
    icon: TrendingUp,
    title: 'High Returns',
    description: 'Earn up to 95%+ payout on successful digital options. Multipliers can amplify your returns significantly.',
  },
];

const howItWorks = [
  {
    step: '01',
    title: 'Choose Your Market',
    description: 'Select from forex pairs, stocks, commodities, indices, or synthetic indices. Each has different payout percentages.',
    icon: BarChart3,
  },
  {
    step: '02',
    title: 'Set Your Trade',
    description: 'Pick your direction (higher/lower), set your stake amount, choose expiry time, and select your multiplier if applicable.',
    icon: Target,
  },
  {
    step: '03',
    title: 'Execute & Monitor',
    description: 'Place your trade and watch real-time price action. Digital options lock in at expiry — multipliers can be closed anytime.',
    icon: Zap,
  },
  {
    step: '04',
    title: 'Get Paid',
    description: 'If your prediction is correct, receive instant payout. If not, you only lose the stake amount. Results calculated automatically.',
    icon: CheckCircle2,
  },
];

const faqs = [
  {
    question: 'What is a digital option?',
    answer: 'A digital option is a financial instrument where you predict whether the price of an asset will be above or below a certain level at a specific expiry time. If your prediction is correct, you receive a fixed payout. If not, you lose your stake.',
  },
  {
    question: 'What are multipliers?',
    answer: 'Multipliers amplify your potential profits by a set factor (e.g., 2x, 5x, 100x). Your profit is calculated based on the multiplied price movement, but your risk is always limited to your initial stake.',
  },
  {
    question: 'How is risk defined in options trading?',
    answer: 'Unlike traditional trading, your maximum loss in options trading is always limited to your stake amount. You can never lose more than what you put into a single trade, regardless of market conditions.',
  },
  {
    question: 'What expiry times are available?',
    answer: 'TradeCircle offers expiry times ranging from 1 minute to 365 days. Popular choices include 1-minute, 5-minute, 1-hour, end-of-day, and end-of-week expiries.',
  },
  {
    question: 'Can I close multipliers early?',
    answer: 'Yes. Multiplier positions can be closed at any time before expiry. Your profit or loss is calculated based on the current market price at the time of closing.',
  },
  {
    question: 'What is the minimum stake?',
    answer: 'The minimum stake for digital options on TradeCircle starts from $1, making options trading accessible to traders of all experience levels.',
  },
];

export default function OptionsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-gray-900 via-[#1a1a2e] to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.webp')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#ff4758]/20 text-[#ff4758] border-[#ff4758]/30">
              Options Trading
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Trade Options with{' '}
              <span className="text-[#ff4758]">Defined Risk</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Predict market direction with digital options and amplify profits with multipliers. Know your maximum risk upfront — you can never lose more than your stake.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-[#ff4758] hover:bg-[#ff4758]/90 text-white">
                <Link href="/register">
                  Start Trading Options
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-gray-600 text-white hover:bg-white/10">
                <Link href="/demo">Try Free Demo</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {[
              ['95%+', 'Max Payout'],
              ['$1', 'Min Stake'],
              ['200+', 'Instruments'],
              ['24/7', 'Markets'],
            ].map(([value, label]) => (
              <div key={label} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                <div className="text-2xl lg:text-3xl font-bold text-[#ff4758]">{value}</div>
                <div className="text-sm text-gray-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Option Types */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Option Types</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Choose Your Trading Style
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Two powerful ways to trade — digital options for fixed payouts and multipliers for amplified exposure.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {optionTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Card key={type.name} className="overflow-hidden border-0 shadow-lg">
                  <div className={`h-2 bg-gradient-to-r ${type.accent}`} />
                  <CardContent className="p-8">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${type.accent} flex items-center justify-center mb-6`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{type.name}</h3>
                    <p className="text-muted-foreground mb-6">{type.description}</p>
                    <ul className="space-y-3">
                      {type.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-3 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-[#ff4758] shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="mt-6 w-full bg-[#ff4758] hover:bg-[#ff4758]/90 text-white">
                      <Link href="/register">
                        Trade {type.name}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Benefits</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Trade Options on TradeCircle
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A trading experience designed for clarity, control, and profitability.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-[#ff4758]/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-[#ff4758]" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">How It Works</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Start Trading Options in 4 Steps
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {howItWorks.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-[#ff4758] text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Digital Options Visual */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Example</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              How Digital Options Work
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Buy / Higher */}
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="bg-green-500 text-white px-6 py-3 flex items-center gap-2">
                  <ArrowUpRight className="h-5 w-5" />
                  <span className="font-bold">Buy / Higher</span>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Asset</span>
                    <span className="font-medium">EUR/USD</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Current Price</span>
                    <span className="font-medium">1.08420</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Entry Price</span>
                    <span className="font-medium">1.08425</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Expiry</span>
                    <span className="font-medium">5 minutes</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Stake</span>
                    <span className="font-medium">$10</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Potential Payout</span>
                    <span className="font-bold text-green-600">$18.50 (85%)</span>
                  </div>
                  <p className="text-xs text-muted-foreground border-t pt-4">
                    If EUR/USD closes above 1.08425 in 5 minutes, you receive $18.50. If below, you lose $10.
                  </p>
                </CardContent>
              </Card>

              {/* Sell / Lower */}
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="bg-red-500 text-white px-6 py-3 flex items-center gap-2">
                  <ArrowDownRight className="h-5 w-5" />
                  <span className="font-bold">Sell / Lower</span>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Asset</span>
                    <span className="font-medium">Gold (XAU/USD)</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Current Price</span>
                    <span className="font-medium">2,342.50</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Entry Price</span>
                    <span className="font-medium">2,342.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Expiry</span>
                    <span className="font-medium">1 hour</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Stake</span>
                    <span className="font-medium">$25</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Potential Payout</span>
                    <span className="font-bold text-green-600">$45.00 (80%)</span>
                  </div>
                  <p className="text-xs text-muted-foreground border-t pt-4">
                    If Gold closes below 2,342.00 in 1 hour, you receive $45.00. If above, you lose $25.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">FAQ</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border border-border rounded-xl overflow-hidden bg-white">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-medium hover:bg-gray-50 transition-colors list-none">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 text-muted-foreground group-open:rotate-180 transition-transform shrink-0 ml-4" />
                </summary>
                <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-[#1a1a2e] to-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Trade Options?
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            Join millions of traders using digital options and multipliers to profit from market movements — with defined risk on every trade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-[#ff4758] hover:bg-[#ff4758]/90 text-white">
              <Link href="/register">
                Open Free Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-gray-600 text-white hover:bg-white/10">
              <Link href="/markets">Explore Markets</Link>
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-6 max-w-lg mx-auto">
            Trading options involves significant risk and may not be suitable for all investors. Your capital may be at risk. Ensure you understand the risks before trading.
          </p>
        </div>
      </section>
    </div>
  );
}
