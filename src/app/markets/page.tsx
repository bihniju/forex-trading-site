import Link from 'next/link';
import { ArrowRight, DollarSign, BarChart3, TrendingUp, Globe, Bitcoin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const markets = [
  {
    title: 'Forex',
    description: 'Trade 50+ major, minor, and exotic currency pairs with tight spreads and high leverage.',
    icon: DollarSign,
    color: 'bg-blue-500',
    textColor: 'text-blue-500',
    href: '/markets/forex',
    stats: '50+ pairs',
  },
  {
    title: 'Stocks',
    description: 'Trade CFDs on global stocks including Apple, Tesla, NVIDIA, and more.',
    icon: BarChart3,
    color: 'bg-purple-500',
    textColor: 'text-purple-500',
    href: '/markets/stocks',
    stats: '200+ stocks',
  },
  {
    title: 'Commodities',
    description: 'Trade gold, silver, oil, natural gas, and other commodities.',
    icon: TrendingUp,
    color: 'bg-yellow-500',
    textColor: 'text-yellow-500',
    href: '/markets/commodities',
    stats: '20+ commodities',
  },
  {
    title: 'Indices',
    description: 'Trade major stock indices like S&P 500, Dow Jones, and NASDAQ.',
    icon: Globe,
    color: 'bg-green-500',
    textColor: 'text-green-500',
    href: '/markets/indices',
    stats: '15+ indices',
  },
  {
    title: 'Cryptocurrencies',
    description: 'Trade Bitcoin, Ethereum, and other cryptocurrencies 24/7.',
    icon: Bitcoin,
    color: 'bg-orange-500',
    textColor: 'text-orange-500',
    href: '/markets/crypto',
    stats: '50+ cryptos',
  },
];

export default function MarketsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            All Your Markets in <span className="text-primary">One Place</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Access a wide range of trading instruments across global markets with competitive spreads and fast execution.
          </p>
        </div>
      </section>

      {/* Markets Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {markets.map((market) => (
              <Link key={market.title} href={market.href}>
                <Card className="card-hover h-full border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${market.color} text-white`}>
                        <market.icon className="h-6 w-6" />
                      </div>
                      <span className="text-sm text-gray-500">{market.stats}</span>
                    </div>
                    <h3 className="font-semibold text-xl mb-2">{market.title}</h3>
                    <p className="text-gray-600 mb-4">{market.description}</p>
                    <div className={`flex items-center ${market.textColor} font-medium`}>
                      Explore {market.title} <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trade With Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Trade With Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">0.1</div>
              <div className="text-gray-600">Pip spreads on major pairs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">1:1000</div>
              <div className="text-gray-600">Maximum leverage available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600">Trading instruments</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
