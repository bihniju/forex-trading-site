'use client'

import { useState } from 'react'
import { RefreshCw, BarChart3, MoreHorizontal, Copy } from 'lucide-react'

export default function CFDsPage() {
  const [activeTab, setActiveTab] = useState<'real' | 'demo'>('real')
  const [isRefreshing, setIsRefreshing] = useState(false)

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

          <button className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 rounded-xl font-medium transition-colors">
            <BarChart3 className="h-5 w-5" />
            Trade
          </button>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* My Accounts */}
        <div>
          <h2 className="text-lg font-bold mb-4">My accounts</h2>
          <button className="w-full bg-white rounded-2xl p-4 border shadow-sm flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden">
                <img src="/images/dashboard/explore-deriv/cfds.png" alt="MT5" className="w-full h-full object-contain" />
              </div>
              <div className="text-left">
                <div className="font-medium">CFDs | Standard</div>
                <div className="text-sm text-gray-500">0000001</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium">10,000.00 USD</div>
            </div>
          </button>
        </div>

        {/* Featured */}
        <div>
          <h2 className="text-lg font-bold mb-4">Featured</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
            {/* Gold Card */}
            <div className="min-w-[300px] bg-white rounded-2xl overflow-hidden border shadow-sm">
              <div className="h-32 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center relative">
                <img src="/images/dashboard/explore-deriv/gold.png" alt="Gold" className="w-20 h-20 object-contain" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg">Gold</h3>
                <p className="text-sm text-gray-600 mb-2">Specialised account for gold and metals</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">Gold</span>
                </div>
                <button className="w-full py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
                  Activate now
                </button>
              </div>
            </div>

            {/* Crypto Card */}
            <div className="min-w-[300px] bg-white rounded-2xl overflow-hidden border shadow-sm">
              <div className="h-32 bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                <img src="/images/dashboard/explore-deriv/cfds.png" alt="Crypto" className="w-20 h-20 object-contain" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg">Crypto</h3>
                <p className="text-sm text-gray-600 mb-2">Trade crypto pairs with high leverage</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">Crypto</span>
                </div>
                <button className="w-full py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
                  Activate now
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-2">
            <button className="w-2 h-2 rounded-full bg-red-500" />
            <button className="w-2 h-2 rounded-full bg-gray-300" />
          </div>
        </div>

        {/* Copy Trading */}
        <div>
          <h2 className="text-lg font-bold mb-4">Copy Trading</h2>
          <button className="w-full bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 hover:bg-gray-50 transition-colors">
            <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              cT
            </div>
            <div className="text-left">
              <div className="font-medium">cTrader</div>
              <div className="text-sm text-gray-500">CFDs copy trading with 150+ assets</div>
            </div>
          </button>
        </div>

        {/* Trade with your terms */}
        <div>
          <h2 className="text-lg font-bold mb-4">Trade with your terms</h2>
          <div className="space-y-3">
            <button className="w-full bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 rounded-xl overflow-hidden">
                <img src="/images/dashboard/explore-deriv/swapfree.png" alt="Swap-Free" className="w-full h-full object-contain" />
              </div>
              <div className="text-left">
                <div className="font-medium">Swap-Free</div>
                <div className="text-sm text-gray-500">Keep trades open with no overnight swaps</div>
              </div>
            </button>
            <button className="w-full bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 rounded-xl overflow-hidden">
                <img src="/images/dashboard/explore-deriv/zerospread.png" alt="Zero Spread" className="w-full h-full object-contain" />
              </div>
              <div className="text-left">
                <div className="font-medium">Zero Spread</div>
                <div className="text-sm text-gray-500">Cost-efficient trades, starting from 0 pips</div>
              </div>
            </button>
          </div>
        </div>

        {/* Financial markets */}
        <div>
          <h2 className="text-lg font-bold mb-4">Financial markets</h2>
          <button className="w-full bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 hover:bg-gray-50 transition-colors">
            <div className="w-12 h-12 rounded-xl overflow-hidden">
              <img src="/images/dashboard/explore-deriv/cfds.png" alt="Financial" className="w-full h-full object-contain" />
            </div>
            <div className="text-left">
              <div className="font-medium">Financial</div>
              <div className="text-sm text-gray-500">Tight spreads for financial markets</div>
            </div>
          </button>
        </div>

        {/* Compare accounts */}
        <button className="w-full py-3 border-2 border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors">
          Compare accounts
        </button>
      </div>
    </div>
  )
}
