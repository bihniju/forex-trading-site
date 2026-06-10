'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Clock, TrendingDown, Zap, Check, ArrowRight, Sparkles } from 'lucide-react'

const spreadSchedules = [
  {
    session: 'Asian Session',
    time: '00:00 - 08:00 UTC',
    description: 'Reduced spreads during quieter Asian market hours on major pairs.',
    icon: '🌏',
    pairs: [
      { name: 'EUR/USD', normal: 1.2, reduced: 0.6 },
      { name: 'GBP/USD', normal: 1.5, reduced: 0.8 },
      { name: 'USD/JPY', normal: 1.0, reduced: 0.5 },
      { name: 'AUD/USD', normal: 1.4, reduced: 0.7 },
    ],
  },
  {
    session: 'London Open',
    time: '07:00 - 10:00 UTC',
    description: 'Tightest spreads of the day during peak London trading hours.',
    icon: '🇬🇧',
    pairs: [
      { name: 'EUR/USD', normal: 1.2, reduced: 0.4 },
      { name: 'GBP/USD', normal: 1.5, reduced: 0.5 },
      { name: 'EUR/GBP', normal: 1.3, reduced: 0.5 },
      { name: 'GBP/JPY', normal: 2.0, reduced: 0.9 },
    ],
  },
  {
    session: 'US Overlap',
    time: '13:00 - 16:00 UTC',
    description: 'Premium spreads during the London-New York session overlap.',
    icon: '🇺🇸',
    pairs: [
      { name: 'EUR/USD', normal: 1.2, reduced: 0.3 },
      { name: 'GBP/USD', normal: 1.5, reduced: 0.4 },
      { name: 'USD/JPY', normal: 1.0, reduced: 0.4 },
      { name: 'USD/CAD', normal: 1.6, reduced: 0.6 },
    ],
  },
]

const eligibleInstruments = [
  { category: 'Major Pairs', items: ['EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CHF', 'USD/CAD', 'NZD/USD', 'EUR/GBP'] },
  { category: 'Cross Pairs', items: ['EUR/GBP', 'EUR/JPY', 'GBP/JPY', 'AUD/JPY', 'EUR/AUD', 'GBP/AUD'] },
  { category: 'Gold & Silver', items: ['XAU/USD', 'XAG/USD'] },
  { category: 'Indices', items: ['US30', 'NAS100', 'SPX500', 'UK100', 'GER40'] },
]

export default function SpreadAdvantageHoursPage() {
  const [activeSession, setActiveSession] = useState(0)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#ff4758]/10 text-[#ff4758] rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" />
              Exclusive to TradeCircle
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Spread Advantage Hours</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Enjoy significantly reduced spreads during specific trading sessions. Maximise your profits with lower trading costs.
            </p>
          </div>
        </div>
      </section>

      {/* Key benefit */}
      <section className="py-12 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: TrendingDown, title: 'Up to 50% Lower Spreads', desc: 'Trade during advantage hours and pay significantly less per trade.' },
              { icon: Clock, title: 'Daily Scheduled Sessions', desc: 'Multiple windows throughout the day for different trading styles.' },
              { icon: Zap, title: 'Instant Activation', desc: 'Reduced spreads apply automatically — no opt-in required.' },
            ].map((feature) => (
              <div key={feature.title} className="flex items-start gap-4 p-5 rounded-xl border bg-card">
                <div className="rounded-full bg-[#ff4758]/10 p-2.5 shrink-0">
                  <feature.icon className="h-5 w-5 text-[#ff4758]" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spread comparison */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Spread Comparison by Session</h2>
            <p className="mt-2 text-muted-foreground">Compare normal spreads vs. advantage hour spreads</p>
          </div>

          <div className="flex gap-3 justify-center mb-8 flex-wrap">
            {spreadSchedules.map((session, i) => (
              <button
                key={session.session}
                onClick={() => setActiveSession(i)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  activeSession === i ? 'bg-[#ff4758] text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {session.icon} {session.session}
              </button>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="rounded-2xl border bg-card overflow-hidden">
              <div className="p-6 border-b bg-muted/30">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{spreadSchedules[activeSession].session}</h3>
                    <p className="text-sm text-muted-foreground">{spreadSchedules[activeSession].description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#ff4758]">{spreadSchedules[activeSession].time}</p>
                  </div>
                </div>
              </div>

              <div className="divide-y">
                {spreadSchedules[activeSession].pairs.map((pair) => (
                  <div key={pair.name} className="flex items-center justify-between px-6 py-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-sm">{pair.name}</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Normal</p>
                        <p className="text-sm line-through text-muted-foreground">{pair.normal.toFixed(1)} pips</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Advantage</p>
                        <p className="text-sm font-bold text-[#ff4758]">{pair.reduced.toFixed(1)} pips</p>
                      </div>
                      <div className="rounded-full bg-green-100 text-green-700 text-xs font-medium px-2.5 py-1">
                        -{Math.round((1 - pair.reduced / pair.normal) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All sessions overview */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">All Advantage Sessions</h2>
            <p className="mt-2 text-muted-foreground">Plan your trading around the best spread windows</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {spreadSchedules.map((session) => (
              <div key={session.session} className="rounded-2xl border bg-card p-6">
                <div className="text-3xl mb-3">{session.icon}</div>
                <h3 className="font-bold text-lg mb-1">{session.session}</h3>
                <p className="text-sm text-[#ff4758] font-medium mb-2">{session.time}</p>
                <p className="text-sm text-muted-foreground mb-4">{session.description}</p>
                <div className="space-y-2">
                  {session.pairs.slice(0, 2).map(pair => (
                    <div key={pair.name} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{pair.name}</span>
                      <span className="font-medium">
                        <span className="line-through text-muted-foreground mr-2">{pair.normal.toFixed(1)}</span>
                        <span className="text-[#ff4758]">{pair.reduced.toFixed(1)} pips</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligible instruments */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Eligible Instruments</h2>
            <p className="mt-2 text-muted-foreground">Reduced spreads apply to all these instruments during advantage hours</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {eligibleInstruments.map((category) => (
              <div key={category.category} className="rounded-2xl border bg-card p-6">
                <h3 className="font-bold mb-3">{category.category}</h3>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-3.5 w-3.5 text-[#ff4758] shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to benefit */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">How to Benefit</h2>
            <p className="mt-2 text-muted-foreground">Follow these simple steps to enjoy reduced spreads</p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { step: '1', title: 'Open Account', desc: 'Create your TradeCircle account in minutes.' },
              { step: '2', title: 'Deposit Funds', desc: 'Fund your account with any payment method.' },
              { step: '3', title: 'Trade During Sessions', desc: 'Open positions during advantage hour windows.' },
              { step: '4', title: 'Save on Spreads', desc: 'Enjoy reduced costs automatically applied.' },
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

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Trading with Tighter Spreads</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Open a TradeCircle account today and take advantage of reduced spreads during every session.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
            >
              Open Account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/trading-specifications"
              className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-8 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              View All Spreads
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
