import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Zap, Globe, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const stockIndices = [
  { symbol: 'US30', name: 'Dow Jones 30', price: '39,142.50', change: '+0.82%', region: 'Americas' },
  { symbol: 'SPX500', name: 'S&P 500', price: '5,234.18', change: '+0.63%', region: 'Americas' },
  { symbol: 'USTEC', name: 'NASDAQ 100', price: '18,456.12', change: '+1.12%', region: 'Americas' },
  { symbol: 'UK100', name: 'FTSE 100', price: '8,164.12', change: '-0.24%', region: 'Europe' },
  { symbol: 'DE40', name: 'DAX 40', price: '18,235.67', change: '+0.45%', region: 'Europe' },
  { symbol: 'FR40', name: 'CAC 40', price: '8,012.34', change: '+0.31%', region: 'Europe' },
  { symbol: 'EU50', name: 'EURO STOXX 50', price: '4,987.65', change: '+0.58%', region: 'Europe' },
  { symbol: 'JP225', name: 'Nikkei 225', price: '39,847.50', change: '-0.15%', region: 'Asia-Pacific' },
  { symbol: 'HK50', name: 'Hang Seng', price: '17,651.23', change: '-0.67%', region: 'Asia-Pacific' },
  { symbol: 'AU200', name: 'ASX 200', price: '7,812.40', change: '+0.22%', region: 'Asia-Pacific' },
];

const features = [
  {
    icon: Globe,
    title: 'Global Indices',
    description: 'Trade the world\'s top indices from the US, Europe, Asia, and more in one platform.',
  },
  {
    icon: TrendingUp,
    title: 'Tight Spreads',
    description: 'Access competitive spreads on all major indices with transparent pricing.',
  },
  {
    icon: Zap,
    title: 'Leverage Up to 1:500',
    description: 'Amplify your market exposure with flexible leverage options on stock indices.',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Protect your positions with stop-loss, take-profit, and negative balance protection.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Charting',
    description: 'Analyze index movements with TradingView charts and 400+ technical indicators.',
  },
];

const faqs = [
  {
    question: 'What are stock indices?',
    answer: 'A stock index measures the performance of a group of stocks representing a particular market or sector. Trading indices allows you to speculate on the overall direction of a market rather than individual stocks.',
  },
  {
    question: 'How do I trade stock indices on TradeCircle?',
    answer: 'Simply open a free account, deposit funds, and start trading indices like S&P 500, NASDAQ 100, FTSE 100, and DAX 40 with competitive spreads and flexible leverage.',
  },
  {
    question: 'What are the trading hours for stock indices?',
    answer: 'Stock indices follow the trading hours of their respective exchanges. For example, S&P 500 and NASDAQ trade Sunday 5pm to Friday 4:30pm ET. Some indices offer extended hours trading.',
  },
  {
    question: 'What is the minimum deposit to trade indices?',
    answer: 'You can start trading indices with as little as $5. TradeCircle offers flexible account types to suit traders of all experience levels.',
  },
];

export default function StockIndicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-4 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                Global Market Access
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Trade <span className="text-emerald-400">Stock Indices</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Trade global stock indices like the S&P 500, NASDAQ 100, FTSE 100, and DAX. Get exposure to entire markets with a single trade, tight spreads, and leverage up to 1:500.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-emerald-500 hover:bg-emerald-600">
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
                <div className="text-sm text-gray-400">US30</div>
                <div className="text-2xl font-bold">39,142</div>
                <div className="text-emerald-400 text-sm">+0.82%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">SPX500</div>
                <div className="text-2xl font-bold">5,234</div>
                <div className="text-emerald-400 text-sm">+0.63%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">USTEC</div>
                <div className="text-2xl font-bold">18,456</div>
                <div className="text-emerald-400 text-sm">+1.12%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">DE40</div>
                <div className="text-2xl font-bold">18,235</div>
                <div className="text-emerald-400 text-sm">+0.45%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Trade Indices with TradeCircle?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Access the world&apos;s top stock indices with competitive conditions and powerful tools
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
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

      {/* Popular Indices Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Popular Stock Indices</h2>
            <p className="text-gray-600">
              Trade the world&apos;s most popular indices with competitive spreads and flexible leverage
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Symbol</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Change</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Region</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {stockIndices.map((index) => (
                  <tr key={index.symbol} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="font-medium text-emerald-600">{index.symbol}</div>
                    </td>
                    <td className="px-4 py-4 text-gray-600">{index.name}</td>
                    <td className="px-4 py-4 font-medium">{index.price}</td>
                    <td className={`px-4 py-4 ${index.change.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                      {index.change}
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="outline">{index.region}</Badge>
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
          <h2 className="text-3xl font-bold mb-8 text-center">Stock Indices FAQs</h2>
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
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading Stock Indices Today</h2>
          <p className="text-emerald-100 max-w-2xl mx-auto mb-8">
            Open a free account and access global stock indices with spreads from 0.1 points and leverage up to 1:500.
          </p>
          <Button size="lg" asChild className="bg-white text-emerald-600 hover:bg-gray-100">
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
