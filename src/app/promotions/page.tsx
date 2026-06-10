'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Gift, TrendingUp, Users, Trophy, ArrowRight, Check, Percent, Star, Award, Zap } from 'lucide-react'

const promotions = [
  {
    id: 'welcome',
    title: 'Welcome Bonus',
    subtitle: 'New Trader Offer',
    description: 'Get a 100% bonus on your first deposit up to $5,000. Double your trading capital instantly when you open a live account.',
    badge: 'New Clients',
    icon: Gift,
    highlight: '100% Bonus',
    terms: [
      'Available for new clients only',
      'Minimum deposit: $100',
      'Maximum bonus: $5,000',
      'Bonus must be traded 30x before withdrawal',
      'Valid for 90 days after activation',
      'Cannot be combined with other offers',
    ],
  },
  {
    id: 'deposit',
    title: 'Reload Bonus',
    subtitle: 'Ongoing Offer',
    description: 'Receive a 50% bonus on every subsequent deposit. Keep boosting your capital with every top-up to your account.',
    badge: 'All Clients',
    icon: TrendingUp,
    highlight: '50% Bonus',
    terms: [
      'Available for all verified clients',
      'Minimum deposit: $50',
      'Maximum bonus: $2,000 per deposit',
      'No limit on number of deposits',
      'Bonus must be traded 25x before withdrawal',
      'Available on standard and pro accounts',
    ],
  },
  {
    id: 'contest',
    title: 'Monthly Trading Contest',
    subtitle: 'Compete & Win',
    description: 'Compete with traders worldwide for a share of $100,000 in monthly prizes. Top traders win cash, gadgets, and exclusive rewards.',
    badge: 'Monthly',
    icon: Trophy,
    highlight: '$100K Monthly',
    terms: [
      'Open to all live account holders',
      'Registration opens 1st of each month',
      'Minimum starting balance: $500',
      'Rankings based on percentage return',
      'Prizes distributed within 5 business days',
      'Standard terms and conditions apply',
    ],
  },
  {
    id: 'referral',
    title: 'Refer a Friend',
    subtitle: 'Earn Together',
    description: 'Earn $50 for every friend you refer who opens and funds a live account. Your friend also receives a $50 bonus.',
    badge: 'Unlimited',
    icon: Users,
    highlight: '$50 per Referral',
    terms: [
      'Unlimited referrals allowed',
      'Referred friend must deposit min $200',
      'Both referrer and referee receive $50',
      'Bonus credited within 48 hours of funded account',
      'Referred friend must complete KYC verification',
      'No limit on total referral earnings',
    ],
  },
  {
    id: 'vip',
    title: 'VIP Cashback Program',
    subtitle: 'Premium Traders',
    description: 'High-volume traders receive up to $10 per lot cashback on forex trades. Tiered rewards based on monthly trading volume.',
    badge: 'VIP Only',
    icon: Star,
    highlight: 'Up to $10/Lot',
    terms: [
      'Minimum $10M monthly trading volume',
      'Cashback calculated on closed trades only',
      'Paid monthly on the 15th',
      'Can be withdrawn or used as margin',
      'Tiers: Silver ($5), Gold ($7.50), Platinum ($10)',
      'Contact your account manager to qualify',
    ],
  },
  {
    id: 'zero',
    title: 'Zero Spread Week',
    subtitle: 'Limited Time',
    description: 'One week of zero spreads on all major currency pairs. No commissions, no hidden fees — pure trading at the best prices.',
    badge: 'Limited Time',
    icon: Percent,
    highlight: '0.0 Pips',
    terms: [
      'Available during announced promotional weeks',
      'Major forex pairs only (EUR/USD, GBP/USD, etc.)',
      'No minimum trade volume required',
      'Standard execution applies',
      'Cannot be combined with spread advantage hours',
      'Subject to market conditions',
    ],
  },
]

export default function PromotionsPage() {
  const [expandedPromo, setExpandedPromo] = useState<string | null>(null)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Promotions & Bonuses</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Take advantage of exclusive bonuses, contests, and rewards designed to boost your trading experience at TradeCircle.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">$5,000 max bonus</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">$100K+ in prizes</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">Instant activation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active promotions */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Current Promotions</h2>
            <p className="mt-2 text-muted-foreground">Limited-time offers and ongoing rewards</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {promotions.map((promo) => {
              const Icon = promo.icon
              const isExpanded = expandedPromo === promo.id
              return (
                <div key={promo.id} className="rounded-2xl border bg-card overflow-hidden hover:shadow-lg transition-all">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="rounded-full bg-[#ff4758]/10 p-2">
                          <Icon className="h-5 w-5 text-[#ff4758]" />
                        </div>
                        <span className="text-xs font-medium bg-[#ff4758]/10 text-[#ff4758] px-2.5 py-1 rounded-full">
                          {promo.badge}
                        </span>
                      </div>
                      <span className="text-lg font-bold text-[#ff4758]">{promo.highlight}</span>
                    </div>

                    <h3 className="text-xl font-bold mb-1">{promo.title}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{promo.subtitle}</p>
                    <p className="text-sm text-muted-foreground mb-4">{promo.description}</p>

                    <button
                      onClick={() => setExpandedPromo(isExpanded ? null : promo.id)}
                      className="text-sm font-medium text-[#ff4758] hover:underline mb-4"
                    >
                      {isExpanded ? 'Hide Terms' : 'View Terms & Conditions'}
                    </button>

                    {isExpanded && (
                      <div className="rounded-lg bg-muted/50 p-4 mb-4">
                        <h4 className="text-sm font-semibold mb-2">Terms & Conditions</h4>
                        <ul className="space-y-1.5">
                          {promo.terms.map((term, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                              <Check className="h-3.5 w-3.5 text-[#ff4758] shrink-0 mt-0.5" /> {term}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <button className="w-full rounded-lg bg-[#ff4758] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors">
                      Claim Offer
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">How to Claim a Bonus</h2>
            <p className="mt-2 text-muted-foreground">Simple steps to get started</p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { step: '1', title: 'Open Account', desc: 'Register and verify your TradeCircle account.' },
              { step: '2', title: 'Select Promotion', desc: 'Choose the bonus or promotion you want to claim.' },
              { step: '3', title: 'Make a Deposit', desc: 'Fund your account with the minimum required amount.' },
              { step: '4', title: 'Start Trading', desc: 'Bonus is credited automatically. Start trading!' },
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

      {/* Referral highlight */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#ff4758] text-white p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Referral Program</h2>
                <p className="text-white/80 mb-6">
                  Share TradeCircle with your friends and earn $50 for every successful referral. No limits on how many friends you can invite.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="rounded-lg bg-white/10 p-4 text-center">
                    <p className="text-2xl font-bold">$50</p>
                    <p className="text-xs text-white/70">Your reward</p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-4 text-center">
                    <p className="text-2xl font-bold">$50</p>
                    <p className="text-xs text-white/70">Friend&apos;s bonus</p>
                  </div>
                </div>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#ff4758] hover:bg-white/90 transition-colors"
                >
                  Get Your Referral Link <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {[
                  'Share your unique referral link',
                  'Friend opens and funds an account',
                  'Both of you receive $50',
                  'No limit on referral earnings',
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm font-bold shrink-0">
                      {i + 1}
                    </div>
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Claim Your Bonus Today</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Open a TradeCircle account and take advantage of our generous promotions and bonuses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
            >
              Open Account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-8 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
