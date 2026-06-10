import Link from 'next/link'
import { BookOpen, CreditCard, Settings, Shield, ArrowRight } from 'lucide-react'

const sections = [
  {
    icon: BookOpen,
    title: 'Getting Started',
    description: 'Learn how to open an account, verify your identity, and make your first trade.',
    links: [
      { label: 'How to Open an Account', href: '/faq' },
      { label: 'Account Verification Guide', href: '/faq' },
      { label: 'Making Your First Deposit', href: '/faq' },
      { label: 'Placing Your First Trade', href: '/faq' },
    ],
  },
  {
    icon: CreditCard,
    title: 'Deposits & Withdrawals',
    description: 'Everything you need to know about funding your account and withdrawing profits.',
    links: [
      { label: 'Deposit Methods', href: '/faq' },
      { label: 'Withdrawal Process', href: '/faq' },
      { label: 'Processing Times', href: '/faq' },
      { label: 'Fees & Limits', href: '/faq' },
    ],
  },
  {
    icon: Settings,
    title: 'Trading Platforms',
    description: 'Guides for using our Web Trader, MT5, and mobile trading apps.',
    links: [
      { label: 'Web Trader Guide', href: '/faq' },
      { label: 'MT5 Setup Guide', href: '/faq' },
      { label: 'Mobile App Tutorial', href: '/faq' },
      { label: 'TradingView Integration', href: '/faq' },
    ],
  },
  {
    icon: Shield,
    title: 'Security & Safety',
    description: 'Learn about our security measures and how to protect your account.',
    links: [
      { label: 'Two-Factor Authentication', href: '/faq' },
      { label: 'Account Security Tips', href: '/faq' },
      { label: 'Data Protection', href: '/faq' },
      { label: 'Report Fraud', href: '/faq' },
    ],
  },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">Help Centre</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Find guides, tutorials, and answers to help you make the most of your trading experience.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {sections.map((section) => (
              <div key={section.title} className="rounded-xl border bg-card p-6 md:p-8">
                <div className="rounded-full bg-primary/10 p-3 w-fit">
                  <section.icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="mt-4 text-xl font-bold">{section.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{section.description}</p>
                <ul className="mt-6 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                        <ArrowRight className="h-3 w-3" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Can&apos;t Find What You&apos;re Looking For?</h2>
          <p className="mt-2 text-muted-foreground">Our support team is available 24/7 to help.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact-us" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Contact Support
            </Link>
            <Link href="/faq" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Browse FAQs
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
