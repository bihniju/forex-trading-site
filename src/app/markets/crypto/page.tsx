import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Zap, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import TradingViewWidget from '@/components/charts/TradingViewWidget';
import { cryptoAssets } from '@/data/crypto';

export default function CryptoPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-orange-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-4 bg-orange-500/20 text-orange-300 border-orange-500/30">
                24/7 Trading
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Trade <span className="text-orange-400">Cryptocurrencies</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Trade the world&apos;s most popular digital assets with competitive spreads and advanced tools. Available 24/7 for maximum flexibility.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-orange-500 hover:bg-orange-600">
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
              {cryptoAssets.slice(0, 4).map((crypto) => (
                <div key={crypto.symbol} className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 text-sm font-bold">
                      {crypto.icon}
                    </div>
                    <div>
                      <div className="font-medium">{crypto.symbol}</div>
                      <div className="text-xs text-gray-400">{crypto.name}</div>
                    </div>
                  </div>
                  <div className="text-lg font-bold">${crypto.price}</div>
                  <div className={`text-sm ${crypto.changePercent.startsWith('-') ? 'text-red-400' : 'text-green-400'}`}>
                    {crypto.changePercent}%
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
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-4">
                  <Clock className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">24/7 Trading</h3>
                <p className="text-sm text-gray-600">Trade cryptocurrencies around the clock, even on weekends.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-4">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Competitive Spreads</h3>
                <p className="text-sm text-gray-600">Trade BTC, ETH and more with tight spreads.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-4">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Fast Execution</h3>
                <p className="text-sm text-gray-600">Execute crypto trades instantly with low latency.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Secure Storage</h3>
                <p className="text-sm text-gray-600">Your crypto assets are protected with industry-leading security.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* TradingView Chart */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">BTC/USD Live Chart</h2>
          <p className="text-gray-600 mb-8">
            Real-time Bitcoin price data powered by TradingView
          </p>
          <div className="rounded-xl border overflow-hidden">
            <TradingViewWidget symbol="BINANCE:BTCUSDT" height={500} />
          </div>
        </div>
      </section>

      {/* Crypto Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Popular Cryptocurrencies</h2>
            <p className="text-gray-600">
              Track and trade the most popular cryptocurrencies with real-time data
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">#</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Cryptocurrency</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">24h Change</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">24h %</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Volume (24h)</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Market Cap</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {cryptoAssets.map((crypto) => (
                  <tr key={crypto.symbol} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 text-sm text-gray-500">{crypto.rank}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 font-bold">
                          {crypto.icon}
                        </div>
                        <div>
                          <div className="font-medium">{crypto.name}</div>
                          <div className="text-sm text-gray-500">{crypto.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-medium">${crypto.price}</td>
                    <td className={`px-4 py-4 ${crypto.change24h.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                      {crypto.change24h}
                    </td>
                    <td className={`px-4 py-4 ${crypto.changePercent.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                      {crypto.changePercent}%
                    </td>
                    <td className="px-4 py-4 text-gray-600">${crypto.volume}</td>
                    <td className="px-4 py-4 text-gray-600">${crypto.marketCap}</td>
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
      <section className="py-16 bg-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading Crypto Today</h2>
          <p className="text-orange-100 max-w-2xl mx-auto mb-8">
            Open a free account and trade Bitcoin, Ethereum, and more with competitive spreads 24/7.
          </p>
          <Button size="lg" asChild className="bg-white text-orange-600 hover:bg-gray-100">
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
