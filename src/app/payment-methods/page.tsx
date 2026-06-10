'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CreditCard, Building2, Wallet, Bitcoin, Clock, Shield, ArrowRight, Globe, RefreshCw } from 'lucide-react'

const depositMethods = [
  {
    category: 'Credit & Debit Cards',
    icon: CreditCard,
    methods: [
      { name: 'Visa', processingTime: 'Instant', fee: 'Free', minDeposit: '$10', currencies: ['USD', 'EUR', 'GBP'] },
      { name: 'Mastercard', processingTime: 'Instant', fee: 'Free', minDeposit: '$10', currencies: ['USD', 'EUR', 'GBP'] },
      { name: 'Maestro', processingTime: 'Instant', fee: 'Free', minDeposit: '$10', currencies: ['USD', 'EUR'] },
    ],
  },
  {
    category: 'Bank Transfer',
    icon: Building2,
    methods: [
      { name: 'Wire Transfer', processingTime: '1-3 business days', fee: 'Free', minDeposit: '$100', currencies: ['USD', 'EUR', 'GBP', 'AUD'] },
      { name: 'SEPA Transfer', processingTime: '1-2 business days', fee: 'Free', minDeposit: '€50', currencies: ['EUR'] },
      { name: 'Local Bank Transfer', processingTime: 'Same day', fee: 'Free', minDeposit: '$50', currencies: ['USD', 'EUR', 'GBP'] },
    ],
  },
  {
    category: 'E-Wallets',
    icon: Wallet,
    methods: [
      { name: 'Skrill', processingTime: 'Instant', fee: 'Free', minDeposit: '$10', currencies: ['USD', 'EUR', 'GBP'] },
      { name: 'Neteller', processingTime: 'Instant', fee: 'Free', minDeposit: '$10', currencies: ['USD', 'EUR', 'GBP'] },
      { name: 'PayPal', processingTime: 'Instant', fee: 'Free', minDeposit: '$10', currencies: ['USD', 'EUR', 'GBP'] },
      { name: 'FasaPay', processingTime: 'Instant', fee: 'Free', minDeposit: '$10', currencies: ['USD'] },
    ],
  },
  {
    category: 'Cryptocurrency',
    icon: Bitcoin,
    methods: [
      { name: 'Bitcoin (BTC)', processingTime: '10-30 min', fee: 'Free', minDeposit: '$25', currencies: ['USD'] },
      { name: 'Ethereum (ETH)', processingTime: '5-15 min', fee: 'Free', minDeposit: '$25', currencies: ['USD'] },
      { name: 'Tether (USDT)', processingTime: '5-15 min', fee: 'Free', minDeposit: '$10', currencies: ['USD'] },
      { name: 'USDC', processingTime: '5-15 min', fee: 'Free', minDeposit: '$10', currencies: ['USD'] },
    ],
  },
]

const withdrawalMethods = [
  { method: 'Skrill', processingTime: '24 hours', fee: 'Free', minWithdrawal: '$10' },
  { method: 'Neteller', processingTime: '24 hours', fee: 'Free', minWithdrawal: '$10' },
  { method: 'PayPal', processingTime: '24 hours', fee: 'Free', minWithdrawal: '$10' },
  { method: 'Visa', processingTime: '3-5 business days', fee: 'Free', minWithdrawal: '$10' },
  { method: 'Mastercard', processingTime: '3-5 business days', fee: 'Free', minWithdrawal: '$10' },
  { method: 'Wire Transfer', processingTime: '3-7 business days', fee: 'Free', minWithdrawal: '$100' },
  { method: 'Bitcoin (BTC)', processingTime: '24 hours', fee: 'Free', minWithdrawal: '$25' },
  { method: 'Ethereum (ETH)', processingTime: '24 hours', fee: 'Free', minWithdrawal: '$25' },
]

const supportedCurrencies = ['USD', 'EUR', 'GBP', 'AUD', 'JPY', 'CAD', 'CHF', 'NZD', 'SGD', 'HKD']

export default function PaymentMethodsPage() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Payment Methods</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Fast, secure, and fee-free deposits and withdrawals. Choose from a wide range of payment options at TradeCircle.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">Bank-level security</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">Instant deposits</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-[#ff4758]" />
                <span className="font-semibold">10+ currencies</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deposit Methods */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Deposit Methods</h2>
            <p className="mt-2 text-muted-foreground">Fund your account instantly with these secure payment options</p>
          </div>

          <div className="flex gap-3 justify-center mb-8 flex-wrap">
            {depositMethods.map((cat, i) => {
              const Icon = cat.icon
              return (
                <button
                  key={cat.category}
                  onClick={() => setActiveCategory(i)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                    activeCategory === i ? 'bg-[#ff4758] text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {cat.category}
                </button>
              )
            })}
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl border bg-card overflow-hidden">
              <div className="p-6 border-b bg-muted/30">
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = depositMethods[activeCategory].icon
                    return <Icon className="h-6 w-6 text-[#ff4758]" />
                  })()}
                  <h3 className="font-bold text-lg">{depositMethods[activeCategory].category}</h3>
                </div>
              </div>

              <div className="divide-y">
                {depositMethods[activeCategory].methods.map((method) => (
                  <div key={method.name} className="px-6 py-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-sm">{method.name}</h4>
                      <span className="text-sm font-medium text-green-600">{method.fee}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {method.processingTime}
                      </span>
                      <span>Min: {method.minDeposit}</span>
                      <span className="flex items-center gap-1">
                        <RefreshCw className="h-3 w-3" /> {method.currencies.join(', ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Withdrawal Methods */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Withdrawal Methods</h2>
            <p className="mt-2 text-muted-foreground">Fast and hassle-free withdrawals with no hidden fees</p>
          </div>

          <div className="max-w-3xl mx-auto rounded-2xl border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Method</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Processing Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Fee</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground">Min Withdrawal</th>
                  </tr>
                </thead>
                <tbody>
                  {withdrawalMethods.map((method) => (
                    <tr key={method.method} className="border-b last:border-b-0 hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-3.5 text-sm font-medium">{method.method}</td>
                      <td className="px-6 py-3.5 text-sm text-muted-foreground">{method.processingTime}</td>
                      <td className="px-6 py-3.5 text-sm text-green-600 font-medium">{method.fee}</td>
                      <td className="px-6 py-3.5 text-sm text-muted-foreground text-right">{method.minWithdrawal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Supported currencies */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold">Supported Currencies</h2>
            <p className="mt-2 text-muted-foreground">Trade and hold balances in your preferred currency</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {supportedCurrencies.map((currency) => (
              <div key={currency} className="rounded-lg border bg-card px-5 py-3 text-sm font-semibold hover:border-[#ff4758] transition-colors">
                {currency}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security features */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Secure & Reliable</h2>
            <p className="mt-2 text-muted-foreground">Your funds are protected at every step</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Segregated Funds', desc: 'Client funds are held in separate bank accounts, distinct from company funds.' },
              { title: 'SSL Encryption', desc: 'All transactions are protected with 256-bit SSL encryption technology.' },
              { title: 'PCI DSS Compliant', desc: 'We meet the highest standards for payment card industry data security.' },
            ].map((feature) => (
              <div key={feature.title} className="rounded-2xl border bg-card p-6 text-center">
                <Shield className="h-8 w-8 text-[#ff4758] mx-auto mb-3" />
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
          <h2 className="text-3xl font-bold mb-4">Fund Your Account Today</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Choose from multiple payment methods and start trading in minutes on TradeCircle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
            >
              Open Account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-8 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Payment FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
