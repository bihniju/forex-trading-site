'use client'

import { X, ChevronRight, MessageCircle, Phone, Send } from 'lucide-react'
import Link from 'next/link'

interface SidebarMenuProps {
  open: boolean
  onClose: () => void
}

const menuSections = [
  {
    title: 'Recommended',
    items: [
      { label: 'CFDs', icon: '📊' },
      { label: 'Options', icon: '📈' },
      { label: 'Swap-Free', icon: '🔄' },
      { label: 'Gold', icon: '🥇' },
      { label: 'Zero Spread', icon: '📉' },
    ],
  },
  {
    title: 'CFDs',
    items: [
      { label: 'CFDs', icon: '📊' },
      { label: 'Financial', icon: '💰' },
      { label: 'Swap-Free', icon: '🔄' },
      { label: 'Zero Spread', icon: '📉' },
      { label: 'Gold', icon: '🥇' },
      { label: 'cTrader', icon: '💹' },
      { label: 'Crypto', icon: '₿' },
    ],
  },
  {
    title: 'Options',
    items: [
      { label: 'Rise/Fall', icon: '↕️' },
      { label: 'Higher/Lower', icon: '↗️' },
      { label: 'Matches/Differs', icon: '🎯' },
      { label: 'Even/Odd', icon: '🔢' },
      { label: 'Accumulators', icon: '➕' },
      { label: 'Over/Under', icon: '⚖️' },
      { label: 'Multipliers', icon: '✖️' },
      { label: 'Touch/No Touch', icon: '👆' },
      { label: 'Vanillas', icon: '🍦' },
      { label: 'Turbos', icon: '🚀' },
    ],
  },
  {
    title: 'Deposit',
    items: [
      { label: 'USD', icon: '💵' },
      { label: 'Crypto', icon: '₿' },
      { label: 'Payment agent', icon: '🏦' },
    ],
  },
  {
    title: 'Withdrawal',
    items: [
      { label: 'USD', icon: '💵' },
      { label: 'Crypto', icon: '₿' },
      { label: 'Payment agent', icon: '🏦' },
    ],
  },
  {
    title: 'Partnership programme',
    items: [
      { label: 'Affiliate programme', icon: '🤝' },
      { label: 'API developer', icon: '👨‍💻' },
    ],
  },
  {
    title: 'Information',
    items: [
      { label: 'Trading specs', icon: '📋' },
      { label: 'Help Centre', icon: '❓' },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Ask Amy', icon: '🤖', isChat: true },
      { label: 'WhatsApp', icon: '📱', href: '#' },
      { label: 'Telegram', icon: '✈️', href: '#' },
    ],
  },
]

export default function SidebarMenu({ open, onClose }: SidebarMenuProps) {
  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 w-80 bg-white z-50 overflow-y-auto">
        <div className="p-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-medium">
                CI
              </div>
              <div>
                <div className="font-medium">Trader</div>
                <div className="text-sm text-gray-500">trader@email.com</div>
              </div>
            </div>
          </div>

          {menuSections.map((section) => (
            <div key={section.title} className="mb-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <button
                    key={item.label}
                    className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="border-t pt-4 mt-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">
              Download mobile apps
            </h3>
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <span className="text-sm font-medium">TradeCircle app</span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
