'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Plus, ArrowLeftRight, Minus, ChevronRight, CreditCard, Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react'

const depositMethods = [
  {
    title: 'Crypto',
    description: 'Fund using major cryptocurrencies directly from your wallet.',
    icons: ['₿', 'Ł', '⟠', '◎', 'USDC'],
    extraText: '+ 7 more',
    badges: ['Min: $5', 'Quick withdrawals anytime'],
    color: 'bg-orange-500',
  },
  {
    title: 'USD',
    description: 'Fund via bank, card, e-wallet, and crypto.',
    icons: ['🏦', '💳', '📱', '🔄'],
    badges: ['Min: $5', 'Instant deposits & withdrawals'],
    color: 'bg-blue-500',
  },
  {
    title: 'P2P',
    description: 'Buy and sell USD with other traders. Deposit and withdraw in your local currency.',
    icons: ['👥'],
    badges: ['Local payment methods'],
    color: 'bg-green-500',
  },
  {
    title: 'Payment agent',
    description: 'Deposit and withdraw in your local currency via a verified local agent.',
    icons: ['🏦'],
    badges: ['Verified local agents', 'Local payment methods'],
    color: 'bg-purple-500',
  },
]

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'wallet' | 'trading'>('overview')
  const [showBalance, setShowBalance] = useState(true)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Balance Header */}
      <div className="bg-gray-900 text-white rounded-b-3xl">
        <div className="p-6">
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`text-sm font-medium pb-1 ${
                activeTab === 'overview'
                  ? 'text-white border-b-2 border-red-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('wallet')}
              className={`text-sm font-medium pb-1 ${
                activeTab === 'wallet'
                  ? 'text-white border-b-2 border-red-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Wallet
            </button>
            <button
              onClick={() => setActiveTab('trading')}
              className={`text-sm font-medium pb-1 ${
                activeTab === 'trading'
                  ? 'text-white border-b-2 border-red-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Trading
            </button>
          </div>

          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gray-400 text-sm mb-1">Est. total value</p>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">
                  {showBalance ? '0.00 USD' : '••••••••'}
                </h2>
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors"
                >
                  {showBalance ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
              </div>
              <p className="text-gray-500 text-xs mt-1">Updated just now</p>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button className="flex-1 flex flex-col items-center gap-2 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                <Plus className="h-5 w-5" />
              </div>
              <span className="text-xs">Deposit</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-2 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <ArrowLeftRight className="h-5 w-5" />
              </div>
              <span className="text-xs">Transfer</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-2 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Minus className="h-5 w-5" />
              </div>
              <span className="text-xs">Withdraw</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Make your first deposit */}
        <div>
          <h2 className="text-lg font-bold mb-2">Make your first deposit</h2>
          <p className="text-gray-600 text-sm mb-4">
            Deposit and withdraw instantly, in your local currency, 24/7.
          </p>

          <div className="space-y-4">
            {depositMethods.map((method) => (
              <button
                key={method.title}
                className="w-full bg-white rounded-2xl p-4 border shadow-sm text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 ${method.color} rounded-xl flex items-center justify-center text-white text-lg`}>
                    {method.icons[0]}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold">{method.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{method.description}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {method.icons.slice(1).map((icon, i) => (
                        <span key={i} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm">
                          {icon}
                        </span>
                      ))}
                      {method.extraText && (
                        <span className="text-xs text-gray-500 self-center">{method.extraText}</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {method.badges.map((badge) => (
                        <span
                          key={badge}
                          className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400 mt-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
