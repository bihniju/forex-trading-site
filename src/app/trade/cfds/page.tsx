import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Bitcoin,
  ChartCandlestick,
  Gem,
  Globe2,
  Shield,
  TrendingUp,
  Zap,
  Percent,
  Headphones,
  Target,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const instrumentCategories = [
  {
    icon: Globe2,
    name: 'Forex',
    description: 'Major, minor, and exotic currency pairs with spreads from 0.1 pips.',
    pairs: '60+',
    accent: 'from-blue-500 to-blue-600',
  },
  {
    icon: TrendingUp,
    name: 'Stocks',
    description: 'CFDs on global stocks like Apple, Tesla, NVIDIA, and more.',
    pairs: '100+',
    accent: 'from-violet-500 to-purple-600',
  },
  {
    icon: Gem,
    name: 'Commodities',
    description: 'Gold, silver, oil, natural gas, and agricultural products.',
    pairs: '25+',
    accent: 'from-amber-500 to-yellow-600',
  },
  {
    icon: BarChart3,
    name: 'Indices',
    description: 'Major stock indices like S&P 500, FTSE 100, DAX 40.',
    pairs: '20+',
    accent: 'from-emerald-500 to-green-600',
  },
  {
    icon: Bitcoin,
    name: 'Crypto',
    description: 'Bitcoin, Ethereum, and other leading cryptocurrencies 24/7.',
    pairs: '30+',
    accent: 'from-orange-500 to-red-600',
  },
  {
    icon: ChartCandlestick,
    name: 'Derived Indices',
    description: 'Exclusive synthetic indices with customizable volatility.',
    pairs: '15+',
    accent: 'from-pink-500 to-rose-600',
  },
];

const features = [
  {
    icon: Target,
    title: 'Leverage up to 1:1000',
    description: 'Maximize your market exposure with high leverage. Amplify your trading potential with controlled risk management.',
  },
  {
    icon: Percent,
    title: 'Tight Spreads',
    description: 'Trade with spreads as low as 0.1 pips on major currency pairs. Transparent pricing with no hidden costs.',
  },
  {
    icon: Shield,
    title: 'Zero Commission',
    description: 'No commission on Standard accounts. What you see is what you get — pure market pricing.',
  },
  {
    icon: Zap,
    title: 'Instant Execution',
    description: 'Execute trades in under 30 milliseconds with our state-of-the-art matching engine.',
  },
  {
    icon: Clock,
    title: '24/7 Trading',
    description: 'Trade crypto CFDs and synthetic indices around the clock. Traditional markets open 24/5.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Get help whenever you need it. Our multilingual support team is available around the clock.',
  },
];

const faqs = [
  {
    question: 'What is CFD trading?',
    answer: 'CFD (Contract for Difference) trading allows you to speculate on price movements of financial instruments without owning the underlying asset. You profit from the difference between the opening and closing prices of your trade.',
  },
  {
    question: 'How does leverage work with CFDs?',
    answer: 'Leverage allows you to open a position with a fraction of the total trade value. For example, with 1:1000 leverage, you can control a $100,000 position with just $100. While leverage amplifies potential profits, it also increases potential losses.',
  },
  {
    question: 'What are the costs of CFD trading?',
    answer: 'Costs include spreads (the difference between bid and ask prices), overnight swap fees for positions held past market close, and in some cases commission on specific account types. Standard accounts on TradeCircle have zero commission.',
  },
  {
    question: 'Can I trade CFDs on mobile?',
    answer: 'Yes. TradeCircle offers full mobile trading through our proprietary app and MetaTrader 5. Manage positions, execute trades, and monitor markets from anywhere.',
  },
  {
    question: 'What is negative balance protection?',
    answer: 'Negative balance protection ensures your account balance cannot fall below zero. If a trade moves significantly against you, the position is automatically closed to prevent losses exceeding your deposit.',
  },
];

export default function CFDsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-gray-900 via-[#1a1a2e] to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.webp')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#ff4758]/20 text-[#ff4758] border-[#ff4758]/30">
              CFD Trading
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Trade CFDs on{' '}
              <span className="text-[#ff4758]">Global Markets</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Speculate on price movements across forex, stocks, commodities, indices, and crypto — all from a single account. Enjoy competitive spreads, high leverage, and zero commission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-[#ff4758] hover:bg-[#ff4758]/90 text-white">
                <Link href="/register">
                  Open Live Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-gray-600 text-white hover:bg-white/10">
                <Link href="/markets">Explore Markets</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {[
              ['1:1000', 'Max Leverage'],
              ['0.1 pips', 'From Spreads'],
              ['0%', 'Commission'],
              ['30ms', 'Execution'],
            ].map(([value, label]) => (
              <div key={label} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                <div className="text-2xl lg:text-3xl font-bold text-[#ff4758]">{value}</div>
                <div className="text-sm text-gray-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instrument Categories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Instruments</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Trade CFDs Across Multiple Markets
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Access thousands of financial instruments from six asset classes — all with competitive trading conditions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {instrumentCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Card key={cat.name} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.accent} flex items-center justify-center mb-4`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{cat.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{cat.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{cat.pairs} instruments</Badge>
                      <Link href={`/markets/${cat.name.toLowerCase()}`} className="text-[#ff4758] text-sm font-medium hover:underline flex items-center gap-1">
                        Trade now <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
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
            <Badge className="mb-4">Why TradeCircle</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Built for Serious Traders
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to trade CFDs with confidence — from pricing to execution to support.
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

      {/* How CFDs Work */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">How It Works</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Start Trading CFDs in 3 Steps
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: '01',
                title: 'Open an Account',
                description: 'Register for a free TradeCircle account. Complete verification in minutes.',
              },
              {
                step: '02',
                title: 'Fund Your Account',
                description: 'Deposit using cards, bank transfer, e-wallets, or crypto. Minimum deposit from $5.',
              },
              {
                step: '03',
                title: 'Start Trading',
                description: 'Choose your instrument, set your trade size, and open your first position.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#ff4758] text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">FAQ</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border border-border rounded-xl overflow-hidden">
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
            Ready to Trade CFDs?
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            Join millions of traders worldwide. Open an account in minutes and start trading with competitive conditions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-[#ff4758] hover:bg-[#ff4758]/90 text-white">
              <Link href="/register">
                Open Live Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-gray-600 text-white hover:bg-white/10">
              <Link href="/demo">Try Free Demo</Link>
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-6 max-w-lg mx-auto">
            CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
          </p>
        </div>
      </section>
    </div>
  );
}
