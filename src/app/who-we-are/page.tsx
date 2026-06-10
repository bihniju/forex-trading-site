import Link from 'next/link'
import {
  Globe,
  Users,
  TrendingUp,
  ArrowRight,
  Award,
  MapPin,
  Briefcase,
} from 'lucide-react'

const stats = [
  { value: '25+', label: 'Years of Experience' },
  { value: '3M+', label: 'Global Customers' },
  { value: '168M+', label: 'Monthly Deals' },
  { value: '$700B+', label: 'Monthly Volume' },
]

const timeline = [
  {
    year: '1999',
    title: 'Founded',
    description:
      'TradeCircle was established with a vision to make global financial markets accessible to everyone.',
  },
  {
    year: '2005',
    title: 'Global Expansion',
    description:
      'Expanded operations to Europe, Asia, and the Pacific, establishing offices in key financial centres.',
  },
  {
    year: '2012',
    title: '1 Million Clients',
    description:
      'Reached the milestone of serving over 1 million traders across 100+ countries worldwide.',
  },
  {
    year: '2018',
    title: 'Platform Launch',
    description:
      'Launched our next-generation trading platform with advanced charting, analytics, and execution tools.',
  },
  {
    year: '2022',
    title: '3 Million Traders',
    description:
      'Surpassed 3 million active customers with $700B+ in monthly trading volume across all instruments.',
  },
  {
    year: '2025',
    title: 'Innovation Continues',
    description:
      'Introduced AI-powered trading insights, expanded crypto offerings, and launched new institutional services.',
  },
]

const leadership = [
  {
    name: 'Jean-Luc Moreau',
    role: 'Chief Executive Officer',
    bio: 'Former investment banker with 20+ years in fintech leadership. Drives TradeCircle\'s global strategy and growth.',
  },
  {
    name: 'Sarah Chen',
    role: 'Chief Technology Officer',
    bio: 'Previously led engineering at a top-tier tech firm. Oversees platform architecture and innovation.',
  },
  {
    name: 'David Okonkwo',
    role: 'Chief Financial Officer',
    bio: 'Chartered accountant with deep experience in financial services regulation and corporate finance.',
  },
  {
    name: 'Maria Petrov',
    role: 'Chief Operating Officer',
    bio: 'Expert in operational efficiency and client service. Manages day-to-day operations across all regions.',
  },
  {
    name: 'James Liu',
    role: 'Head of Trading',
    bio: 'Veteran market maker with expertise in forex, CFDs, and derivatives. Leads the trading desk.',
  },
  {
    name: 'Amina Hassan',
    role: 'Head of Compliance',
    bio: 'Regulatory specialist ensuring TradeCircle meets the highest standards across all jurisdictions.',
  },
]

const offices = [
  { city: 'London', country: 'United Kingdom', region: 'Europe' },
  { city: 'Limassol', country: 'Cyprus', region: 'Europe' },
  { city: 'Dubai', country: 'UAE', region: 'Middle East' },
  { city: 'Singapore', country: 'Singapore', region: 'Asia Pacific' },
  { city: 'Sydney', country: 'Australia', region: 'Asia Pacific' },
  { city: 'Kuala Lumpur', country: 'Malaysia', region: 'Asia Pacific' },
  { city: 'Labuan', country: 'Malaysia', region: 'Asia Pacific' },
  { city: 'Port Moresby', country: 'Papua New Guinea', region: 'Oceania' },
]

export default function WhoWeArePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">Who We Are</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              For over 25 years, TradeCircle has been empowering traders worldwide
              with innovative technology, competitive pricing, and unwavering support.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded in 1999, TradeCircle began with a bold vision: to break down
                the barriers that kept everyday people from accessing global financial
                markets. What started as a small team of passionate traders and
                technologists has grown into one of the world&apos;s leading online brokerages.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Over the past 25 years, we&apos;ve continuously innovated — launching
                new platforms, expanding into new markets, and developing tools that
                give our clients a genuine edge. Our commitment has never changed:
                to provide a fair, transparent, and powerful trading experience.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we serve over 3 million customers in 168+ countries, processing
                billions of dollars in monthly volume. But we&apos;re just getting started.
                With cutting-edge technology and a client-first philosophy, the next
                chapter of TradeCircle will be our most exciting yet.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#ff4758]/5 border border-[#ff4758]/10 p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#ff4758] mx-auto mb-3" />
                <div className="text-2xl font-bold">1999</div>
                <div className="text-sm text-muted-foreground">Year Founded</div>
              </div>
              <div className="rounded-xl bg-[#ff4758]/5 border border-[#ff4758]/10 p-6 text-center">
                <Globe className="h-8 w-8 text-[#ff4758] mx-auto mb-3" />
                <div className="text-2xl font-bold">168+</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
              <div className="rounded-xl bg-[#ff4758]/5 border border-[#ff4758]/10 p-6 text-center">
                <Users className="h-8 w-8 text-[#ff4758] mx-auto mb-3" />
                <div className="text-2xl font-bold">3M+</div>
                <div className="text-sm text-muted-foreground">Customers</div>
              </div>
              <div className="rounded-xl bg-[#ff4758]/5 border border-[#ff4758]/10 p-6 text-center">
                <Award className="h-8 w-8 text-[#ff4758] mx-auto mb-3" />
                <div className="text-2xl font-bold">50+</div>
                <div className="text-sm text-muted-foreground">Awards Won</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Journey</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              From a small startup to a global brokerage — key milestones that shaped who we are today.
            </p>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex items-start gap-6 mb-12 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`hidden md:block md:w-1/2 ${i % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="inline-block rounded-lg bg-card border p-4 text-left">
                    <div className="text-sm font-bold text-[#ff4758]">{item.year}</div>
                    <div className="font-semibold mt-1">{item.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{item.description}</div>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#ff4758] border-4 border-background z-10" />
                <div className="md:hidden pl-10">
                  <div className="rounded-lg bg-card border p-4">
                    <div className="text-sm font-bold text-[#ff4758]">{item.year}</div>
                    <div className="font-semibold mt-1">{item.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{item.description}</div>
                  </div>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Leadership Team</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Experienced professionals driving innovation and growth across global markets.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {leadership.map((person) => (
              <div
                key={person.name}
                className="rounded-xl border bg-card p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 rounded-full bg-[#ff4758]/10 flex items-center justify-center mb-4">
                  <Briefcase className="h-7 w-7 text-[#ff4758]" />
                </div>
                <h3 className="text-lg font-semibold">{person.name}</h3>
                <p className="text-sm font-medium text-[#ff4758]">{person.role}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Global Offices</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Our presence spans the globe, with offices in key financial centres to serve you better.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {offices.map((office) => (
              <div
                key={office.city}
                className="flex items-center gap-3 rounded-lg border bg-card p-4"
              >
                <MapPin className="h-5 w-5 text-[#ff4758] shrink-0" />
                <div>
                  <div className="font-medium">{office.city}</div>
                  <div className="text-xs text-muted-foreground">{office.country}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Join the TradeCircle Community</h2>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Be part of a global network of over 3 million traders. Experience the difference that 25+ years of expertise makes.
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
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
