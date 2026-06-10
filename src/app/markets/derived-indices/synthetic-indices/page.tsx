import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Zap, Clock, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const syntheticIndices = [
  { symbol: 'Volatility 10', description: 'Low volatility simulated market', spread: '0.5', leverage: '1:1000', category: 'Volatility' },
  { symbol: 'Volatility 25', description: 'Medium volatility simulated market', spread: '0.8', leverage: '1:1000', category: 'Volatility' },
  { symbol: 'Volatility 50', description: 'High volatility simulated market', spread: '1.0', leverage: '1:1000', category: 'Volatility' },
  { symbol: 'Volatility 75', description: 'Very high volatility simulated market', spread: '1.2', leverage: '1:1000', category: 'Volatility' },
  { symbol: 'Volatility 100', description: 'Extreme volatility simulated market', spread: '1.5', leverage: '1:1000', category: 'Volatility' },
  { symbol: 'Crash 300', description: 'Simulated crash every 300 ticks', spread: '0.3', leverage: '1:500', category: 'Crash/Boom' },
  { symbol: 'Crash 500', description: 'Simulated crash every 500 ticks', spread: '0.4', leverage: '1:500', category: 'Crash/Boom' },
  { symbol: 'Boom 300', description: 'Simulated boom every 300 ticks', spread: '0.3', leverage: '1:500', category: 'Crash/Boom' },
  { symbol: 'Boom 500', description: 'Simulated boom every 500 ticks', spread: '0.4', leverage: '1:500', category: 'Crash/Boom' },
  { symbol: 'Boom 1000', description: 'Simulated boom every 1000 ticks', spread: '0.5', leverage: '1:500', category: 'Crash/Boom' },
  { symbol: 'Drift Switch', description: 'Drift simulation with market shifts', spread: '0.6', leverage: '1:500', category: 'Drift Switch' },
  { symbol: 'Jump 10', description: 'Simulated jumps every 10 seconds', spread: '0.2', leverage: '1:1000', category: 'Jump' },
];

const features = [
  {
    icon: Clock,
    title: 'Trade 24/7',
    description: 'Synthetic indices are available around the clock, even on weekends and holidays.',
  },
  {
    icon: Activity,
    title: 'Unbiased Pricing',
    description: 'Prices are generated using cryptographically secure random number generators.',
  },
  {
    icon: TrendingUp,
    title: 'High Volatility',
    description: 'Access indices with varying volatility levels to match your trading style.',
  },
  {
    icon: Zap,
    title: 'Fast Execution',
    description: 'Execute trades instantly with millisecond execution speeds.',
  },
  {
    icon: Shield,
    title: 'Exclusive to TradeCircle',
    description: 'These indices are exclusively available on our platform with no broker intervention.',
  },
];

const faqs = [
  {
    question: 'What are synthetic indices?',
    answer: 'Synthetic indices are simulated markets that mimic real market behavior using cryptographically secure random number generators. They are not affected by real-world events, providing unbiased pricing 24/7.',
  },
  {
    question: 'How are synthetic indices different from real markets?',
    answer: 'Unlike real markets, synthetic indices are available 24/7, including weekends and holidays. They are not influenced by economic events, earnings reports, or geopolitical news. Prices are generated purely by algorithms.',
  },
  {
    question: 'What is the difference between Crash/Boom and Volatility indices?',
    answer: 'Volatility indices simulate market volatility with continuous price movements. Crash/Boom indices simulate sudden price crashes or booms at random intervals, creating unique trading opportunities.',
  },
  {
    question: 'Are synthetic indices fair?',
    answer: 'Yes, synthetic indices use cryptographically secure random number generators that are independently audited. The algorithms are transparent and the pricing is unbiased, with no broker intervention possible.',
  },
];

export default function SyntheticIndicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-violet-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-4 bg-violet-500/20 text-violet-300 border-violet-500/30">
                Exclusive to TradeCircle
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Trade <span className="text-violet-400">Synthetic Indices</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Trade 24/7 exclusive Synthetic and Derived Indices. Access volatility indices, crash/boom indices, and drift switch indices with unbiased pricing and fast execution.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-violet-500 hover:bg-violet-600">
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
                <div className="text-sm text-gray-400">Volatility 75</div>
                <div className="text-2xl font-bold">6,892.45</div>
                <div className="text-violet-400 text-sm">+2.34%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">Crash 500</div>
                <div className="text-2xl font-bold">4,231.18</div>
                <div className="text-red-400 text-sm">-1.87%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">Boom 1000</div>
                <div className="text-2xl font-bold">8,123.67</div>
                <div className="text-green-400 text-sm">+0.92%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">Drift Switch</div>
                <div className="text-2xl font-bold">5,678.90</div>
                <div className="text-green-400 text-sm">+0.54%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Trade Synthetic Indices?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Exclusive indices with unique trading opportunities available only on TradeCircle
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500 mb-4">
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

      {/* Synthetic Indices Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Available Synthetic Indices</h2>
            <p className="text-gray-600">
              Choose from a wide range of exclusive synthetic indices with competitive conditions
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Index</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Spread</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Max Leverage</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {syntheticIndices.map((index) => (
                  <tr key={index.symbol} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="font-medium text-violet-600">{index.symbol}</div>
                    </td>
                    <td className="px-4 py-4 text-gray-600">{index.description}</td>
                    <td className="px-4 py-4 font-medium">{index.spread}</td>
                    <td className="px-4 py-4 text-gray-600">{index.leverage}</td>
                    <td className="px-4 py-4">
                      <Badge variant="outline">{index.category}</Badge>
                    </td>
                    <td className="px-4 py-4">
                      <Button size="sm" asChild>
                        <Link href="/register">Trade</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Synthetic Indices FAQs</h2>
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
      <section className="py-16 bg-gradient-to-r from-violet-600 to-violet-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading Synthetic Indices Today</h2>
          <p className="text-violet-100 max-w-2xl mx-auto mb-8">
            Open a free account and access exclusive synthetic indices with unbiased pricing and 24/7 availability.
          </p>
          <Button size="lg" asChild className="bg-white text-violet-600 hover:bg-gray-100">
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
