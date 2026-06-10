'use client'

import { usePathname } from 'next/navigation'
import DashboardNav from '@/components/dashboard/DashboardNav'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isProfile = pathname.includes('/dashboard/profile')

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <main className={`flex-1 ${isProfile ? '' : 'pb-20'}`}>{children}</main>
      {!isProfile && <DashboardNav />}
    </div>
  )
}
