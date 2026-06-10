'use client'

import { useState } from 'react'
import { RefreshCw, BarChart3, RotateCcw } from 'lucide-react'

const tradeTypes = [
  { label: 'Rise/Fall', icon: '↕️', color: 'text-green-500' },
  { label: 'Higher/Lower', icon: '↗️', color: 'text-blue-500' },
  { label: 'Matches/Differs', icon: '🎯', color: 'text-purple-500' },
  { label: 'Even/Odd', icon: '🔢', color: 'text-orange-500' },
  { label: 'Accumulators', icon: '➕', color: 'text-teal-500' },
  { label: 'Over/Under', icon: '⚖️', color: 'text-indigo-500' },
  { label: 'Multipliers', icon: '✖️', color: 'text-red-500' },
  { label: 'Touch/No Touch', icon: '👆', color: 'text-pink-500' },
  { label: 'Vanillas', icon: '🍦', color: 'text-amber-500' },
  { label: 'Turbos', icon: '🚀', color: 'text-cyan-500' },
]

export default function OptionsPage() {
  const [activeTab, setActiveTab] = useState<'real' | 'demo'>('demo')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [activePlatform, setActivePlatform] = useState('TradeCircle Trader')

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Balance Header */}
      <div className="bg-gray-900 text-white rounded-b-3xl">
        <div className="p-6">
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setActiveTab('real')}
              className={`text-sm font-medium pb-1 ${
                activeTab === 'real'
                  ? 'text-white border-b-2 border-red-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Real
            </button>
            <button
              onClick={() => setActiveTab('demo')}
              className={`text-sm font-medium pb-1 ${
                activeTab === 'demo'
                  ? 'text-white border-b-2 border-red-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Demo
            </button>
          </div>

          <div className="mb-4">
            <p className="text-gray-400 text-sm mb-1">Total trading value</p>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold">10,000.00 USD</h2>
              <button
                onClick={handleRefresh}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
            </div>
            <p className="text-gray-500 text-xs mt-1">Updated just now</p>
          </div>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 rounded-xl font-medium transition-colors">
              <BarChart3 className="h-5 w-5" />
              Trade
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors">
              <RotateCcw className="h-5 w-5" />
              Reset balance
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Featured Strategies */}
        <div>
          <h2 className="text-lg font-bold mb-4">Featured</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
            {/* Rise / Fall */}
            <div className="min-w-[300px] bg-white rounded-2xl overflow-hidden border shadow-sm">
              <div className="h-32 bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <span className="text-5xl">📈</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">Rise / Fall</h3>
                <p className="text-sm text-gray-600 mb-3">Predict whether the market price will rise or fall by the end of your contract.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">100+ markets</span>
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">From 1 USD</span>
                </div>
                <button className="w-full py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
                  Trade now
                </button>
              </div>
            </div>

            {/* Trade on Gold */}
            <div className="min-w-[300px] bg-white rounded-2xl overflow-hidden border shadow-sm">
              <div className="h-32 bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center">
                <img src="/images/dashboard/explore-deriv/gold.png" alt="Gold" className="w-20 h-20 object-contain" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">Trade on Gold</h3>
                <p className="text-sm text-gray-600 mb-3">Predict whether gold prices will rise or fall. Trade one of the world&apos;s most popular commodities.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">24/5 trading</span>
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">From 1 USD</span>
                </div>
                <button className="w-full py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
                  Trade now
                </button>
              </div>
            </div>

            {/* Martingale strategy */}
            <div className="min-w-[300px] bg-white rounded-2xl overflow-hidden border shadow-sm">
              <div className="h-32 bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
                <span className="text-5xl">🎯</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">Martingale strategy</h3>
                <p className="text-sm text-gray-600 mb-3">Automatically increase your trade amount to recover previous rounds. A classic strategy for Rise/Fall.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">Rise/Fall</span>
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">Auto-strategy</span>
                </div>
                <button className="w-full py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
                  Trade now
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-2">
            <button className="w-2 h-2 rounded-full bg-red-500" />
            <button className="w-2 h-2 rounded-full bg-gray-300" />
            <button className="w-2 h-2 rounded-full bg-gray-300" />
          </div>
        </div>

        {/* Trading Platforms */}
        <div>
          <h2 className="text-lg font-bold mb-4">Intuitive trading</h2>
          <div className="space-y-3">
            <button
              onClick={() => setActivePlatform('TradeCircle Trader')}
              className={`w-full bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 transition-colors ${
                activePlatform === 'TradeCircle Trader' ? 'border-red-500 bg-red-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                <img src="/images/dashboard/explore-deriv/options.png" alt="TradeCircle Trader" className="w-8 h-8 object-contain" />
              </div>
              <div className="text-left flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">TradeCircle Trader</span>
                  <span className="text-xs px-2 py-0.5 bg-red-100 text-red-600 rounded-full font-medium">MOST POPULAR</span>
                </div>
                <div className="text-sm text-gray-500">Trade options on 100+ markets. No overnight swap fees.</div>
              </div>
            </button>

            <button
              onClick={() => setActivePlatform('TradeCircle Bot')}
              className={`w-full bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 transition-colors ${
                activePlatform === 'TradeCircle Bot' ? 'border-red-500 bg-red-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl">
                🤖
              </div>
              <div className="text-left flex-1">
                <div className="font-medium">TradeCircle Bot</div>
                <div className="text-sm text-gray-500">Build and run automated bots, no coding needed.</div>
              </div>
            </button>

            <button
              onClick={() => setActivePlatform('SmartTrader')}
              className={`w-full bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 transition-colors ${
                activePlatform === 'SmartTrader' ? 'border-red-500 bg-red-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-xl">
                💡
              </div>
              <div className="text-left flex-1">
                <div className="font-medium">SmartTrader</div>
                <div className="text-sm text-gray-500">Classic interface for advanced options traders.</div>
              </div>
            </button>
          </div>
        </div>

        {/* Trade Types */}
        <div>
          <h2 className="text-lg font-bold mb-4">Trade types</h2>
          <div className="flex gap-3 mb-4 overflow-x-auto pb-2">
            {['TradeCircle Trader', 'TradeCircle Bot', 'SmartTrader'].map((platform) => (
              <button
                key={platform}
                onClick={() => setActivePlatform(platform)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activePlatform === platform
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {tradeTypes.map((type, index) => (
              <button
                key={type.label}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
                  index === 0
                    ? 'bg-red-50 border-red-200'
                    : 'bg-white hover:bg-gray-50'
                }`}
              >
                <span className={`text-2xl ${type.color}`}>{type.icon}</span>
                <span className="font-medium text-sm">{type.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
