'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Star, TrendingUp, Users, Shield, ArrowRight, Check, Zap, BarChart3 } from 'lucide-react'

const signalProviders = [
  {
    name: 'ForexPro Signals',
    rating: 4.9,
    followers: 12400,
    monthlyReturn: 18.5,
    maxDrawdown: 8.2,
    winRate: 74,
    riskLevel: 'Medium',
    trades: 342,
    copied: 8200,
    pairs: ['EUR/USD', 'GBP/USD', 'USD/JPY'],
    since: '2022',
  },
  {
    name: 'Gold Rush Trading',
    rating: 4.8,
    followers: 9800,
    monthlyReturn: 22.1,
    maxDrawdown: 12.5,
    winRate: 68,
    riskLevel: 'High',
    trades: 215,
    copied: 6100,
    pairs: ['XAU/USD', 'XAG/USD', 'EUR/USD'],
    since: '2023',
  },
  {
    name: 'Conservative FX',
    rating: 4.7,
    followers: 15600,
    monthlyReturn: 8.4,
    maxDrawdown: 3.1,
    winRate: 82,
    riskLevel: 'Low',
    trades: 587,
    copied: 11200,
    pairs: ['EUR/USD', 'AUD/USD', 'USD/CAD'],
    since: '2021',
  },
  {
    name: 'Crypto Forex Elite',
    rating: 4.6,
    followers: 7300,
    monthlyReturn: 31.2,
    maxDrawdown: 18.7,
    winRate: 62,
    riskLevel: 'High',
    trades: 178,
    copied: 4500,
    pairs: ['BTC/USD', 'ETH/USD', 'EUR/USD'],
    since: '2023',
  },
  {
    name: 'Steady Gains',
    rating: 4.8,
    followers: 11200,
    monthlyReturn: 11.3,
    maxDrawdown: 5.4,
    winRate: 76,
    riskLevel: 'Medium',
    trades: 423,
    copied: 7800,
    pairs: ['GBP/JPY', 'EUR/GBP', 'USD/CHF'],
    since: '2022',
  },
  {
    name: 'Index Masters',
    rating: 4.5,
    followers: 5600,
    monthlyReturn: 15.7,
    maxDrawdown: 9.8,
    winRate: 71,
    riskLevel: 'Medium',
    trades: 267,
    copied: 3900,
    pairs: ['US30', 'NAS100', 'SPX500'],
    since: '2023',
  },
]

const plans = [
  { name: 'Basic', price: 'Free', features: ['3 signal providers', 'Basic stats', 'Email notifications', 'Manual execution'], cta: 'Get Started' },
  { name: 'Pro', price: '$29/mo', features: ['Unlimited providers', 'Full analytics', 'Real-time alerts', 'Auto-copy feature', 'Priority support'], cta: 'Start Free Trial', popular: true },
  { name: 'Premium', price: '$79/mo', features: ['Everything in Pro', 'Custom risk settings', 'API access', 'Dedicated manager', 'Advanced risk tools', 'Multi-account copy'], cta: 'Contact Sales' },
]

export default function MT5TradingSignalsPage() {
  const [filter, setFilter] = useState('all')

  const riskColors: Record<string, string> = {
    Low: 'bg-green-100 text-green-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    High: 'bg-red-100 text-red-700',
  }

  const filtered = filter === 'all'
    ? signalProviders
    : signalProviders.filter(p => p.riskLevel.toLowerCase() === filter)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">MT5 Trading Signals</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Copy top-performing traders automatically. Access verified signal providers with transparent performance history on TradeCircle MT5.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
                >
                  Start Copying <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-input bg-background px-8 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  Try Demo
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, label: 'Active Copiers', value: '42,000+' },
                { icon: TrendingUp, label: 'Avg Monthly Return', value: '14.2%' },
                { icon: Shield, label: 'Verified Providers', value: '120+' },
                { icon: Zap, label: 'Avg Execution', value: '<50ms' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border bg-card p-5">
                  <stat.icon className="h-6 w-6 text-[#ff4758] mb-2" />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">How Copy Trading Works</h2>
            <p className="mt-2 text-muted-foreground">Three simple steps to start copying signals</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { step: '1', title: 'Choose a Provider', desc: 'Browse verified signal providers and analyse their performance, risk level, and trading history.' },
              { step: '2', title: 'Set Your Parameters', desc: 'Define your risk settings, position sizing, and which trades to copy automatically.' },
              { step: '3', title: 'Copy & Earn', desc: 'Trades are executed automatically in your MT5 account in real-time with full transparency.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ff4758] text-white font-bold text-lg">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signal Providers */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold">Top Signal Providers</h2>
            <p className="mt-2 text-muted-foreground">Browse verified providers with transparent track records</p>
          </div>

          <div className="flex gap-3 justify-center mb-8">
            {['all', 'low', 'medium', 'high'].map((level) => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all capitalize ${
                  filter === level ? 'bg-[#ff4758] text-white' : 'bg-card border text-muted-foreground hover:bg-muted'
                }`}
              >
                {level === 'all' ? 'All Risk Levels' : `${level} Risk`}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((provider) => (
              <div key={provider.name} className="rounded-2xl border bg-card p-6 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold">{provider.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{provider.rating}</span>
                      <span className="text-xs text-muted-foreground ml-1">since {provider.since}</span>
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${riskColors[provider.riskLevel]}`}>
                    {provider.riskLevel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="rounded-lg bg-muted/50 p-3 text-center">
                    <p className="text-lg font-bold text-[#ff4758]">+{provider.monthlyReturn}%</p>
                    <p className="text-xs text-muted-foreground">Monthly Return</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3 text-center">
                    <p className="text-lg font-bold">{provider.winRate}%</p>
                    <p className="text-xs text-muted-foreground">Win Rate</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {provider.followers.toLocaleString()} followers</span>
                  <span className="flex items-center gap-1"><BarChart3 className="h-3 w-3" /> {provider.trades} trades</span>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <span>Max DD: {provider.maxDrawdown}%</span>
                  <span>Copied by: {provider.copied.toLocaleString()}</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {provider.pairs.map(pair => (
                    <span key={pair} className="text-xs bg-muted rounded-full px-2 py-0.5">{pair}</span>
                  ))}
                </div>

                <button className="w-full rounded-lg bg-[#ff4758] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors">
                  Copy Signals
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Signal Subscription Plans</h2>
            <p className="mt-2 text-muted-foreground">Choose the plan that fits your trading needs</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-2xl border p-6 ${plan.popular ? 'border-[#ff4758] bg-card shadow-lg relative' : 'bg-card'}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff4758] text-white text-xs font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="font-bold text-lg">{plan.name}</h3>
                <p className="text-3xl font-bold mt-2">{plan.price}</p>
                <ul className="mt-4 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-[#ff4758] shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full mt-6 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  plan.popular ? 'bg-[#ff4758] text-white hover:bg-[#ff4758]/90' : 'border border-input bg-background hover:bg-accent'
                }`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#ff4758] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Copying Today</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Join thousands of traders who are already benefiting from automated copy trading on TradeCircle MT5.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-sm font-medium text-[#ff4758] hover:bg-white/90 transition-colors"
          >
            Open Free Account <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
