'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Search } from 'lucide-react'

const faqCategories = [
  {
    category: 'Account',
    questions: [
      { q: 'How do I open a trading account?', a: 'Click "Open Account" and complete the registration form. You will need to provide personal information and verify your identity. The process takes about 5 minutes.' },
      { q: 'What documents do I need for verification?', a: 'You need a valid government-issued ID (passport or driver\'s licence) and a proof of address (utility bill or bank statement dated within the last 3 months).' },
      { q: 'How do I deposit funds?', a: 'Log in to your account, go to the Deposit section, and choose from multiple payment methods including bank transfer, credit/debit card, and e-wallets.' },
      { q: 'Is there a minimum deposit?', a: 'No, there is no minimum deposit requirement. You can start trading with any amount you choose.' },
      { q: 'Can I have multiple accounts?', a: 'Yes, you can open multiple trading accounts under your profile, including demo and live accounts in different base currencies.' },
    ],
  },
  {
    category: 'Trading',
    questions: [
      { q: 'What markets can I trade?', a: 'We offer 500+ trading instruments across Forex, Stocks, Commodities, Indices, and Cryptocurrencies.' },
      { q: 'What is the maximum leverage?', a: 'Maximum leverage varies by instrument and regulatory jurisdiction. For retail clients, it ranges from 1:30 to 1:500. Professional clients can access up to 1:1000.' },
      { q: 'What are your trading hours?', a: 'Forex markets trade 24/5 from Sunday 5 PM EST to Friday 5 PM EST. Other markets follow their respective exchange hours. Crypto markets are available 24/7.' },
      { q: 'Do you offer negative balance protection?', a: 'Yes, we provide negative balance protection as standard for all retail clients. You can never lose more than your account balance.' },
      { q: 'Can I use Expert Advisors (EAs)?', a: 'Yes, we support automated trading through Expert Advisors on our MT5 platform. You can also use our API for custom integrations.' },
    ],
  },
  {
    category: 'Deposits & Withdrawals',
    questions: [
      { q: 'What deposit methods are available?', a: 'We accept bank wire transfer, credit/debit cards (Visa, Mastercard), and popular e-wallets including Skrill, Neteller, and PayPal in select regions.' },
      { q: 'How long do withdrawals take?', a: 'E-wallet withdrawals are processed within 24 hours. Card withdrawals take 3-5 business days. Bank transfers take 3-7 business days.' },
      { q: 'Are there any fees?', a: 'We do not charge fees for deposits or withdrawals. However, your bank or payment provider may apply their own charges.' },
      { q: 'What currencies can I use?', a: 'We support multiple base currencies including USD, EUR, GBP, AUD, JPY, and more. You can hold balances in multiple currencies.' },
      { q: 'Is my money safe?', a: 'Yes, client funds are held in segregated accounts with tier-1 banks, separate from our company funds. We are also covered by investor compensation schemes.' },
    ],
  },
  {
    category: 'Platform',
    questions: [
      { q: 'What trading platforms do you offer?', a: 'We offer our proprietary Web Trader, MetaTrader 5 (MT5), and mobile apps for iOS and Android. We also integrate with TradingView for advanced charting.' },
      { q: 'Can I trade on mobile?', a: 'Yes, our mobile apps for iOS and Android give you full access to your account, including trading, deposits, withdrawals, and charting tools.' },
      { q: 'Is there a demo account?', a: 'Yes, you can open a free demo account with $10,000 in virtual funds to practice trading risk-free.' },
      { q: 'Do you offer TradingView integration?', a: 'Yes, you can connect your TradeCircle account to TradingView and trade directly from TradingView charts.' },
      { q: 'What are the system requirements?', a: 'Our Web Trader works on any modern browser (Chrome, Firefox, Safari, Edge). MT5 requires Windows 7 or later, macOS 10.14 or later.' },
    ],
  },
]

export default function FAQPage() {
  const [openItem, setOpenItem] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const allQuestions = faqCategories.flatMap(cat =>
    cat.questions.map(q => ({ ...q, category: cat.category }))
  )

  const filtered = search
    ? allQuestions.filter(q => q.q.toLowerCase().includes(search.toLowerCase()) || q.a.toLowerCase().includes(search.toLowerCase()))
    : null

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-center">Frequently Asked Questions</h1>
          <p className="mt-4 text-lg text-muted-foreground text-center">
            Find answers to common questions about trading with TradeCircle.
          </p>
          <div className="relative mt-8 max-w-lg mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border bg-background pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {filtered ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{filtered.length} results found</p>
              {filtered.map((item, i) => (
                <div key={i} className="rounded-lg border bg-card">
                  <button
                    onClick={() => setOpenItem(openItem === item.q ? null : item.q)}
                    className="flex w-full items-center justify-between p-4 text-left"
                  >
                    <span className="font-medium">{item.q}</span>
                    <ChevronDown className={`h-5 w-5 text-muted-foreground shrink-0 transition-transform ${openItem === item.q ? 'rotate-180' : ''}`} />
                  </button>
                  {openItem === item.q && (
                    <div className="px-4 pb-4 text-sm text-muted-foreground border-t pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-12">
              {faqCategories.map((cat) => (
                <div key={cat.category}>
                  <h2 className="text-xl font-bold mb-4">{cat.category}</h2>
                  <div className="space-y-3">
                    {cat.questions.map((item) => (
                      <div key={item.q} className="rounded-lg border bg-card">
                        <button
                          onClick={() => setOpenItem(openItem === item.q ? null : item.q)}
                          className="flex w-full items-center justify-between p-4 text-left"
                        >
                          <span className="font-medium">{item.q}</span>
                          <ChevronDown className={`h-5 w-5 text-muted-foreground shrink-0 transition-transform ${openItem === item.q ? 'rotate-180' : ''}`} />
                        </button>
                        {openItem === item.q && (
                          <div className="px-4 pb-4 text-sm text-muted-foreground border-t pt-3">
                            {item.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Still Have Questions?</h2>
          <p className="mt-2 text-muted-foreground">Our support team is here to help 24/7.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact-us" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Contact Support
            </Link>
            <Link href="/help-centre" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Visit Help Centre
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
