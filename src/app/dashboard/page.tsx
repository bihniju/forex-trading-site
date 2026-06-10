'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Bell, Eye, EyeOff, ChevronLeft, ChevronRight, Plus, Sparkles } from 'lucide-react'
import AccountCard from '@/components/dashboard/AccountCard'

const exploreItems = [
  { label: 'CFDs', image: '/images/dashboard/explore-deriv/cfds.png' },
  { label: 'Options', image: '/images/dashboard/explore-deriv/options.png' },
  { label: 'Swap-Free', image: '/images/dashboard/explore-deriv/swapfree.png' },
  { label: 'Gold', image: '/images/dashboard/explore-deriv/gold.png' },
  { label: 'Zero Spread', image: '/images/dashboard/explore-deriv/zerospread.png' },
  { label: 'More', image: '/images/dashboard/explore-deriv/more_icon.png' },
]

const highlights = [
  {
    title: 'Metals',
    description: 'Key metals. Tight spreads. Up to 1:800 leverage.',
    tags: ['MT5', 'Gold', 'Silver', 'Copper'],
    image: '/images/dashboard/higlights/metals.png',
  },
  {
    title: 'US Indices',
    description: '1:400 leverage and record-low spreads on America\'s top indices.',
    tags: ['US Tech 100', 'US SP 500'],
    image: '/images/dashboard/higlights/us_indices.png',
  },
  {
    title: 'Trade crypto',
    description: 'Trade BTC, ETH, and more. Up to 1:1000 leverage.',
    tags: ['CFDs', 'MT5', '24/7'],
    image: '/images/dashboard/higlights/mt5_crypto.png',
  },
  {
    title: 'Crypto transfers',
    description: 'Fast deposits and withdrawals. Low fees.',
    tags: ['SOL', 'ADA', 'BNB'],
    image: '/images/dashboard/higlights/crypto_transfer.png',
  },
  {
    title: 'Zero Spread',
    description: 'Keep more of what you earn.',
    tags: ['CFDs', 'From 0 pips'],
    image: '/images/dashboard/higlights/zero_spreads.png',
  },
]

export default function DashboardHome() {
  const [showBalance, setShowBalance] = useState(true)

  const scrollCarousel = (direction: 'left' | 'right') => {
    const container = document.getElementById('highlights-carousel')
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gray-900 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/profile"
            className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white"
          >
            CI
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            Ask Amy
          </button>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full"
          >
            {showBalance ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">3</span>
          </button>
        </div>
      </div>

      {/* Profile Banner */}
      <div className="bg-gray-900 px-4 pb-8 pt-2">
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-6 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-white mb-2">Set up and verify your profile</h2>
            <button className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full font-medium transition-colors">
              Try real trading
            </button>
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <img
              src="/images/dashboard/trading-home.png"
              alt="Trading"
              className="w-32 h-32 object-contain"
            />
          </div>
        </div>
      </div>

      {/* Demo Trading Section */}
      <div className="px-4 py-6">
        <h2 className="text-lg font-bold mb-4">Try demo trading</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
          <AccountCard
            balance={showBalance ? '10,000.00 USD' : '••••••••'}
            accountType="CFDs"
            isDemo={true}
            platform="MT5"
            showDetails={true}
          />
          <AccountCard
            balance={showBalance ? '10,000.00 USD' : '••••••••'}
            accountType="Options"
            isDemo={true}
            platform=""
            showDetails={false}
          />
          <button className="min-w-[200px] bg-white border-2 border-dashed border-gray-300 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 hover:border-red-400 transition-colors">
            <Plus className="h-8 w-8 text-gray-400" />
            <span className="text-sm font-medium text-gray-600">Add more accounts</span>
          </button>
        </div>
      </div>

      {/* Explore Section */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-bold mb-4">Explore TradeCircle</h2>
        <div className="grid grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <button
              key={item.label}
              className="flex flex-col items-center gap-2 hover:scale-105 transition-transform"
            >
              <div className="w-16 h-16 flex items-center justify-center">
                <img src={item.image} alt={item.label} className="w-14 h-14 object-contain" />
              </div>
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Highlights Section */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Highlights</h2>
          <div className="flex gap-2">
            <button
              onClick={() => scrollCarousel('left')}
              className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollCarousel('right')}
              className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          id="highlights-carousel"
          className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {highlights.map((item) => (
            <div
              key={item.title}
              className="min-w-[240px] bg-white rounded-xl overflow-hidden shadow-sm snap-start flex-shrink-0"
            >
              <div className="h-32 bg-gray-100 flex items-center justify-center">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-gray-600 mb-2">{item.description}</p>
                <div className="flex flex-wrap gap-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 bg-gray-100 rounded-full text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
