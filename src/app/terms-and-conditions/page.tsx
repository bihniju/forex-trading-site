'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

const sections = [
  {
    id: 'general',
    title: '1. General Terms',
    content: [
      {
        subtitle: '1.1 Agreement',
        text: 'This Client Agreement ("Agreement") is a legally binding agreement between you ("Client", "you", "your") and TradeCircle ("Company", "we", "us", "our"). By opening a trading account with TradeCircle, you acknowledge that you have read, understood, and agree to be bound by the terms and conditions set out in this Agreement.',
      },
      {
        subtitle: '1.2 Definitions',
        text: '"Account" means your trading account with TradeCircle. "Client" means any individual or entity that has opened an account with the Company. "Services" means all services provided by TradeCircle, including access to the trading platform, market data, educational materials, and customer support.',
      },
      {
        subtitle: '1.3 Amendments',
        text: 'TradeCircle reserves the right to amend this Agreement at any time. We will notify you of material changes via email or through a notification on the trading platform. Continued use of the platform after such changes constitutes your acceptance of the amended terms.',
      },
    ],
  },
  {
    id: 'account',
    title: '2. Account Terms',
    content: [
      {
        subtitle: '2.1 Eligibility',
        text: 'You must be at least 18 years of age and legally capable of entering into binding contracts. You must not be a resident of a jurisdiction where the provision of our services would be contrary to applicable law. It is your responsibility to ensure that opening an account and trading with TradeCircle is lawful in your jurisdiction.',
      },
      {
        subtitle: '2.2 Account Opening',
        text: 'To open an account, you must complete the registration form and provide accurate, current, and complete information. You must complete our Know Your Customer (KYC) verification process by providing valid government-issued identification and proof of address.',
      },
      {
        subtitle: '2.3 Account Security',
        text: 'You are responsible for maintaining the confidentiality of your account credentials. You must notify TradeCircle immediately if you suspect any unauthorised access to your account. TradeCircle will not be liable for any losses arising from unauthorised use of your account due to your failure to maintain adequate security.',
      },
      {
        subtitle: '2.4 One Account Per Person',
        text: 'Each individual may hold only one trading account with TradeCircle. If multiple accounts are detected, TradeCircle reserves the right to merge or close duplicate accounts.',
      },
      {
        subtitle: '2.5 Account Currencies',
        text: 'Your account may be denominated in USD, EUR, GBP, AUD, or other supported currencies. Currency conversion fees may apply for transactions conducted in a currency different from your account base currency.',
      },
    ],
  },
  {
    id: 'trading',
    title: '3. Trading Terms',
    content: [
      {
        subtitle: '3.1 Order Execution',
        text: 'When you place an order through our platform, you authorise TradeCircle to execute the trade on your behalf at the prevailing market price. TradeCircle acts as principal on all trades and may hedge its exposure with third-party liquidity providers.',
      },
      {
        subtitle: '3.2 Spreads and Commissions',
        text: 'Trading costs consist of spreads, commissions, or a combination of both, depending on your account type. Current spread and commission information is available on our website and may change without prior notice.',
      },
      {
        subtitle: '3.3 Leverage',
        text: 'Trading with leverage amplifies both potential profits and potential losses. Maximum leverage ratios vary by instrument, account type, and regulatory jurisdiction. It is your responsibility to understand the implications of leveraged trading before placing any trades.',
      },
      {
        subtitle: '3.4 Negative Balance Protection',
        text: 'TradeCircle provides negative balance protection for retail clients. Under no circumstances will your losses exceed your account balance. This protection does not apply to professional clients unless otherwise agreed.',
      },
      {
        subtitle: '3.5 Slippage',
        text: 'During periods of high volatility or low liquidity, orders may be executed at a price different from the quoted price. This is known as slippage and is a normal part of trading in financial markets.',
      },
      {
        subtitle: '3.6 Stop Loss and Take Profit',
        text: 'Stop loss and take profit orders are executed at the best available market price once the trigger level is reached. These orders are not guaranteed to close at the exact price specified.',
      },
    ],
  },
  {
    id: 'deposits',
    title: '4. Deposits and Withdrawals',
    content: [
      {
        subtitle: '4.1 Deposits',
        text: 'You may fund your account using any of the payment methods available in your region. Deposits are processed within the timeframes specified for each method. TradeCircle does not charge deposit fees, but third-party payment providers may apply their own charges.',
      },
      {
        subtitle: '4.2 Withdrawals',
        text: 'Withdrawal requests are processed to the original payment method where possible. E-wallet withdrawals are typically processed within 24 hours. Card and bank transfer withdrawals may take 3-7 business days. TradeCircle reserves the right to request additional verification documents before processing withdrawals.',
      },
      {
        subtitle: '4.3 Third-Party Payments',
        text: 'Payments from third parties (i.e., payments not originating from an account in your name) are not accepted. All deposited funds must come from a payment method registered in your name.',
      },
      {
        subtitle: '4.4 Dormant Accounts',
        text: 'Accounts with no trading activity for 12 months may be classified as dormant. A monthly maintenance fee may be deducted from dormant accounts. You may reactivate your account by contacting customer support.',
      },
    ],
  },
  {
    id: 'risk',
    title: '5. Risk Disclosures',
    content: [
      {
        subtitle: '5.1 General Risk Warning',
        text: 'Trading leveraged products such as CFDs carries a high level of risk and may not be suitable for all investors. You should consider your investment objectives, level of experience, and risk appetite before deciding to trade. There is a substantial risk of losing your invested capital.',
      },
      {
        subtitle: '5.2 Leverage Risk',
        text: 'Leverage magnifies both gains and losses. You may lose more than your initial deposit. It is essential that you understand the mechanics of leverage and the potential for rapid capital erosion.',
      },
      {
        subtitle: '5.3 Market Risk',
        text: 'Financial markets are subject to unpredictable price movements. Economic data releases, geopolitical events, and changes in market sentiment can cause significant price fluctuations that are beyond the control of TradeCircle.',
      },
      {
        subtitle: '5.4 Past Performance',
        text: 'Past performance is not indicative of future results. Any historical data or backtesting results presented on the platform should not be relied upon as a guarantee of future performance.',
      },
    ],
  },
  {
    id: 'liability',
    title: '6. Limitation of Liability',
    content: [
      {
        subtitle: '6.1 No Warranty',
        text: 'TradeCircle provides its services on an "as is" and "as available" basis. We make no warranties, express or implied, regarding the uninterrupted, timely, or error-free operation of our platform or the accuracy of market data provided.',
      },
      {
        subtitle: '6.2 Limitation',
        text: 'To the maximum extent permitted by applicable law, TradeCircle shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities.',
      },
      {
        subtitle: '6.3 Maximum Liability',
        text: 'The total aggregate liability of TradeCircle to you under or in connection with this Agreement shall not exceed the total commissions and fees paid by you to TradeCircle during the twelve (12) months immediately preceding the event giving rise to the claim.',
      },
      {
        subtitle: '6.4 Force Majeure',
        text: 'TradeCircle shall not be liable for any failure or delay in the performance of its obligations under this Agreement where such failure or delay results from circumstances beyond our reasonable control, including but not limited to natural disasters, acts of war, terrorism, or government action.',
      },
    ],
  },
  {
    id: 'disputes',
    title: '7. Dispute Resolution',
    content: [
      {
        subtitle: '7.1 Complaints',
        text: 'If you have a complaint about any aspect of our service, you should first contact our customer support team. We will acknowledge your complaint within 24 hours and aim to resolve it within 14 business days.',
      },
      {
        subtitle: '7.2 Escalation',
        text: 'If you are not satisfied with our response, you may escalate your complaint to our Compliance Officer. If the matter remains unresolved, you may refer it to the relevant external dispute resolution body in your jurisdiction.',
      },
      {
        subtitle: '7.3 Governing Law',
        text: 'This Agreement shall be governed by and construed in accordance with the laws of the jurisdiction in which the relevant TradeCircle entity is regulated. Any disputes shall be subject to the exclusive jurisdiction of the courts of that jurisdiction.',
      },
    ],
  },
  {
    id: 'termination',
    title: '8. Account Termination',
    content: [
      {
        subtitle: '8.1 Client Termination',
        text: 'You may close your account at any time by contacting customer support, provided that all open positions have been closed and all outstanding obligations have been settled. Any remaining balance will be returned to your registered payment method.',
      },
      {
        subtitle: '8.2 Company Termination',
        text: 'TradeCircle reserves the right to suspend or close your account at its sole discretion, including but not limited to cases of suspected fraud, regulatory requirements, violation of this Agreement, or prolonged account inactivity.',
      },
      {
        subtitle: '8.3 Effects of Termination',
        text: 'Upon termination, all rights and obligations under this Agreement shall cease, except for those provisions which by their nature are intended to survive termination, including limitation of liability and dispute resolution provisions.',
      },
    ],
  },
]

export default function TermsAndConditionsPage() {
  const [openSections, setOpenSections] = useState<string[]>(['general'])

  const toggleSection = (id: string) => {
    setOpenSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Terms &amp; Conditions</h1>
          <p className="mt-4 text-lg text-muted-foreground">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-2 border-yellow-500/50 bg-yellow-500/5 p-6 mb-12">
            <p className="text-sm text-muted-foreground">
              <strong>Important:</strong> This document sets out the terms and conditions governing your use of TradeCircle&apos;s trading platform and services. Please read this document carefully before opening an account. If you do not agree to these terms, you should not open an account or use our services.
            </p>
          </div>

          <div className="space-y-4">
            {sections.map((section) => (
              <div key={section.id} className="rounded-xl border bg-card overflow-hidden">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex w-full items-center justify-between p-5 text-left hover:bg-muted/50 transition-colors"
                >
                  <h2 className="text-lg font-semibold">{section.title}</h2>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground shrink-0 transition-transform ${
                      openSections.includes(section.id) ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSections.includes(section.id) && (
                  <div className="px-5 pb-5 border-t">
                    <div className="space-y-6 pt-5">
                      {section.content.map((item) => (
                        <div key={item.subtitle}>
                          <h3 className="text-sm font-semibold text-foreground mb-2">{item.subtitle}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Questions About Our Terms?</h2>
          <p className="mt-2 text-muted-foreground">Our legal team is available to clarify any provisions in these terms.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" size="lg">
              <Link href="/contact-us">Contact Legal Team</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/terms-and-conditions/risk-disclosure">Read Risk Disclosure</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
