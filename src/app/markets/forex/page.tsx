import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Zap, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import InstrumentTable from '@/components/markets/InstrumentTable';
import TradingViewWidget from '@/components/charts/TradingViewWidget';
import { forexPairs } from '@/data/forex-pairs';

const columns = [
  { key: 'symbol', label: 'Instrument', sortable: true },
  { key: 'spread', label: 'Spread (pips)', sortable: true },
  { key: 'leverage', label: 'Max Leverage' },
  { key: 'minSize', label: 'Min Size' },
  { key: 'swapLong', label: 'Swap Long', sortable: true },
  { key: 'swapShort', label: 'Swap Short', sortable: true },
];

const features = [
  {
    icon: TrendingUp,
    title: 'High Leverage',
    description: 'Trade with leverage up to 1:1000 to maximize your market exposure.',
  },
  {
    icon: Shield,
    title: 'Swap-Free Trading',
    description: 'Focus on market movements without worrying about overnight fees.',
  },
  {
    icon: Zap,
    title: 'Fast Execution',
    description: 'Execute trades in milliseconds with our advanced matching engine.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Charts',
    description: 'Analyze markets with TradingView charts and 400+ indicators.',
  },
];

const faqs = [
  {
    question: 'What are the benefits of forex trading?',
    answer: 'Forex trading offers high liquidity, 24/5 market access, the ability to trade on leverage, and low transaction costs. The forex market is the largest financial market in the world with daily trading volume exceeding $6 trillion.',
  },
  {
    question: 'How do I read a forex quote?',
    answer: 'A forex quote consists of two prices: the bid (selling price) and the ask (buying price). The difference between these prices is called the spread. For example, if EUR/USD is quoted as 1.0842/1.0844, the bid is 1.0842 and the ask is 1.0844.',
  },
  {
    question: 'What are major, minor, and exotic currency pairs?',
    answer: 'Major pairs include the most traded currencies (e.g., EUR/USD, GBP/USD). Minor pairs don\'t include the US dollar (e.g., EUR/GBP). Exotic pairs combine a major currency with one from an emerging economy (e.g., USD/TRY).',
  },
  {
    question: 'What factors affect exchange rates?',
    answer: 'Exchange rates are influenced by interest rates, inflation, GDP growth, employment data, political stability, trade balances, and market sentiment.',
  },
];

export default function ForexPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
                Most Traded Market
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Trade Global <span className="text-primary">Currencies</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Speculate on the movements of over 50 major, minor, and exotic currency pairs, with competitive spreads, sharp prices, fast execution, and 0% commission.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                  <Link href="/register">
                    Start Trading
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-gray-600 text-white hover:bg-white/10">
                  <Link href="/demo">Try Free Demo</Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">EUR/USD</div>
                <div className="text-2xl font-bold">1.0842</div>
                <div className="text-green-400 text-sm">+0.11%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">GBP/USD</div>
                <div className="text-2xl font-bold">1.2634</div>
                <div className="text-red-400 text-sm">-0.18%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">USD/JPY</div>
                <div className="text-2xl font-bold">154.23</div>
                <div className="text-green-400 text-sm">+0.29%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">USD/CHF</div>
                <div className="text-2xl font-bold">0.8912</div>
                <div className="text-red-400 text-sm">-0.17%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TradingView Chart */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">EUR/USD Live Chart</h2>
          <p className="text-gray-600 mb-8">
            Real-time price data powered by TradingView
          </p>
          <div className="rounded-xl border overflow-hidden">
            <TradingViewWidget symbol="FX:EURUSD" height={500} />
          </div>
        </div>
      </section>

      {/* Instrument Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Explore Our Forex Pairs</h2>
            <p className="text-gray-600">
              Trade 50+ currency pairs with competitive spreads and flexible leverage
            </p>
          </div>
          <InstrumentTable
            columns={columns}
            data={forexPairs}
            searchPlaceholder="Search currency pairs..."
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Forex FAQs</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.question} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading Forex Today</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Open a free account and access 50+ currency pairs with spreads from 0.1 pips.
          </p>
          <Button size="lg" asChild className="bg-white text-primary hover:bg-gray-100">
            <Link href="/register">
              Open Free Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
