'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

interface TickerItem {
  symbol: string;
  price: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
}

const tickerData: TickerItem[] = [
  { symbol: 'EUR/USD', price: '1.0842', change: '+0.0012', changePercent: '+0.11%', isPositive: true },
  { symbol: 'GBP/USD', price: '1.2634', change: '-0.0023', changePercent: '-0.18%', isPositive: false },
  { symbol: 'USD/JPY', price: '154.23', change: '+0.45', changePercent: '+0.29%', isPositive: true },
  { symbol: 'BTC/USD', price: '61,492', change: '-1,283', changePercent: '-2.05%', isPositive: false },
  { symbol: 'ETH/USD', price: '1,629', change: '-34', changePercent: '-2.08%', isPositive: false },
  { symbol: 'XAU/USD', price: '2,345', change: '+12', changePercent: '+0.52%', isPositive: true },
  { symbol: 'US30', price: '39,125', change: '+156', changePercent: '+0.40%', isPositive: true },
  { symbol: 'SPX500', price: '5,234', change: '+23', changePercent: '+0.44%', isPositive: true },
  { symbol: 'NAS100', price: '18,456', change: '+89', changePercent: '+0.48%', isPositive: true },
  { symbol: 'USD/CHF', price: '0.8912', change: '-0.0015', changePercent: '-0.17%', isPositive: false },
];

export default function PriceTicker() {
  return (
    <div className="bg-gray-900 text-white py-2 overflow-hidden">
      <div className="animate-ticker flex whitespace-nowrap">
        {[...tickerData, ...tickerData].map((item, index) => (
          <div
            key={`${item.symbol}-${index}`}
            className="inline-flex items-center gap-3 px-6 border-r border-gray-700 last:border-r-0"
          >
            <span className="text-sm font-medium">{item.symbol}</span>
            <span className="text-sm">${item.price}</span>
            <span className={`flex items-center gap-1 text-xs ${item.isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {item.isPositive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {item.changePercent}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
