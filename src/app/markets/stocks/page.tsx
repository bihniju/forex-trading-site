import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Zap, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import InstrumentTable from '@/components/markets/InstrumentTable';
import TradingViewWidget from '@/components/charts/TradingViewWidget';
import { stocks } from '@/data/stocks';

const columns = [
  { key: 'symbol', label: 'Stock', sortable: true },
  { key: 'sector', label: 'Sector', sortable: true },
  { key: 'exchange', label: 'Exchange' },
  { key: 'price', label: 'Price', sortable: true },
  { key: 'change', label: 'Change', sortable: true },
  { key: 'marketCap', label: 'Market Cap', sortable: true },
  { key: 'pe', label: 'P/E Ratio', sortable: true },
];

const popularStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: '$178.52', change: '+2.34%', positive: true },
  { symbol: 'MSFT', name: 'Microsoft', price: '$378.91', change: '+1.10%', positive: true },
  { symbol: 'GOOGL', name: 'Alphabet', price: '$141.80', change: '-0.86%', positive: false },
  { symbol: 'AMZN', name: 'Amazon', price: '$178.25', change: '+1.98%', positive: true },
  { symbol: 'NVDA', name: 'NVIDIA', price: '$875.28', change: '+1.45%', positive: true },
  { symbol: 'TSLA', name: 'Tesla', price: '$248.42', change: '-2.24%', positive: false },
];

export default function StocksPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-4 bg-purple-500/20 text-purple-300 border-purple-500/30">
                Trade Global Stocks
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Trade <span className="text-purple-400">World-Class</span> Stocks
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Access hundreds of public companies from the US, UK, Germany and more markets. Trade stock CFDs with competitive spreads and no commission.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-purple-500 hover:bg-purple-600">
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
              {popularStocks.map((stock) => (
                <div key={stock.symbol} className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-400">{stock.symbol}</div>
                    <Badge className={stock.positive ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}>
                      {stock.change}
                    </Badge>
                  </div>
                  <div className="text-lg font-bold mt-1">{stock.price}</div>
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
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 mb-4">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">No Commission</h3>
                <p className="text-sm text-gray-600">Trade stocks with zero commission and competitive spreads.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 mb-4">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Fast Execution</h3>
                <p className="text-sm text-gray-600">Execute trades instantly with our advanced platform.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Leverage Trading</h3>
                <p className="text-sm text-gray-600">Trade with leverage up to 1:20 on stock CFDs.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 mb-4">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">Advanced Charts</h3>
                <p className="text-sm text-gray-600">Analyze stocks with TradingView charts.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* TradingView Chart */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">AAPL Live Chart</h2>
          <p className="text-gray-600 mb-8">
            Real-time Apple stock price data powered by TradingView
          </p>
          <div className="rounded-xl border overflow-hidden">
            <TradingViewWidget symbol="NASDAQ:AAPL" height={500} />
          </div>
        </div>
      </section>

      {/* Instrument Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Trade Popular Stocks</h2>
            <p className="text-gray-600">
              Access hundreds of global stocks with competitive conditions
            </p>
          </div>
          <InstrumentTable
            columns={columns}
            data={stocks}
            searchPlaceholder="Search stocks..."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading Stocks Today</h2>
          <p className="text-purple-100 max-w-2xl mx-auto mb-8">
            Open a free account and access hundreds of global stocks with zero commission.
          </p>
          <Button size="lg" asChild className="bg-white text-purple-600 hover:bg-gray-100">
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
