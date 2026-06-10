import Link from 'next/link'
import { Clock, ArrowRight } from 'lucide-react'

const posts = [
  {
    title: 'Federal Reserve Signals Rate Pause Amid Economic Uncertainty',
    category: 'Market News',
    date: 'June 8, 2026',
    readTime: '3 min read',
    description: 'The Federal Reserve has indicated it may pause rate hikes as economic data shows mixed signals. Here\'s what this means for Forex traders.',
    href: '#',
  },
  {
    title: 'How to Build a Trading Plan That Works',
    category: 'Strategy',
    date: 'June 5, 2026',
    readTime: '5 min read',
    description: 'A solid trading plan is the foundation of consistent profitability. Learn the key components every trading plan should include.',
    href: '#',
  },
  {
    title: 'Bitcoin Breaks $60K Resistance: What\'s Next for Crypto?',
    category: 'Crypto',
    date: 'June 3, 2026',
    readTime: '4 min read',
    description: 'Bitcoin has broken above key resistance at $60,000. We analyze the technical levels and what to watch for in the coming weeks.',
    href: '#',
  },
  {
    title: 'Understanding Correlation in Forex Trading',
    category: 'Education',
    date: 'May 30, 2026',
    readTime: '6 min read',
    description: 'Currency pairs often move in relation to each other. Learn how to use correlation to improve your trading decisions.',
    href: '#',
  },
  {
    title: 'Gold Reaches New All-Time High: Analysis & Outlook',
    category: 'Market News',
    date: 'May 28, 2026',
    readTime: '4 min read',
    description: 'Gold has hit new record highs driven by geopolitical tensions and central bank buying. We break down the key drivers.',
    href: '#',
  },
  {
    title: '5 Common Mistakes Beginner Traders Make',
    category: 'Education',
    date: 'May 25, 2026',
    readTime: '5 min read',
    description: 'Avoid these common pitfalls that trap new traders. From over-leveraging to revenge trading, learn what to watch out for.',
    href: '#',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Market insights, trading tips, and the latest news from the world of finance.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.title} className="group rounded-xl border bg-card overflow-hidden transition-all hover:border-primary/50 hover:shadow-md">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary/20">FX</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-primary">{post.category}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-primary font-medium group-hover:gap-2 transition-all">
                      Read more <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Want to Learn More?</h2>
          <p className="mt-2 text-muted-foreground">Explore our educational resources to improve your trading skills.</p>
          <Link href="/learn" className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
            Visit Learning Centre
          </Link>
        </div>
      </section>
    </div>
  )
}
