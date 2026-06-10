import Link from 'next/link'
import { ArrowLeft, Smartphone, Check } from 'lucide-react'

export default function MobilePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/platforms" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Platforms
          </Link>
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Mobile Trading App</h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Trade anywhere, anytime with our award-winning mobile app. Available for iOS and Android.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="#" className="inline-flex items-center gap-3 rounded-lg bg-black px-6 py-3 text-white hover:bg-black/90 transition-colors">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  <div className="text-left"><div className="text-xs">Download on the</div><div className="text-sm font-semibold -mt-0.5">App Store</div></div>
                </Link>
                <Link href="#" className="inline-flex items-center gap-3 rounded-lg bg-black px-6 py-3 text-white hover:bg-black/90 transition-colors">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5S6 2.67 6 3.5v17c0 .83-.67 1.5-1.5 1.5S3 21.33 3 20.5zM15.5 12L6 3.5v17l9.5-8.5z"/><path d="M15.5 12L6 20.5l9.5-8.5z"/><path d="M21 12l-5.5-4.5L21 12z"/></svg>
                  <div className="text-left"><div className="text-xs">Get it on</div><div className="text-sm font-semibold -mt-0.5">Google Play</div></div>
                </Link>
              </div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 flex items-center justify-center">
              <Smartphone className="h-48 w-48 text-primary/30" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">App Features</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              'Full account management',
              'Real-time market data',
              'Advanced charting tools',
              'Push notifications for alerts',
              'Biometric login (Face ID / Fingerprint)',
              'Deposit & withdrawal on the go',
              'Multiple order types',
              'Economic calendar',
              'Multi-language support',
            ].map((f) => (
              <div key={f} className="flex items-center gap-3 rounded-lg border bg-card p-4">
                <Check className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
