import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Zap, Clock, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const cryptoCards = [
  { symbol: 'BTC', name: 'Bitcoin', price: '$67,432.18', change: '+2.34%', icon: '₿' },
  { symbol: 'ETH', name: 'Ethereum', price: '$3,521.45', change: '+1.87%', icon: 'Ξ' },
  { symbol: 'BNB', name: 'Binance Coin', price: '$612.30', change: '+0.92%', icon: 'BNB' },
  { symbol: 'SOL', name: 'Solana', price: '$178.64', change: '+3.45%', icon: 'SOL' },
  { symbol: 'XRP', name: 'Ripple', price: '$0.6234', change: '-0.54%', icon: 'XRP' },
  { symbol: 'ADA', name: 'Cardano', price: '$0.4821', change: '+1.23%', icon: 'ADA' },
  { symbol: 'AVAX', name: 'Avalanche', price: '$38.92', change: '+2.67%', icon: 'AVAX' },
  { symbol: 'DOT', name: 'Polkadot', price: '$7.84', change: '-0.34%', icon: 'DOT' },
  { symbol: 'LINK', name: 'Chainlink', price: '$18.23', change: '+1.56%', icon: 'LINK' },
  { symbol: 'MATIC', name: 'Polygon', price: '$0.7821', change: '+0.78%', icon: 'MATIC' },
];

const features = [
  {
    icon: Clock,
    title: '24/7 Trading',
    description: 'Trade cryptocurrencies around the clock, 365 days a year, even on weekends.',
  },
  {
    icon: Lock,
    title: 'No Wallet Needed',
    description: 'Trade crypto CFDs without owning or storing actual digital assets.',
  },
  {
    icon: TrendingUp,
    title: 'Leverage Up to 1:100',
    description: 'Amplify your crypto trading positions with flexible leverage options.',
  },
  {
    icon: Zap,
    title: 'Competitive Spreads',
    description: 'Access tight spreads on major cryptocurrencies like BTC and ETH.',
  },
  {
    icon: Shield,
    title: 'Negative Balance Protection',
    description: 'Trade with confidence knowing your losses are limited to your account balance.',
  },
];

const faqs = [
  {
    question: 'What crypto CFDs can I trade on TradeCircle?',
    answer: 'TradeCircle offers 20+ cryptocurrency CFDs including Bitcoin (BTC), Ethereum (ETH), Binance Coin (BNB), Solana (SOL), Ripple (XRP), Cardano (ADA), and many more popular digital assets.',
  },
  {
    question: 'Do I need a crypto wallet to trade?',
    answer: 'No, you trade CFDs (Contracts for Difference) on TradeCircle, which means you speculate on price movements without actually owning or storing the underlying cryptocurrency.',
  },
  {
    question: 'What are the trading hours for crypto?',
    answer: 'Unlike traditional markets, cryptocurrency markets operate 24/7. You can trade Bitcoin, Ethereum, and other crypto CFDs at any time, including weekends and holidays.',
  },
  {
    question: 'What leverage is available for crypto trading?',
    answer: 'TradeCircle offers leverage up to 1:100 for cryptocurrency trading. This means you can control a larger position with a smaller deposit. Please note that higher leverage increases both potential profits and losses.',
  },
];

export default function CryptocurrenciesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-amber-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Badge className="mb-4 bg-amber-500/20 text-amber-300 border-amber-500/30">
                24/7 Market Access
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Trade <span className="text-amber-400">Cryptocurrencies</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Trade Bitcoin, Ethereum, and 20+ crypto CFDs with competitive spreads, no wallet needed, and leverage up to 1:100. Available 24/7 for maximum flexibility.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-amber-500 hover:bg-amber-600">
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
              {cryptoCards.slice(0, 4).map((crypto) => (
                <div key={crypto.symbol} className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 text-sm font-bold">
                      {crypto.icon}
                    </div>
                    <div>
                      <div className="font-medium">{crypto.symbol}</div>
                      <div className="text-xs text-gray-400">{crypto.name}</div>
                    </div>
                  </div>
                  <div className="text-lg font-bold">{crypto.price}</div>
                  <div className={`text-sm ${crypto.change.startsWith('-') ? 'text-red-400' : 'text-green-400'}`}>
                    {crypto.change}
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
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Trade Crypto with TradeCircle?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Access the world&apos;s most popular cryptocurrencies with competitive trading conditions
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 mb-4">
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

      {/* Popular Cryptocurrencies */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Popular Cryptocurrencies</h2>
            <p className="text-gray-600">
              Trade the most popular digital assets with real-time pricing and competitive spreads
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {cryptoCards.map((crypto) => (
              <Card key={crypto.symbol} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 font-bold text-sm">
                      {crypto.icon}
                    </div>
                    <div>
                      <div className="font-medium">{crypto.name}</div>
                      <div className="text-xs text-gray-500">{crypto.symbol}</div>
                    </div>
                  </div>
                  <div className="text-xl font-bold mb-1">{crypto.price}</div>
                  <div className={`text-sm font-medium ${crypto.change.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                    {crypto.change}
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
          <h2 className="text-3xl font-bold mb-8 text-center">Crypto Trading FAQs</h2>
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
      <section className="py-16 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading Crypto Today</h2>
          <p className="text-amber-100 max-w-2xl mx-auto mb-8">
            Open a free account and trade Bitcoin, Ethereum, and 20+ crypto CFDs with competitive spreads, 24/7.
          </p>
          <Button size="lg" asChild className="bg-white text-amber-600 hover:bg-gray-100">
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
