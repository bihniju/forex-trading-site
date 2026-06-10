'use client';

import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function TradingCalculatorPage() {
  const [instrument, setInstrument] = useState('EUR/USD');
  const [lotSize, setLotSize] = useState('1');
  const [entryPrice, setEntryPrice] = useState('1.0842');
  const [exitPrice, setExitPrice] = useState('1.0900');
  const [accountCurrency, setAccountCurrency] = useState('USD');

  // Simple calculation for demo purposes
  const calculatePnL = () => {
    const lots = parseFloat(lotSize) || 0;
    const entry = parseFloat(entryPrice) || 0;
    const exit = parseFloat(exitPrice) || 0;
    const pipValue = 10; // Simplified pip value for major pairs
    const pips = (exit - entry) * 10000;
    const pnl = lots * pips * pipValue;
    return { pips: pips.toFixed(1), pnl: pnl.toFixed(2) };
  };

  const { pips, pnl } = calculatePnL();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 text-primary mx-auto mb-6">
            <Calculator className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Trading Calculator</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Calculate your potential profit or loss before placing a trade.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Input Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Trade Parameters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Instrument</label>
                    <select
                      value={instrument}
                      onChange={(e) => setInstrument(e.target.value)}
                      className="w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>EUR/USD</option>
                      <option>GBP/USD</option>
                      <option>USD/JPY</option>
                      <option>USD/CHF</option>
                      <option>AUD/USD</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Lot Size</label>
                    <input
                      type="number"
                      value={lotSize}
                      onChange={(e) => setLotSize(e.target.value)}
                      step="0.01"
                      min="0.01"
                      className="w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Entry Price</label>
                    <input
                      type="number"
                      value={entryPrice}
                      onChange={(e) => setEntryPrice(e.target.value)}
                      step="0.0001"
                      className="w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Exit Price</label>
                    <input
                      type="number"
                      value={exitPrice}
                      onChange={(e) => setExitPrice(e.target.value)}
                      step="0.0001"
                      className="w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Account Currency</label>
                    <select
                      value={accountCurrency}
                      onChange={(e) => setAccountCurrency(e.target.value)}
                      className="w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>USD</option>
                      <option>EUR</option>
                      <option>GBP</option>
                    </select>
                  </div>
                </CardContent>
              </Card>

              {/* Results Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-6 rounded-xl bg-gray-50">
                    <div className="text-sm text-gray-500 mb-1">Pips</div>
                    <div className="text-3xl font-bold">{pips}</div>
                  </div>

                  <div className="p-6 rounded-xl bg-gray-50">
                    <div className="text-sm text-gray-500 mb-1">Profit/Loss</div>
                    <div className={`text-3xl font-bold ${parseFloat(pnl) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {parseFloat(pnl) >= 0 ? '+' : ''}{accountCurrency === 'USD' ? '$' : accountCurrency} {pnl}
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-100">
                    <div className="text-sm text-blue-800">
                      <strong>Note:</strong> This is a simplified calculation for demonstration purposes. 
                      Actual profit/loss may vary based on spread, swaps, and other factors.
                    </div>
                  </div>

                  <Button className="w-full" asChild>
                    <a href="/register">Start Trading</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
