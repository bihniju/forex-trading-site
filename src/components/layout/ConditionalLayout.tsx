'use client'

import { usePathname } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PriceTicker from '@/components/charts/PriceTicker'

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isDashboard = pathname.startsWith('/dashboard')
  const isAuth = pathname === '/login' || pathname === '/register'

  if (isDashboard || isAuth) {
    return <>{children}</>
  }

  return (
    <>
      {pathname !== '/' && <PriceTicker />}
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  )
}
