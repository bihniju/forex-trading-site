'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Trophy, Clock, Users, Award, ArrowRight, Medal, Target } from 'lucide-react'

interface Competition {
  id: string
  name: string
  description: string
  prizePool: string
  participants: number
  maxParticipants: number
  startDate: string
  endDate: string
  status: 'live' | 'upcoming' | 'ended'
  type: string
  rules: string[]
  topPrizes: { rank: string; prize: string }[]
}

const competitions: Competition[] = [
  {
    id: '1',
    name: 'Weekly Forex Showdown',
    description: 'Compete against other traders in a week-long forex trading challenge. Highest percentage gain wins.',
    prizePool: '$50,000',
    participants: 2847,
    maxParticipants: 5000,
    startDate: '2026-06-09',
    endDate: '2026-06-16',
    status: 'live',
    type: 'Forex',
    rules: [
      'Minimum $100 starting balance',
      'All forex pairs eligible',
      'Maximum 1:100 leverage',
      'No hedging allowed',
      'Results based on percentage gain',
    ],
    topPrizes: [
      { rank: '1st', prize: '$25,000' },
      { rank: '2nd', prize: '$15,000' },
      { rank: '3rd', prize: '$10,000' },
    ],
  },
  {
    id: '2',
    name: 'Crypto Trading Championship',
    description: 'Test your crypto trading skills in this high-volatility competition with massive prizes.',
    prizePool: '$100,000',
    participants: 1523,
    maxParticipants: 3000,
    startDate: '2026-06-15',
    endDate: '2026-07-15',
    status: 'upcoming',
    type: 'Crypto',
    rules: [
      'Minimum $500 starting balance',
      'Cryptocurrency pairs only',
      'No leverage restrictions',
      'Trades must be held for minimum 1 hour',
      'Winners announced within 48 hours',
    ],
    topPrizes: [
      { rank: '1st', prize: '$50,000' },
      { rank: '2nd', prize: '$30,000' },
      { rank: '3rd', prize: '$20,000' },
    ],
  },
  {
    id: '3',
    name: 'Gold Rush Challenge',
    description: 'Focus exclusively on gold trading in this specialist competition for precious metals traders.',
    prizePool: '$25,000',
    participants: 987,
    maxParticipants: 2000,
    startDate: '2026-06-10',
    endDate: '2026-06-20',
    status: 'live',
    type: 'Commodities',
    rules: [
      'XAU/USD and XAG/USD only',
      'Minimum $200 starting balance',
      'Maximum 1:50 leverage',
      'Minimum 10 trades required',
      'Sharpe ratio also considered',
    ],
    topPrizes: [
      { rank: '1st', prize: '$12,500' },
      { rank: '2nd', prize: '$7,500' },
      { rank: '3rd', prize: '$5,000' },
    ],
  },
  {
    id: '4',
    name: 'Night Owl Scalping Contest',
    description: 'Perfect for traders who work during Asian session hours. Scalping-focused competition.',
    prizePool: '$15,000',
    participants: 654,
    maxParticipants: 1500,
    startDate: '2026-07-01',
    endDate: '2026-07-07',
    status: 'upcoming',
    type: 'Forex',
    rules: [
      'Trading hours: 00:00-08:00 UTC only',
      'All forex pairs eligible',
      'Maximum trade duration: 4 hours',
      'Minimum 20 trades required',
      'Win rate and profit factor considered',
    ],
    topPrizes: [
      { rank: '1st', prize: '$7,500' },
      { rank: '2nd', prize: '$4,500' },
      { rank: '3rd', prize: '$3,000' },
    ],
  },
]

const leaderboard = [
  { rank: 1, name: 'Alex M.', country: 'UK', return: '+47.3%', trades: 89, avatar: 'AM' },
  { rank: 2, name: 'Sarah K.', country: 'DE', return: '+42.1%', trades: 124, avatar: 'SK' },
  { rank: 3, name: 'James L.', country: 'AU', return: '+38.7%', trades: 67, avatar: 'JL' },
  { rank: 4, name: 'Yuki T.', country: 'JP', return: '+35.2%', trades: 156, avatar: 'YT' },
  { rank: 5, name: 'Maria S.', country: 'BR', return: '+31.8%', trades: 98, avatar: 'MS' },
  { rank: 6, name: 'David C.', country: 'US', return: '+29.4%', trades: 112, avatar: 'DC' },
  { rank: 7, name: 'Chen W.', country: 'SG', return: '+27.1%', trades: 143, avatar: 'CW' },
  { rank: 8, name: 'Emma R.', country: 'CA', return: '+25.6%', trades: 76, avatar: 'ER' },
]

function CountdownTimer({ endDate }: { endDate: string }) {
  const [timeLeft, setTimeLeft] = useState('')

  useEffect(() => {
    const timer = setInterval(() => {
      const end = new Date(endDate).getTime()
      const now = Date.now()
      const diff = end - now
      if (diff <= 0) {
        setTimeLeft('Ended')
        return
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const secs = Math.floor((diff % (1000 * 60)) / 1000)
      setTimeLeft(`${days}d ${hours}h ${mins}m ${secs}s`)
    }, 1000)
    return () => clearInterval(timer)
  }, [endDate])

  return <span>{timeLeft}</span>
}

export default function TradingCompetitionsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'live' | 'upcoming'>('all')

  const filtered = activeTab === 'all' ? competitions : competitions.filter(c => c.status === activeTab)

  const statusColors = {
    live: 'bg-green-100 text-green-700',
    upcoming: 'bg-blue-100 text-blue-700',
    ended: 'bg-gray-100 text-gray-600',
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Trading Competitions</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Compete against traders worldwide for cash prizes and bragging rights. Show your skills and win big on TradeCircle.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">$190K+ in prizes</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">6,000+ participants</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">Weekly events</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitions */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 justify-center mb-8">
            {(['all', 'live', 'upcoming'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all capitalize ${
                  activeTab === tab ? 'bg-[#ff4758] text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {tab === 'all' ? 'All Competitions' : `${tab} Now`}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((comp) => (
              <div key={comp.id} className="rounded-2xl border bg-card overflow-hidden hover:shadow-lg transition-all">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[comp.status]}`}>
                          {comp.status === 'live' ? 'LIVE' : comp.status === 'upcoming' ? 'UPCOMING' : 'ENDED'}
                        </span>
                        <span className="text-xs bg-muted rounded-full px-2.5 py-1">{comp.type}</span>
                      </div>
                      <h3 className="text-xl font-bold">{comp.name}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#ff4758]">{comp.prizePool}</p>
                      <p className="text-xs text-muted-foreground">Prize Pool</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">{comp.description}</p>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="rounded-lg bg-muted/50 p-3 text-center">
                      <Clock className="h-4 w-4 mx-auto mb-1 text-[#ff4758]" />
                      <p className="text-xs text-muted-foreground">Time Left</p>
                      <p className="text-sm font-semibold">
                        {comp.status === 'live' ? (
                          <CountdownTimer endDate={comp.endDate} />
                        ) : comp.status === 'upcoming' ? (
                          'Starts soon'
                        ) : (
                          'Completed'
                        )}
                      </p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3 text-center">
                      <Users className="h-4 w-4 mx-auto mb-1 text-[#ff4758]" />
                      <p className="text-xs text-muted-foreground">Participants</p>
                      <p className="text-sm font-semibold">{comp.participants.toLocaleString()}</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3 text-center">
                      <Target className="h-4 w-4 mx-auto mb-1 text-[#ff4758]" />
                      <p className="text-xs text-muted-foreground">Max Entries</p>
                      <p className="text-sm font-semibold">{comp.maxParticipants.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>{comp.participants} joined</span>
                      <span>{comp.maxParticipants - comp.participants} spots left</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-[#ff4758] rounded-full transition-all"
                        style={{ width: `${(comp.participants / comp.maxParticipants) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Top prizes */}
                  <div className="flex gap-3 mb-4">
                    {comp.topPrizes.map((prize) => (
                      <div key={prize.rank} className="flex-1 rounded-lg bg-muted/50 p-2.5 text-center">
                        <Medal className="h-4 w-4 mx-auto mb-1 text-yellow-500" />
                        <p className="text-xs text-muted-foreground">{prize.rank}</p>
                        <p className="text-sm font-bold">{prize.prize}</p>
                      </div>
                    ))}
                  </div>

                  <button className="w-full rounded-lg bg-[#ff4758] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors">
                    {comp.status === 'live' ? 'Join Now' : comp.status === 'upcoming' ? 'Register Interest' : 'View Results'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold">Global Leaderboard</h2>
            <p className="mt-2 text-muted-foreground">Top performers this week across all competitions</p>
          </div>
          <div className="rounded-2xl border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Rank</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Trader</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Country</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Return</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Trades</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((trader) => (
                    <tr key={trader.rank} className="border-b last:border-b-0 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center justify-center h-7 w-7 rounded-full text-xs font-bold ${
                          trader.rank <= 3 ? 'bg-[#ff4758] text-white' : 'bg-muted text-muted-foreground'
                        }`}>
                          {trader.rank}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-[#ff4758]/10 flex items-center justify-center text-xs font-bold text-[#ff4758]">
                            {trader.avatar}
                          </div>
                          <span className="font-medium text-sm">{trader.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{trader.country}</td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-green-600">{trader.return}</td>
                      <td className="px-4 py-3 text-right text-sm text-muted-foreground">{trader.trades}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Compete?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Open a TradeCircle account today and join our next trading competition for a chance to win amazing prizes.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
          >
            Join a Competition <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
