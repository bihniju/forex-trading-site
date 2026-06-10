import Link from 'next/link'
import {
  ArrowRight,
  Calendar,
  Tag,
  Newspaper,
  TrendingUp,
  Globe,
  Award,
  Users,
  Megaphone,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const categories = ['All', 'Company', 'Product', 'Market Insights', 'Awards', 'Partnership']

const featuredNews = {
  title: 'TradeCircle Surpasses 3 Million Global Traders',
  excerpt:
    'A major milestone as TradeCircle reaches 3 million active customers worldwide, cementing its position as one of the fastest-growing online brokerages.',
  date: 'June 8, 2026',
  category: 'Company',
  icon: Users,
}

const newsItems = [
  {
    title: 'New AI-Powered Trading Insights Now Available',
    excerpt:
      'Our latest platform update introduces AI-driven market analysis, helping traders identify opportunities with advanced pattern recognition.',
    date: 'May 28, 2026',
    category: 'Product',
    icon: TrendingUp,
  },
  {
    title: 'TradeCircle Wins "Best Trading Platform 2026"',
    excerpt:
      'Recognised at the Global Finance Awards for our innovative platform, competitive pricing, and exceptional client service.',
    date: 'May 15, 2026',
    category: 'Awards',
    icon: Award,
  },
  {
    title: 'Expanded Cryptocurrency Offering: 50+ New Pairs',
    excerpt:
      'We\'ve added over 50 new cryptocurrency pairs including DeFi tokens, meme coins, and emerging altcoins.',
    date: 'May 3, 2026',
    category: 'Product',
    icon: Globe,
  },
  {
    title: 'Q1 2026 Market Review: Record Volume Amid Volatility',
    excerpt:
      'Our quarterly market review examines key trends, trading patterns, and what to expect in the coming months.',
    date: 'April 20, 2026',
    category: 'Market Insights',
    icon: Newspaper,
  },
  {
    title: 'Partnership with UEFA as Official Trading Partner',
    excerpt:
      'TradeCircle announces a multi-year partnership with UEFA, bringing our brand to millions of football fans across Europe.',
    date: 'April 10, 2026',
    category: 'Partnership',
    icon: Megaphone,
  },
  {
    title: 'TradeCircle Launches in New Markets Across Africa',
    excerpt:
      'Expanding our global footprint with new regulatory approvals and localised services for African traders.',
    date: 'March 25, 2026',
    category: 'Company',
    icon: Globe,
  },
  {
    title: 'New Social Trading Features: Copy Top Performers',
    excerpt:
      'Follow and copy the strategies of successful traders with our enhanced social trading platform.',
    date: 'March 12, 2026',
    category: 'Product',
    icon: Users,
  },
  {
    title: 'Forex Market Outlook: Key Pairs to Watch in Q2',
    excerpt:
      'Our senior analysts share their forecasts for major currency pairs, including EUR/USD, GBP/USD, and USD/JPY.',
    date: 'March 1, 2026',
    category: 'Market Insights',
    icon: TrendingUp,
  },
  {
    title: 'TradeCircle Named in FinTech 50 List',
    excerpt:
      'Recognised as one of the most innovative financial technology companies shaping the future of trading.',
    date: 'February 18, 2026',
    category: 'Awards',
    icon: Award,
  },
]

export default function NewsroomPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">Newsroom</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Stay up to date with the latest news, press releases, and insights from TradeCircle.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Story */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0f172a] p-8 md:p-12">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary" className="bg-[#ff4758]/10 text-[#ff4758] border-[#ff4758]/20">
                Featured
              </Badge>
              <Badge variant="secondary">{featuredNews.category}</Badge>
            </div>
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {featuredNews.title}
                </h2>
                <p className="text-slate-400 leading-relaxed mb-6">
                  {featuredNews.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {featuredNews.date}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-48 h-48 rounded-2xl bg-white/5 flex items-center justify-center">
                  <featuredNews.icon className="h-24 w-24 text-[#ff4758]/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-lg text-sm font-medium border bg-card hover:bg-[#ff4758]/5 hover:border-[#ff4758]/20 transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-all group"
              >
                <div className="h-40 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                  <item.icon className="h-12 w-12 text-[#ff4758]/20 group-hover:text-[#ff4758]/40 transition-colors" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {item.category}
                    </Badge>
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-[#ff4758] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                    {item.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.date}
                    </div>
                    <span className="text-xs font-medium text-[#ff4758] group-hover:underline cursor-pointer">
                      Read more
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Media & Press</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Journalists and media professionals can find official logos, brand guidelines,
                executive headshots, and press releases in our media kit. For press inquiries,
                contact our communications team.
              </p>
              <div className="space-y-3">
                {[
                  'Official brand assets and logos',
                  'Executive headshots and bios',
                  'Company fact sheet and statistics',
                  'Press release archive',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Tag className="h-4 w-4 text-[#ff4758] shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border bg-card p-8">
              <h3 className="text-lg font-semibold mb-4">Press Contact</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium">Email</div>
                  <div className="text-sm text-[#ff4758]">press@tradecircle.com</div>
                </div>
                <div>
                  <div className="text-sm font-medium">Phone</div>
                  <div className="text-sm text-muted-foreground">+44 20 1234 5678</div>
                </div>
                <div>
                  <div className="text-sm font-medium">Response Time</div>
                  <div className="text-sm text-muted-foreground">Within 4 business hours</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Stay Informed</h2>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Follow TradeCircle for the latest market insights, product updates, and company news.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
            >
              Open Account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-transparent px-8 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Contact Press Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
