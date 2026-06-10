import { BarChart3, MoreHorizontal } from 'lucide-react'

interface AccountCardProps {
  balance: string
  accountType: string
  isDemo?: boolean
  platform?: string
  showDetails?: boolean
  onTrade?: () => void
  onDetails?: () => void
}

export default function AccountCard({
  balance,
  accountType,
  isDemo = true,
  platform = 'MT5',
  showDetails = true,
  onTrade,
  onDetails,
}: AccountCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border shadow-sm min-w-[200px]">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-xl font-bold">{balance}</div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-gray-600">{accountType}</span>
            {isDemo && (
              <span className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600">Demo</span>
            )}
          </div>
        </div>
        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
          <span className="text-xs font-bold text-blue-600">{platform}</span>
        </div>
      </div>
      <div className="flex gap-3">
        <button
          onClick={onTrade}
          className="flex-1 flex flex-col items-center gap-1 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
        >
          <BarChart3 className="h-5 w-5" />
          <span className="text-xs font-medium">Trade</span>
        </button>
        {showDetails && (
          <button
            onClick={onDetails}
            className="flex-1 flex flex-col items-center gap-1 py-3 border rounded-xl hover:bg-gray-50 transition-colors"
          >
            <MoreHorizontal className="h-5 w-5" />
            <span className="text-xs font-medium">Details</span>
          </button>
        )}
      </div>
    </div>
  )
}
