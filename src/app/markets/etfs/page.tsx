import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Zap, Layers, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const etfCards = [
  { symbol: 'SPY', name: 'SPDR S&P 500', price: '$523.18', change: '+0.63%', category: 'Index' },
  { symbol: 'QQQ', name: 'Invesco QQQ', price: '$448.92', change: '+1.12%', category: 'Tech' },
  { symbol: 'IWM', name: 'iShares Russell 2000', price: '$204.45', change: '+0.42%', category: 'Small-Cap' },
  { symbol: 'GLD', name: 'SPDR Gold', price: '$218.67', change: '+0.28%', category: 'Commodity' },
  { symbol: 'SLV', name: 'iShares Silver', price: '$24.89', change: '-0.15%', category: 'Commodity' },
  { symbol: 'XLE', name: 'Energy Select SPDR', price: '$86.34', change: '+1.45%', category: 'Sector' },
  { symbol: 'XLK', name: 'Technology Select SPDR', price: '$198.23', change: '+0.89%', category: 'Sector' },
  { symbol: 'XLV', name: 'Health Care Select SPDR', price: '$142.56', change: '+0.34%', category: 'Sector' },
  { symbol: 'EEM', name: 'iShares MSCI Emerging Markets', price: '$40.12', change: '-0.23%', category: 'International' },
  { symbol: 'VTI', name: 'Vanguard Total Stock Market', price: '$264.78', change: '+0.71%', category: 'Broad Market' },
];

const features = [
  {
    icon: Layers,
    title: 'Diversified Exposure',
    description: 'Access a basket of securities in a single trade, reducing individual stock risk.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Spreads',
    description: 'Trade popular ETFs with tight spreads and transparent pricing.',
  },
  {
    icon: Zap,
    title: 'Flexible Leverage',
    description: 'Amplify your positions with leverage up to 1:200 on ETF trading.',
  },
  {
    icon: BarChart3,
    title: 'Sector & Thematic ETFs',
    description: 'Trade ETFs covering technology, healthcare, energy, gold, and more.',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Use stop-loss and take-profit orders to manage your ETF positions.',
  },
];

const faqs = [
  {
    question: 'What are ETFs?',
    answer: 'Exchange-Traded Funds (ETFs) are investment funds that hold a collection of assets like stocks, bonds, or commodities. They trade on exchanges like individual stocks, providing diversified exposure in a single trade.',
  },
  {
    question: 'What types of ETFs can I trade on TradeCircle?',
    answer: 'TradeCircle offers a wide range of ETFs including index ETFs (S&P 500, NASDAQ), sector ETFs (Technology, Healthcare, Energy), commodity ETFs (Gold, Silver), and international ETFs (Emerging Markets).',
  },
  {
    question: 'How is ETF trading different from stock trading?',
    answer: 'ETFs provide instant diversification by holding multiple securities. They typically have lower volatility than individual stocks and allow you to gain exposure to entire sectors or markets with a single trade.',
  },
  {
    question: 'What are the benefits of trading ETFs as CFDs?',
    answer: 'Trading ETFs as CFDs on TradeCircle allows you to use leverage, go long or short, and trade without owning the underlying asset. You also benefit from tight spreads and fast execution.',
  },
];

export default function EtfsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-cyan-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-4 bg-cyan-500/20 text-cyan-300 border-cyan-500/30">
                Diversified Trading
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Trade <span className="text-cyan-400">ETFs</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Trade exchange-traded funds tracking sectors, commodities, and indices. Get diversified exposure with competitive spreads and flexible leverage on TradeCircle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-cyan-500 hover:bg-cyan-600">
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
                <div className="text-sm text-gray-400">SPY</div>
                <div className="text-2xl font-bold">$523.18</div>
                <div className="text-green-400 text-sm">+0.63%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">QQQ</div>
                <div className="text-2xl font-bold">$448.92</div>
                <div className="text-green-400 text-sm">+1.12%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">GLD</div>
                <div className="text-2xl font-bold">$218.67</div>
                <div className="text-green-400 text-sm">+0.28%</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-sm text-gray-400">XLE</div>
                <div className="text-2xl font-bold">$86.34</div>
                <div className="text-green-400 text-sm">+1.45%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Trade ETFs with TradeCircle?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Access diversified investment funds with competitive trading conditions
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500 mb-4">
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

      {/* Popular ETFs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Popular ETFs</h2>
            <p className="text-gray-600">
              Trade the most popular exchange-traded funds with real-time pricing
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {etfCards.map((etf) => (
              <Card key={etf.symbol} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline">{etf.category}</Badge>
                  </div>
                  <div className="mb-3">
                    <div className="font-medium text-lg">{etf.symbol}</div>
                    <div className="text-xs text-gray-500 truncate">{etf.name}</div>
                  </div>
                  <div className="text-xl font-bold mb-1">{etf.price}</div>
                  <div className={`text-sm font-medium ${etf.change.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                    {etf.change}
                  </div>
                  <Button size="sm" className="w-full mt-3" asChild>
                    <Link href="/register">Trade Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">ETF Trading FAQs</h2>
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
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading ETFs Today</h2>
          <p className="text-cyan-100 max-w-2xl mx-auto mb-8">
            Open a free account and access diversified ETFs with competitive spreads and flexible leverage.
          </p>
          <Button size="lg" asChild className="bg-white text-cyan-600 hover:bg-gray-100">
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
