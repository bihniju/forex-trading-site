import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Zap, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { commodities } from '@/data/stocks';

export default function CommoditiesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-yellow-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-4 bg-yellow-500/20 text-yellow-300 border-yellow-500/30">
                Trade Commodities
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Trade <span className="text-yellow-400">Gold, Oil & More</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Trade gold, silver, oil, natural gas, and other commodities with competitive leverage and tight spreads.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-yellow-500 hover:bg-yellow-600">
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
              {commodities.map((item) => (
                <div key={item.symbol} className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <div className="text-sm text-gray-400">{item.symbol}</div>
                  <div className="text-lg font-bold">${item.price}</div>
                  <div className={`text-sm ${item.change.startsWith('-') ? 'text-red-400' : 'text-green-400'}`}>
                    {item.change}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-500 mb-4">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Competitive Spreads</h3>
                <p className="text-sm text-gray-600">Trade commodities with some of the tightest spreads in the market.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-500 mb-4">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">High Leverage</h3>
                <p className="text-sm text-gray-600">Maximize your exposure with leverage up to 1:500.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-500 mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Risk Management</h3>
                <p className="text-sm text-gray-600">Use stop loss and take profit orders to manage risk.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-500 mb-4">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Advanced Charts</h3>
                <p className="text-sm text-gray-600">Analyze commodity prices with TradingView charts.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Commodities Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Trade Commodities</h2>
            <p className="text-gray-600">
              Access a wide range of commodities with competitive conditions
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Instrument</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Change</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Unit</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {commodities.map((item) => (
                  <tr key={item.symbol} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="font-medium">{item.symbol}</div>
                    </td>
                    <td className="px-4 py-4 text-gray-600">{item.name}</td>
                    <td className="px-4 py-4 font-medium">${item.price}</td>
                    <td className={`px-4 py-4 ${item.change.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                      {item.change}%
                    </td>
                    <td className="px-4 py-4 text-gray-600">{item.unit}</td>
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

      {/* CTA */}
      <section className="py-16 bg-yellow-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading Commodities Today</h2>
          <p className="text-yellow-100 max-w-2xl mx-auto mb-8">
            Open a free account and trade gold, oil, and more with competitive spreads.
          </p>
          <Button size="lg" asChild className="bg-white text-yellow-600 hover:bg-gray-100">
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
