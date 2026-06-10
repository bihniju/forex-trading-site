'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calculator, DollarSign, TrendingUp, BarChart3, ArrowRight, Info } from 'lucide-react'

const calculators = [
  { id: 'pip', name: 'Pip Calculator', icon: Calculator, description: 'Calculate the value of a pip movement for any currency pair.' },
  { id: 'margin', name: 'Margin Calculator', icon: DollarSign, description: 'Determine the margin required to open a position.' },
  { id: 'pnl', name: 'Profit/Loss Calculator', icon: TrendingUp, description: 'Estimate potential profit or loss on a trade.' },
  { id: 'position', name: 'Position Size Calculator', icon: BarChart3, description: 'Calculate optimal position size based on risk tolerance.' },
]

const currencyPairs = [
  { label: 'EUR/USD', pipValue: 10 },
  { label: 'GBP/USD', pipValue: 10 },
  { label: 'USD/JPY', pipValue: 6.67 },
  { label: 'AUD/USD', pipValue: 10 },
  { label: 'USD/CAD', pipValue: 7.50 },
  { label: 'EUR/GBP', pipValue: 12.50 },
  { label: 'USD/CHF', pipValue: 11.00 },
  { label: 'NZD/USD', pipValue: 10 },
]

export default function TradingCalculatorsPage() {
  const [activeCalc, setActiveCalc] = useState('pip')

  // Pip calculator state
  const [pipPair, setPipPair] = useState('EUR/USD')
  const [pipLots, setPipLots] = useState('1')
  const [pipValue, setPipValue] = useState('0')

  // Margin calculator state
  const [marginPair, setMarginPair] = useState('EUR/USD')
  const [marginLots, setMarginLots] = useState('1')
  const [marginLeverage, setMarginLeverage] = useState('100')
  const [marginResult, setMarginResult] = useState('0')

  // P/L calculator state
  const [plEntry, setPlEntry] = useState('1.1000')
  const [plExit, setPlExit] = useState('1.1050')
  const [plLots, setPlLots] = useState('1')
  const [plDirection, setPlDirection] = useState<'buy' | 'sell'>('buy')
  const [plResult, setPlResult] = useState<{ profit: number; pips: number } | null>(null)

  // Position size calculator state
  const [posAccount, setPosAccount] = useState('10000')
  const [posRisk, setPosRisk] = useState('2')
  const [posSL, setPosSL] = useState('50')
  const [posResult, setPosResult] = useState('0')

  const calculatePip = () => {
    const pair = currencyPairs.find(p => p.label === pipPair)
    const lots = parseFloat(pipLots) || 0
    if (pair) {
      setPipValue((pair.pipValue * lots).toFixed(2))
    }
  }

  const calculateMargin = () => {
    const lots = parseFloat(marginLots) || 0
    const leverage = parseFloat(marginLeverage) || 1
    const notional = lots * 100000 * 1.1
    setMarginResult((notional / leverage).toFixed(2))
  }

  const calculatePL = () => {
    const entry = parseFloat(plEntry) || 0
    const exit = parseFloat(plExit) || 0
    const lots = parseFloat(plLots) || 0
    const diff = plDirection === 'buy' ? exit - entry : entry - exit
    const pips = diff * 10000
    const profit = pips * lots * 10
    setPlResult({ profit: parseFloat(profit.toFixed(2)), pips: parseFloat(pips.toFixed(1)) })
  }

  const calculatePosition = () => {
    const account = parseFloat(posAccount) || 0
    const risk = parseFloat(posRisk) || 0
    const sl = parseFloat(posSL) || 1
    const riskAmount = account * (risk / 100)
    const pipValuePerLot = 10
    const lots = riskAmount / (sl * pipValuePerLot)
    setPosResult(lots.toFixed(2))
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Trading Calculators</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional-grade calculators to help you manage risk, plan trades, and optimise your trading strategy on TradeCircle.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator selector */}
      <section className="py-8 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {calculators.map((calc) => {
              const Icon = calc.icon
              return (
                <button
                  key={calc.id}
                  onClick={() => setActiveCalc(calc.id)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                    activeCalc === calc.id
                      ? 'bg-[#ff4758] text-white shadow-md'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {calc.name}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Calculator content */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Calculator form */}
            <div className="lg:col-span-2">
              {activeCalc === 'pip' && (
                <div className="rounded-2xl border bg-card p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="rounded-full bg-[#ff4758]/10 p-3">
                      <Calculator className="h-6 w-6 text-[#ff4758]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Pip Calculator</h2>
                      <p className="text-sm text-muted-foreground">Calculate the value of a single pip movement</p>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Currency Pair</label>
                      <select
                        value={pipPair}
                        onChange={(e) => setPipPair(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                      >
                        {currencyPairs.map(p => (
                          <option key={p.label} value={p.label}>{p.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Lot Size</label>
                      <input
                        type="number"
                        value={pipLots}
                        onChange={(e) => setPipLots(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                        step="0.01"
                        min="0.01"
                      />
                    </div>
                    <button
                      onClick={calculatePip}
                      className="w-full rounded-lg bg-[#ff4758] px-6 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
                    >
                      Calculate
                    </button>
                  </div>
                </div>
              )}

              {activeCalc === 'margin' && (
                <div className="rounded-2xl border bg-card p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="rounded-full bg-[#ff4758]/10 p-3">
                      <DollarSign className="h-6 w-6 text-[#ff4758]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Margin Calculator</h2>
                      <p className="text-sm text-muted-foreground">Determine margin required for a position</p>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Currency Pair</label>
                      <select
                        value={marginPair}
                        onChange={(e) => setMarginPair(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                      >
                        {currencyPairs.map(p => (
                          <option key={p.label} value={p.label}>{p.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Lot Size</label>
                      <input
                        type="number"
                        value={marginLots}
                        onChange={(e) => setMarginLots(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                        step="0.01"
                        min="0.01"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Leverage</label>
                      <select
                        value={marginLeverage}
                        onChange={(e) => setMarginLeverage(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                      >
                        <option value="10">1:10</option>
                        <option value="20">1:20</option>
                        <option value="30">1:30</option>
                        <option value="50">1:50</option>
                        <option value="100">1:100</option>
                        <option value="200">1:200</option>
                        <option value="500">1:500</option>
                      </select>
                    </div>
                    <button
                      onClick={calculateMargin}
                      className="w-full rounded-lg bg-[#ff4758] px-6 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
                    >
                      Calculate
                    </button>
                  </div>
                </div>
              )}

              {activeCalc === 'pnl' && (
                <div className="rounded-2xl border bg-card p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="rounded-full bg-[#ff4758]/10 p-3">
                      <TrendingUp className="h-6 w-6 text-[#ff4758]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Profit/Loss Calculator</h2>
                      <p className="text-sm text-muted-foreground">Estimate your potential profit or loss</p>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex gap-3">
                      <button
                        onClick={() => setPlDirection('buy')}
                        className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-all ${
                          plDirection === 'buy' ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        Buy / Long
                      </button>
                      <button
                        onClick={() => setPlDirection('sell')}
                        className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-all ${
                          plDirection === 'sell' ? 'bg-red-500 text-white' : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        Sell / Short
                      </button>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Entry Price</label>
                      <input
                        type="number"
                        value={plEntry}
                        onChange={(e) => setPlEntry(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                        step="0.0001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Exit Price</label>
                      <input
                        type="number"
                        value={plExit}
                        onChange={(e) => setPlExit(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                        step="0.0001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Lot Size</label>
                      <input
                        type="number"
                        value={plLots}
                        onChange={(e) => setPlLots(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                        step="0.01"
                        min="0.01"
                      />
                    </div>
                    <button
                      onClick={calculatePL}
                      className="w-full rounded-lg bg-[#ff4758] px-6 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
                    >
                      Calculate
                    </button>
                  </div>
                </div>
              )}

              {activeCalc === 'position' && (
                <div className="rounded-2xl border bg-card p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="rounded-full bg-[#ff4758]/10 p-3">
                      <BarChart3 className="h-6 w-6 text-[#ff4758]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Position Size Calculator</h2>
                      <p className="text-sm text-muted-foreground">Find the optimal lot size for your risk</p>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Account Balance (USD)</label>
                      <input
                        type="number"
                        value={posAccount}
                        onChange={(e) => setPosAccount(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Risk per Trade (%)</label>
                      <input
                        type="number"
                        value={posRisk}
                        onChange={(e) => setPosRisk(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                        step="0.5"
                        min="0.5"
                        max="10"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Stop Loss (Pips)</label>
                      <input
                        type="number"
                        value={posSL}
                        onChange={(e) => setPosSL(e.target.value)}
                        className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758]"
                        min="1"
                      />
                    </div>
                    <button
                      onClick={calculatePosition}
                      className="w-full rounded-lg bg-[#ff4758] px-6 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
                    >
                      Calculate
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Results panel */}
            <div className="space-y-6">
              <div className="rounded-2xl border bg-card p-6">
                <h3 className="text-lg font-bold mb-4">Result</h3>
                {activeCalc === 'pip' && (
                  <div className="space-y-4">
                    <div className="rounded-lg bg-muted/50 p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Pip Value</p>
                      <p className="text-3xl font-bold text-[#ff4758]">${pipValue}</p>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>Pair: {pipPair}</p>
                      <p>Lot size: {pipLots}</p>
                      <p>Contract size: 100,000 units</p>
                    </div>
                  </div>
                )}
                {activeCalc === 'margin' && (
                  <div className="space-y-4">
                    <div className="rounded-lg bg-muted/50 p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Required Margin</p>
                      <p className="text-3xl font-bold text-[#ff4758]">${marginResult}</p>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>Pair: {marginPair}</p>
                      <p>Leverage: 1:{marginLeverage}</p>
                      <p>Lot size: {marginLots}</p>
                    </div>
                  </div>
                )}
                {activeCalc === 'pnl' && (
                  <div className="space-y-4">
                    {plResult ? (
                      <>
                        <div className={`rounded-lg p-4 text-center ${plResult.profit >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                          <p className="text-sm text-muted-foreground mb-1">
                            {plResult.profit >= 0 ? 'Estimated Profit' : 'Estimated Loss'}
                          </p>
                          <p className={`text-3xl font-bold ${plResult.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {plResult.profit >= 0 ? '+' : ''}${plResult.profit.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">{plResult.pips} pips</p>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                          <p>Direction: {plDirection === 'buy' ? 'Buy / Long' : 'Sell / Short'}</p>
                          <p>Entry: {plEntry}</p>
                          <p>Exit: {plExit}</p>
                          <p>Lot size: {plLots}</p>
                        </div>
                      </>
                    ) : (
                      <p className="text-sm text-muted-foreground text-center py-4">Click calculate to see results</p>
                    )}
                  </div>
                )}
                {activeCalc === 'position' && (
                  <div className="space-y-4">
                    <div className="rounded-lg bg-muted/50 p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Recommended Lot Size</p>
                      <p className="text-3xl font-bold text-[#ff4758]">{posResult}</p>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>Account: ${parseFloat(posAccount).toLocaleString()}</p>
                      <p>Risk: {posRisk}% (${(parseFloat(posAccount) * parseFloat(posRisk) / 100).toFixed(0)})</p>
                      <p>Stop loss: {posSL} pips</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Disclaimer */}
              <div className="rounded-2xl border bg-card p-6">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-[#ff4758] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Disclaimer</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      These calculators are for informational purposes only and do not constitute financial advice. Results are approximate and may vary based on market conditions, spread, and execution. Always conduct your own analysis before trading.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Why Use Our Calculators?</h2>
            <p className="mt-2 text-muted-foreground">Essential tools for informed trading decisions</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Accurate Results', desc: 'Real-time pricing data for precise calculations across all supported instruments.' },
              { title: 'Risk Management', desc: 'Better understand your exposure and manage risk with confidence on every trade.' },
              { title: 'Instant & Free', desc: 'All calculators are completely free and provide instant results for quick decision-making.' },
            ].map((feature) => (
              <div key={feature.title} className="rounded-2xl border bg-card p-6 text-center">
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Trade Smarter?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Open a TradeCircle account and access all trading tools, calculators, and 500+ instruments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
            >
              Open Account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/markets"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-input bg-background px-8 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Explore Markets
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
