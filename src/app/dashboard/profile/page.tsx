'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, Copy, ChevronRight, Check, Smartphone, LogOut,
  User, MapPin, FileText, TrendingUp, Lock, Phone, Key, Shield,
  Plug, Code, Globe
} from 'lucide-react'

const aboutYouItems = [
  { label: 'Personal details', complete: true, icon: User },
  { label: 'Home address', complete: false, icon: MapPin },
  { label: 'Additional information', complete: true, icon: FileText },
]

const assessmentItems = [
  { label: 'Financial assessment', complete: false, icon: TrendingUp },
]

const securityItems = [
  { label: 'Change password', complete: true, icon: Lock },
  { label: 'Phone number', complete: true, icon: Phone },
  { label: 'Passkeys', complete: true, icon: Key },
  { label: 'Two-factor authentication', complete: true, icon: Shield },
]

const apiItems = [
  { label: 'Connected apps', complete: true, icon: Plug },
  { label: 'Explore TradeCircle API', complete: true, icon: Code },
]

const supportItems = [
  { label: 'Language', complete: true, icon: Globe },
]

function ProfileItem({ label, complete = true, icon: Icon }: { label: string; complete?: boolean; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
          <Icon className="h-5 w-5 text-gray-600" />
        </div>
        <div className="text-left">
          <p className="font-medium text-gray-900">{label}</p>
          {!complete && (
            <p className="text-xs text-red-500 mt-0.5">Incomplete</p>
          )}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-gray-400" />
    </button>
  )
}

export default function ProfilePage() {
  const [copied, setCopied] = useState(false)
  const clientId = '019c4987-b508-4c85-a988-e08456a708a8'

  const handleCopy = () => {
    navigator.clipboard.writeText(clientId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b">
        <Link href="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold text-lg">
            CI
          </div>
          <div>
            <p className="font-semibold text-gray-900">chidera ikwueze</p>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
            >
              <span>{clientId.slice(0, 8)}....{clientId.slice(-4)}</span>
              {copied ? (
                <Check className="h-3 w-3 text-green-500" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Mobile App Banner */}
        <Link href="#" className="block bg-gray-900 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-white font-medium">TradeCircle is on mobile</p>
            <p className="text-gray-400 text-sm">Get the TradeCircle app</p>
          </div>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <Smartphone className="h-5 w-5 text-gray-900" />
          </div>
        </Link>

        {/* About you */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">About you</h3>
          <div className="space-y-2">
            {aboutYouItems.map((item) => (
              <ProfileItem key={item.label} label={item.label} complete={item.complete} icon={item.icon} />
            ))}
          </div>
        </div>

        {/* Assessment */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Assessment</h3>
          <div className="space-y-2">
            {assessmentItems.map((item) => (
              <ProfileItem key={item.label} label={item.label} complete={item.complete} icon={item.icon} />
            ))}
          </div>
        </div>

        {/* Security */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Security</h3>
          <div className="space-y-2">
            {securityItems.map((item) => (
              <ProfileItem key={item.label} label={item.label} complete={item.complete} icon={item.icon} />
            ))}
          </div>
        </div>

        {/* API management */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">API management</h3>
          <div className="space-y-2">
            {apiItems.map((item) => (
              <ProfileItem key={item.label} label={item.label} complete={item.complete} icon={item.icon} />
            ))}
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Support</h3>
          <div className="space-y-2">
            {supportItems.map((item) => (
              <ProfileItem key={item.label} label={item.label} complete={item.complete} icon={item.icon} />
            ))}
          </div>
        </div>

        {/* Log out */}
        <button className="w-full py-4 text-red-500 font-semibold hover:bg-red-50 rounded-xl transition-colors flex items-center justify-center gap-2">
          <LogOut className="h-5 w-5" />
          Log out
        </button>
      </div>
    </div>
  )
}
