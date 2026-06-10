'use client'

import { useState } from 'react'
import { RefreshCw, Eye, EyeOff, Plus, ArrowLeftRight, Minus } from 'lucide-react'

interface BalanceCardProps {
  balance?: string
  label?: string
  showRealDemo?: boolean
  showRefresh?: boolean
  showHideBalance?: boolean
  showActions?: boolean
  activeTab?: 'real' | 'demo'
  onTabChange?: (tab: 'real' | 'demo') => void
  onRefresh?: () => void
  className?: string
}

export default function BalanceCard({
  balance = '10,000.00 USD',
  label = 'Total trading value',
  showRealDemo = false,
  showRefresh = true,
  showHideBalance = false,
  showActions = false,
  activeTab = 'demo',
  onTabChange,
  onRefresh,
  className = '',
}: BalanceCardProps) {
  const [showBalance, setShowBalance] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    onRefresh?.()
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const displayBalance = showBalance ? balance : '••••••••'

  return (
    <div className={`bg-gray-900 text-white rounded-b-3xl ${className}`}>
      <div className="p-6">
        {showRealDemo && (
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => onTabChange?.('real')}
              className={`text-sm font-medium pb-1 ${
                activeTab === 'real'
                  ? 'text-white border-b-2 border-red-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Real
            </button>
            <button
              onClick={() => onTabChange?.('demo')}
              className={`text-sm font-medium pb-1 ${
                activeTab === 'demo'
                  ? 'text-white border-b-2 border-red-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Demo
            </button>
          </div>
        )}

        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-gray-400 text-sm mb-1">{label}</p>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold">{displayBalance}</h2>
              {showRefresh && (
                <button
                  onClick={handleRefresh}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors"
                >
                  <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>
            <p className="text-gray-500 text-xs mt-1">Updated just now</p>
          </div>
          {showHideBalance && (
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              {showBalance ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
            </button>
          )}
        </div>

        {showActions && (
          <div className="flex gap-4 mt-6">
            <button className="flex-1 flex flex-col items-center gap-2 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <Plus className="h-5 w-5" />
              <span className="text-xs">Deposit</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-2 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <ArrowLeftRight className="h-5 w-5" />
              <span className="text-xs">Transfer</span>
            </button>
            <button className="flex-1 flex flex-col items-center gap-2 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <Minus className="h-5 w-5" />
              <span className="text-xs">Withdraw</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
