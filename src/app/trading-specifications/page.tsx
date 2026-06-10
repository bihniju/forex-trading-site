import Link from 'next/link';
import { ArrowRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type SpecRow = {
  instrument: string;
  type: string;
  spread: string;
  leverage: string;
  minLot: string;
  maxLot: string;
  swapLong: string;
  swapShort: string;
  tradingHours: string;
};

const forexSpecs: SpecRow[] = [
  { instrument: 'EUR/USD', type: 'Major', spread: '0.1', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '-6.21', swapShort: '2.84', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'GBP/USD', type: 'Major', spread: '0.2', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '-5.87', swapShort: '1.92', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'USD/JPY', type: 'Major', spread: '0.1', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '3.12', swapShort: '-7.45', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'USD/CHF', type: 'Major', spread: '0.2', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '1.45', swapShort: '-5.32', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'AUD/USD', type: 'Major', spread: '0.2', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '-4.89', swapShort: '1.23', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'USD/CAD', type: 'Major', spread: '0.3', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '-2.11', swapShort: '0.87', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'NZD/USD', type: 'Major', spread: '0.4', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '-5.34', swapShort: '1.56', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'EUR/GBP', type: 'Minor', spread: '0.3', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '-3.45', swapShort: '0.67', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'EUR/JPY', type: 'Minor', spread: '0.3', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '-1.23', swapShort: '-2.34', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'GBP/JPY', type: 'Minor', spread: '0.8', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '-4.56', swapShort: '0.23', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'USD/TRY', type: 'Exotic', spread: '15.0', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-45.2', swapShort: '32.1', tradingHours: 'Mon 00:00 – Fri 22:00' },
  { instrument: 'USD/ZAR', type: 'Exotic', spread: '25.0', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-38.5', swapShort: '28.7', tradingHours: 'Mon 00:00 – Fri 22:00' },
];

const cryptoSpecs: SpecRow[] = [
  { instrument: 'Bitcoin (BTC/USD)', type: 'Crypto', spread: '250.0', leverage: '1:100', minLot: '0.001', maxLot: '10', swapLong: '-125.0', swapShort: '-125.0', tradingHours: '24/7' },
  { instrument: 'Ethereum (ETH/USD)', type: 'Crypto', spread: '15.0', leverage: '1:100', minLot: '0.01', maxLot: '100', swapLong: '-8.50', swapShort: '-8.50', tradingHours: '24/7' },
  { instrument: 'Litecoin (LTC/USD)', type: 'Crypto', spread: '3.5', leverage: '1:100', minLot: '0.1', maxLot: '500', swapLong: '-2.10', swapShort: '-2.10', tradingHours: '24/7' },
  { instrument: 'Ripple (XRP/USD)', type: 'Crypto', spread: '0.005', leverage: '1:100', minLot: '1', maxLot: '50000', swapLong: '-0.003', swapShort: '-0.003', tradingHours: '24/7' },
];

const stockSpecs: SpecRow[] = [
  { instrument: 'Apple (AAPL)', type: 'Stock', spread: '0.12', leverage: '1:20', minLot: '1', maxLot: '5000', swapLong: '-3.20', swapShort: '-1.10', tradingHours: 'Mon 14:30 – Fri 21:00' },
  { instrument: 'Tesla (TSLA)', type: 'Stock', spread: '0.45', leverage: '1:20', minLot: '1', maxLot: '2000', swapLong: '-4.50', swapShort: '-1.80', tradingHours: 'Mon 14:30 – Fri 21:00' },
  { instrument: 'NVIDIA (NVDA)', type: 'Stock', spread: '0.35', leverage: '1:20', minLot: '1', maxLot: '3000', swapLong: '-3.80', swapShort: '-1.50', tradingHours: 'Mon 14:30 – Fri 21:00' },
  { instrument: 'Amazon (AMZN)', type: 'Stock', spread: '0.25', leverage: '1:20', minLot: '1', maxLot: '4000', swapLong: '-2.90', swapShort: '-1.20', tradingHours: 'Mon 14:30 – Fri 21:00' },
  { instrument: 'Microsoft (MSFT)', type: 'Stock', spread: '0.18', leverage: '1:20', minLot: '1', maxLot: '5000', swapLong: '-2.60', swapShort: '-0.90', tradingHours: 'Mon 14:30 – Fri 21:00' },
  { instrument: 'Google (GOOGL)', type: 'Stock', spread: '0.30', leverage: '1:20', minLot: '1', maxLot: '3000', swapLong: '-3.10', swapShort: '-1.30', tradingHours: 'Mon 14:30 – Fri 21:00' },
];

const commoditySpecs: SpecRow[] = [
  { instrument: 'Gold (XAU/USD)', type: 'Commodity', spread: '0.20', leverage: '1:500', minLot: '0.01', maxLot: '100', swapLong: '-6.30', swapShort: '1.85', tradingHours: 'Mon 01:00 – Fri 22:00' },
  { instrument: 'Silver (XAG/USD)', type: 'Commodity', spread: '0.03', leverage: '1:500', minLot: '0.01', maxLot: '100', swapLong: '-3.20', swapShort: '0.95', tradingHours: 'Mon 01:00 – Fri 22:00' },
  { instrument: 'Crude Oil (WTI)', type: 'Commodity', spread: '0.03', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-4.10', swapShort: '0.65', tradingHours: 'Mon 01:00 – Fri 22:00' },
  { instrument: 'Natural Gas', type: 'Commodity', spread: '0.005', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-2.45', swapShort: '0.32', tradingHours: 'Mon 01:00 – Fri 22:00' },
];

const indexSpecs: SpecRow[] = [
  { instrument: 'US 500 (S&P 500)', type: 'Index', spread: '0.4', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-8.50', swapShort: '2.30', tradingHours: 'Mon 01:00 – Fri 22:00' },
  { instrument: 'US Tech 100 (NASDAQ)', type: 'Index', spread: '1.0', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-9.20', swapShort: '2.80', tradingHours: 'Mon 01:00 – Fri 22:00' },
  { instrument: 'US 30 (Dow Jones)', type: 'Index', spread: '1.5', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-7.80', swapShort: '2.10', tradingHours: 'Mon 01:00 – Fri 22:00' },
  { instrument: 'Germany 40 (DAX)', type: 'Index', spread: '1.0', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-5.40', swapShort: '1.50', tradingHours: 'Mon 08:00 – Fri 22:00' },
  { instrument: 'UK 100 (FTSE)', type: 'Index', spread: '1.0', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-4.20', swapShort: '1.20', tradingHours: 'Mon 08:00 – Fri 22:00' },
  { instrument: 'Japan 225 (Nikkei)', type: 'Index', spread: '8.0', leverage: '1:200', minLot: '0.01', maxLot: '100', swapLong: '-3.80', swapShort: '0.95', tradingHours: 'Mon 00:00 – Fri 22:00' },
];

const derivedSpecs: SpecRow[] = [
  { instrument: 'Volatility 10 Index', type: 'Derived', spread: '0.6', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '0', swapShort: '0', tradingHours: '24/7' },
  { instrument: 'Volatility 25 Index', type: 'Derived', spread: '1.0', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '0', swapShort: '0', tradingHours: '24/7' },
  { instrument: 'Volatility 50 Index', type: 'Derived', spread: '2.0', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '0', swapShort: '0', tradingHours: '24/7' },
  { instrument: 'Volatility 75 Index', type: 'Derived', spread: '3.0', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '0', swapShort: '0', tradingHours: '24/7' },
  { instrument: 'Volatility 100 Index', type: 'Derived', spread: '5.0', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '0', swapShort: '0', tradingHours: '24/7' },
  { instrument: 'Crash 3000 Index', type: 'Derived', spread: '50.0', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '0', swapShort: '0', tradingHours: '24/7' },
  { instrument: 'Boom 3000 Index', type: 'Derived', spread: '50.0', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '0', swapShort: '0', tradingHours: '24/7' },
  { instrument: 'Jump 10 Index', type: 'Derived', spread: '1.0', leverage: '1:1000', minLot: '0.01', maxLot: '100', swapLong: '0', swapShort: '0', tradingHours: '24/7' },
];

const faqs = [
  {
    question: 'What do the spread values mean?',
    answer: 'Spread is measured in pips for forex pairs, points for indices and commodities, and absolute price units for crypto. A lower spread means lower trading costs. For example, EUR/USD with a spread of 0.1 means 0.1 pip difference between buy and sell price.',
  },
  {
    question: 'What are swap rates?',
    answer: 'Swap rates are overnight financing charges credited or debited to your account when positions are held past market close. Positive swap long values mean you earn interest; negative values mean you pay. Derived indices have zero swap as they are synthetic instruments.',
  },
  {
    question: 'What is the maximum leverage?',
    answer: 'Maximum leverage varies by instrument type. Forex pairs offer up to 1:1000, derived indices up to 1:1000, commodities up to 1:500, crypto up to 1:100, and stocks up to 1:20. Leverage requirements follow regulatory guidelines.',
  },
  {
    question: 'Can I trade outside market hours?',
    answer: 'Cryptocurrency and derived indices are available 24/7. Traditional forex, stocks, commodities, and indices are available during their respective market hours as shown in the specifications table.',
  },
  {
    question: 'What is the minimum trade size?',
    answer: 'Minimum trade size is 0.01 lots for most instruments (equivalent to 1,000 units for forex). Some instruments like crypto may have different minimums. Check the specifications table for details.',
  },
];

function SpecsTable({ title, specs }: { title: string; specs: SpecRow[] }) {
  return (
    <div className="mb-12">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-[#ff4758]" />
        {title}
      </h3>
      <div className="overflow-x-auto rounded-xl border border-border bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-border">
              <th className="text-left p-3 font-semibold text-muted-foreground">Instrument</th>
              <th className="text-left p-3 font-semibold text-muted-foreground">Type</th>
              <th className="text-right p-3 font-semibold text-muted-foreground">Spread</th>
              <th className="text-right p-3 font-semibold text-muted-foreground">Leverage</th>
              <th className="text-right p-3 font-semibold text-muted-foreground">Min Lot</th>
              <th className="text-right p-3 font-semibold text-muted-foreground">Max Lot</th>
              <th className="text-right p-3 font-semibold text-muted-foreground">Swap Long</th>
              <th className="text-right p-3 font-semibold text-muted-foreground">Swap Short</th>
              <th className="text-left p-3 font-semibold text-muted-foreground">Trading Hours</th>
            </tr>
          </thead>
          <tbody>
            {specs.map((row, i) => (
              <tr key={row.instrument} className={`border-b border-border last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} hover:bg-[#ff4758]/5 transition-colors`}>
                <td className="p-3 font-medium">{row.instrument}</td>
                <td className="p-3">
                  <Badge variant="secondary" className="text-xs">{row.type}</Badge>
                </td>
                <td className="p-3 text-right font-mono">{row.spread}</td>
                <td className="p-3 text-right font-mono">{row.leverage}</td>
                <td className="p-3 text-right font-mono">{row.minLot}</td>
                <td className="p-3 text-right font-mono">{row.maxLot}</td>
                <td className={`p-3 text-right font-mono ${parseFloat(row.swapLong) > 0 ? 'text-green-600' : parseFloat(row.swapLong) < 0 ? 'text-red-600' : 'text-muted-foreground'}`}>
                  {row.swapLong}
                </td>
                <td className={`p-3 text-right font-mono ${parseFloat(row.swapShort) > 0 ? 'text-green-600' : parseFloat(row.swapShort) < 0 ? 'text-red-600' : 'text-muted-foreground'}`}>
                  {row.swapShort}
                </td>
                <td className="p-3 text-muted-foreground whitespace-nowrap">{row.tradingHours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function TradingSpecificationsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-gray-900 via-[#1a1a2e] to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.webp')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#ff4758]/20 text-[#ff4758] border-[#ff4758]/30">
              Specifications
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Trading{' '}
              <span className="text-[#ff4758]">Specifications</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Complete trading conditions for all instruments. Review spreads, leverage, trading hours, swap rates, and lot sizes before you trade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-[#ff4758] hover:bg-[#ff4758]/90 text-white">
                <Link href="/register">
                  Start Trading
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-gray-600 text-white hover:bg-white/10">
                <Link href="/markets">Browse Markets</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Stats */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '150+', label: 'Instruments' },
              { value: '1:1000', label: 'Max Leverage' },
              { value: '0.1 pips', label: 'From Spreads' },
              { value: '24/7', label: 'Market Access' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-[#ff4758]">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forex Specs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold">Forex</h2>
            <Badge className="bg-[#ff4758] text-white">{forexSpecs.length} pairs</Badge>
          </div>
          <p className="text-muted-foreground mb-6">Major, minor, and exotic currency pairs with competitive spreads and up to 1:1000 leverage.</p>
          <SpecsTable title="Currency Pairs" specs={forexSpecs} />
        </div>
      </section>

      {/* Crypto Specs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold">Crypto</h2>
            <Badge className="bg-[#ff4758] text-white">{cryptoSpecs.length} pairs</Badge>
          </div>
          <p className="text-muted-foreground mb-6">Trade cryptocurrencies 24/7 with fixed spreads. Swap-free crypto trading with no overnight fees.</p>
          <SpecsTable title="Cryptocurrency Pairs" specs={cryptoSpecs} />
        </div>
      </section>

      {/* Stocks Specs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold">Stocks</h2>
            <Badge className="bg-[#ff4758] text-white">{stockSpecs.length} stocks</Badge>
          </div>
          <p className="text-muted-foreground mb-6">CFDs on leading global stocks. Trade with up to 1:20 leverage during market hours.</p>
          <SpecsTable title="Global Stocks" specs={stockSpecs} />
        </div>
      </section>

      {/* Commodities Specs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold">Commodities</h2>
            <Badge className="bg-[#ff4758] text-white">{commoditySpecs.length} instruments</Badge>
          </div>
          <p className="text-muted-foreground mb-6">Precious metals and energy commodities with high leverage and tight spreads.</p>
          <SpecsTable title="Commodities" specs={commoditySpecs} />
        </div>
      </section>

      {/* Indices Specs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold">Stock Indices</h2>
            <Badge className="bg-[#ff4758] text-white">{indexSpecs.length} indices</Badge>
          </div>
          <p className="text-muted-foreground mb-6">Major global stock indices including S&P 500, NASDAQ, DAX, and more.</p>
          <SpecsTable title="Stock Indices" specs={indexSpecs} />
        </div>
      </section>

      {/* Derived Specs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold">Derived Indices</h2>
            <Badge className="bg-[#ff4758] text-white">{derivedSpecs.length} indices</Badge>
          </div>
          <p className="text-muted-foreground mb-6">Exclusive synthetic indices available 24/7 with zero swap rates and up to 1:1000 leverage.</p>
          <SpecsTable title="Synthetic & Derived Indices" specs={derivedSpecs} />
        </div>
      </section>

      {/* Important Notes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-bold text-blue-900 mb-2">Important Notes</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>Spreads are variable and may widen during high volatility or news events.</li>
                    <li>Leverage limits may be reduced during periods of extreme market volatility.</li>
                    <li>Swap rates are updated daily and may vary based on market conditions.</li>
                    <li>All trading hours are in server time (GMT+2 / GMT+3 during DST).</li>
                    <li>Specifications may vary depending on your account type.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">FAQ</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border border-border rounded-xl overflow-hidden bg-white">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-medium hover:bg-gray-50 transition-colors list-none">
                  {faq.question}
                  <span className="ml-4 text-muted-foreground group-open:rotate-180 transition-transform shrink-0">▾</span>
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
            Ready to Trade?
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            Open a TradeCircle account and access all these instruments with competitive trading conditions.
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
        </div>
      </section>
    </div>
  );
}
