import Link from 'next/link'
import { BookOpen, TrendingUp, LineChart, Lightbulb, BookMarked, ArrowRight } from 'lucide-react'

const categories = [
  {
    icon: BookOpen,
    title: 'Trading Basics',
    description: 'Learn the fundamentals of online trading, from understanding markets to placing your first trade.',
    href: '/learn/basics',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    articles: 12,
  },
  {
    icon: TrendingUp,
    title: 'Technical Analysis',
    description: 'Master chart patterns, indicators, and technical analysis tools to identify trading opportunities.',
    href: '/learn/technical',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    articles: 15,
  },
  {
    icon: LineChart,
    title: 'Trading Strategies',
    description: 'Explore proven trading strategies for scalping, day trading, swing trading, and more.',
    href: '/learn/strategies',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    articles: 10,
  },
  {
    icon: BookMarked,
    title: 'Glossary',
    description: 'Comprehensive guide to trading terms, definitions, and industry jargon.',
    href: '/learn/glossary',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    articles: 80,
  },
]

const featuredArticles = [
  {
    title: 'What is Forex Trading? A Complete Beginner\'s Guide',
    category: 'Basics',
    readTime: '8 min read',
    description: 'Learn what Forex trading is, how the currency market works, and how you can start trading currencies online.',
    href: '/learn/basics',
  },
  {
    title: 'Understanding Candlestick Patterns',
    category: 'Technical Analysis',
    readTime: '6 min read',
    description: 'Master the most important candlestick patterns and how to use them for making trading decisions.',
    href: '/learn/technical',
  },
  {
    title: 'Risk Management in Trading',
    category: 'Strategy',
    readTime: '10 min read',
    description: 'Essential risk management techniques every trader should know to protect their capital.',
    href: '/learn/strategies',
  },
]

export default function LearnPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Learn to Trade</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you&apos;re a beginner or an experienced trader, our educational resources
              will help you improve your trading skills and knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Browse by Topic</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group flex gap-6 rounded-xl border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-md"
              >
                <div className={`rounded-lg p-3 ${category.bgColor}`}>
                  <category.icon className={`h-6 w-6 ${category.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{category.articles} articles</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors mt-1 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Featured Articles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <Link
                key={article.title}
                href={article.href}
                className="group rounded-xl border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-md"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-primary">{article.category}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{article.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {article.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Ready to Practice?</h2>
          <p className="mt-2 text-muted-foreground">
            Open a free demo account and practice trading with virtual funds.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Open Demo Account
            </Link>
            <Link
              href="/markets"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Explore Markets
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
