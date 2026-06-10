import Link from 'next/link'
import {
  ArrowRight,
  Bell,
  Fingerprint,
  Globe,
  Smartphone,
  ShieldCheck,
  Wallet,
} from 'lucide-react'

export default function TradingAppMobilePage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.webp')] bg-cover bg-center opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="inline-block rounded-full bg-[#ff4758]/20 px-4 py-1.5 text-sm font-medium text-[#ff4758] mb-6">
                Mobile App
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                Trade anywhere,{' '}
                <span className="text-[#ff4758]">anytime</span>
              </h1>
              <p className="mt-6 text-lg text-gray-300 max-w-xl">
                Take the markets with you. Download the TradeCircle mobile app
                for iOS and Android and trade on the go with real-time alerts,
                biometric login, and full account management.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#ff4758]/90 transition-colors"
                >
                  Download App
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Learn More
                </Link>
              </div>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link
                  href="#"
                  className="inline-flex items-center gap-3 rounded-lg bg-white/10 backdrop-blur-sm px-5 py-3 text-white hover:bg-white/15 transition-colors border border-white/10"
                >
                  <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-80">Download on the</div>
                    <div className="text-sm font-semibold -mt-0.5">App Store</div>
                  </div>
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center gap-3 rounded-lg bg-white/10 backdrop-blur-sm px-5 py-3 text-white hover:bg-white/15 transition-colors border border-white/10"
                >
                  <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302-2.302 2.302-2.302-2.302 2.302-2.302zM5.864 3.458l10.937 6.333-2.302 2.302-8.635-8.635z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-80">Get it on</div>
                    <div className="text-sm font-semibold -mt-0.5">Google Play</div>
                  </div>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-2xl bg-gradient-to-br from-[#ff4758]/20 to-[#ff4758]/5 p-8 flex items-center justify-center border border-white/10">
                <Smartphone className="h-32 w-32 text-[#ff4758]/40" />
                <div className="absolute top-4 right-4 rounded-lg bg-white/10 backdrop-blur-sm p-3">
                  <Bell className="h-6 w-6 text-[#ff4758]" />
                </div>
                <div className="absolute bottom-4 left-4 rounded-lg bg-white/10 backdrop-blur-sm p-3">
                  <Fingerprint className="h-6 w-6 text-green-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block rounded-full bg-[#ff4758]/10 px-4 py-1.5 text-sm font-medium text-[#ff4758] mb-4">
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Everything you need, in your pocket
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A full-featured trading experience designed for mobile — fast,
              secure, and intuitive.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Smartphone,
                title: 'iOS & Android',
                description:
                  'Download the TradeCircle app from the App Store or Google Play and start trading in minutes.',
              },
              {
                icon: Bell,
                title: 'Real-Time Alerts',
                description:
                  'Get instant push notifications for price movements, trade executions, and market events.',
              },
              {
                icon: Fingerprint,
                title: 'Biometric Login',
                description:
                  'Secure your account with Face ID, fingerprint, or PIN for quick and safe access.',
              },
              {
                icon: Wallet,
                title: 'Full Account Management',
                description:
                  'Deposit, withdraw, and manage your account settings directly from the app.',
              },
              {
                icon: Globe,
                title: 'Global Markets',
                description:
                  'Trade forex, stocks, crypto, commodities, and Derived Indices — all from your phone.',
              },
              {
                icon: ShieldCheck,
                title: 'Bank-Level Security',
                description:
                  'Your funds and data are protected with 256-bit SSL encryption and segregated accounts.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border bg-card p-6 hover:shadow-lg hover:border-[#ff4758]/20 transition-all"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#ff4758]/10">
                  <feature.icon className="h-6 w-6 text-[#ff4758]" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block rounded-full bg-[#ff4758]/10 px-4 py-1.5 text-sm font-medium text-[#ff4758] mb-4">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Start trading in 3 steps
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Download the App',
                description:
                  'Get the TradeCircle app from the App Store or Google Play.',
              },
              {
                step: '02',
                title: 'Sign Up or Log In',
                description:
                  'Create a new account or log in to your existing TradeCircle account.',
              },
              {
                step: '03',
                title: 'Start Trading',
                description:
                  'Fund your account and start trading on the go — anytime, anywhere.',
              },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ff4758] text-white text-xl font-bold">
                  {s.step}
                </div>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Trade on the go
            </h2>
            <p className="mt-4 text-lg text-gray-300 max-w-xl mx-auto">
              Join over 3 million traders and download the TradeCircle mobile
              app for the ultimate trading experience.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#ff4758]/90 transition-colors"
              >
                Download App
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Open Free Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
