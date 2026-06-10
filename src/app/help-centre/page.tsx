'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  User,
  TrendingUp,
  CreditCard,
  ArrowDownToLine,
  Monitor,
  ChevronRight,
  BookOpen,
  Clock,
  Headphones,
  MessageSquare,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const faqCategories = [
  {
    icon: User,
    title: 'Account',
    description: 'Registration, verification, account types, and settings',
    count: 12,
    articles: [
      'How to open a trading account',
      'Account verification process',
      'Different account types explained',
      'How to reset your password',
      'Closing your account',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Trading',
    description: 'Instruments, leverage, orders, and trading conditions',
    count: 18,
    articles: [
      'Available trading instruments',
      'Understanding leverage and margin',
      'Types of orders explained',
      'Trading hours and sessions',
      'Risk management strategies',
    ],
  },
  {
    icon: CreditCard,
    title: 'Deposits',
    description: 'Payment methods, processing times, and limits',
    count: 10,
    articles: [
      'Deposit methods available',
      'How to make a deposit',
      'Minimum and maximum deposit limits',
      'Deposit processing times',
      'Currency conversion fees',
    ],
  },
  {
    icon: ArrowDownToLine,
    title: 'Withdrawals',
    description: 'Withdrawal methods, verification, and processing',
    count: 10,
    articles: [
      'How to withdraw funds',
      'Withdrawal processing times',
      'Withdrawal limits and fees',
      'Verification for withdrawals',
      'Troubleshooting withdrawal issues',
    ],
  },
  {
    icon: Monitor,
    title: 'Technical',
    description: 'Platform setup, system requirements, and troubleshooting',
    count: 15,
    articles: [
      'Platform download and installation',
      'System requirements',
      'Fixing connection issues',
      'Mobile app troubleshooting',
      'Browser compatibility',
    ],
  },
]

const popularArticles = [
  {
    title: 'How to Open a Live Trading Account',
    category: 'Account',
    readTime: '3 min read',
  },
  {
    title: 'Step-by-Step Guide to Making Your First Deposit',
    category: 'Deposits',
    readTime: '4 min read',
  },
  {
    title: 'Understanding CFD Trading',
    category: 'Trading',
    readTime: '5 min read',
  },
  {
    title: 'MetaTrader 5 Setup Guide',
    category: 'Technical',
    readTime: '6 min read',
  },
  {
    title: 'How to Withdraw Your Profits',
    category: 'Withdrawals',
    readTime: '3 min read',
  },
  {
    title: 'What is Leverage and How Does It Work?',
    category: 'Trading',
    readTime: '4 min read',
  },
]

export default function HelpCentrePage() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredArticles = search
    ? popularArticles.filter(
        (a) =>
          a.title.toLowerCase().includes(search.toLowerCase()) ||
          a.category.toLowerCase().includes(search.toLowerCase())
      )
    : popularArticles

  const activeCategory = faqCategories.find((c) => c.title === selectedCategory)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            TradeCircle Help Centre
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            How can we help you?
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Search our knowledge base or browse categories to find the answers
            you need.
          </p>

          {/* Search Bar */}
          <div className="relative mt-8 max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for articles, guides, and FAQs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border bg-background pl-12 pr-4 py-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758] transition-colors"
            />
          </div>

          {/* Quick Stats */}
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-[#ff4758]" />
              65+ Articles
            </span>
            <span className="flex items-center gap-1.5">
              <Headphones className="h-4 w-4 text-[#ff4758]" />
              24/7 Support
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#ff4758]" />
              Updated Daily
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">Browse by Category</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {faqCategories.map((cat) => (
              <button
                key={cat.title}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === cat.title ? null : cat.title
                  )
                }
                className={`rounded-xl border bg-card p-6 text-left transition-all hover:shadow-md ${
                  selectedCategory === cat.title
                    ? 'ring-2 ring-[#ff4758] border-[#ff4758]'
                    : 'hover:border-[#ff4758]/30'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="rounded-lg bg-[#ff4758]/10 p-3">
                    <cat.icon className="h-6 w-6 text-[#ff4758]" />
                  </div>
                  <Badge variant="outline">{cat.count} articles</Badge>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{cat.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[#ff4758]">
                  Browse articles
                  <ChevronRight className="h-4 w-4" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Expanded Category View */}
      {activeCategory && (
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">{activeCategory.title} Articles</h2>
                <p className="mt-1 text-muted-foreground">
                  {activeCategory.description}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedCategory(null)}
              >
                Close
              </Button>
            </div>
            <div className="space-y-3">
              {activeCategory.articles.map((article) => (
                <Link
                  key={article}
                  href="/faq"
                  className="flex items-center justify-between rounded-lg border bg-card p-4 hover:shadow-sm transition-all hover:border-[#ff4758]/30 group"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-muted-foreground group-hover:text-[#ff4758] transition-colors" />
                    <span className="text-sm font-medium">{article}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[#ff4758] transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Popular Articles */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">Popular Articles</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link
                key={article.title}
                href="/faq"
                className="rounded-xl border bg-card p-5 hover:shadow-md transition-all hover:border-[#ff4758]/30 group"
              >
                <Badge variant="secondary" className="mb-3">
                  {article.category}
                </Badge>
                <h3 className="font-semibold group-hover:text-[#ff4758] transition-colors">
                  {article.title}
                </h3>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {article.readTime}
                </div>
              </Link>
            ))}
          </div>
          {search && filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No articles found for &ldquo;{search}&rdquo;. Try a different search term.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">Still Need Help?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto rounded-full bg-[#ff4758]/10 p-4 w-fit">
                <MessageSquare className="h-6 w-6 text-[#ff4758]" />
              </div>
              <h3 className="mt-4 font-semibold">Live Chat</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Chat with our support team in real-time, available 24/7.
              </p>
              <Button asChild variant="outline" className="mt-4" href="/contact-us">
                Start Chat
              </Button>
            </div>
            <div className="rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto rounded-full bg-[#ff4758]/10 p-4 w-fit">
                <Headphones className="h-6 w-6 text-[#ff4758]" />
              </div>
              <h3 className="mt-4 font-semibold">Phone Support</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Speak directly with our experts. Call us anytime.
              </p>
              <Button asChild variant="outline" className="mt-4" href="/contact-us">
                Call Us
              </Button>
            </div>
            <div className="rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto rounded-full bg-[#ff4758]/10 p-4 w-fit">
                <BookOpen className="h-6 w-6 text-[#ff4758]" />
              </div>
              <h3 className="mt-4 font-semibold">Knowledge Base</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Browse detailed guides and step-by-step tutorials.
              </p>
              <Button asChild variant="outline" className="mt-4" href="/learn">
                Explore Guides
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to Start Trading?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Open a TradeCircle account in minutes and access 100+ trading
            instruments with competitive spreads.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" href="/accounts/register">
              Open Free Account
            </Button>
            <Button asChild variant="outline" size="lg" href="/accounts/demo">
              Try Demo Account
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
