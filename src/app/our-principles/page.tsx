import Link from 'next/link'
import {
  ArrowRight,
  ShieldCheck,
  Eye,
  Lightbulb,
  Heart,
  Target,
  Handshake,
  Lock,
  BookOpen,
  Zap,
} from 'lucide-react'

const principles = [
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description:
      'We act with honesty and ethical standards in every interaction. Our business is built on trust, and we never compromise our principles for short-term gain.',
    details: [
      'Ethical business practices across all operations',
      'Honest communication with clients and partners',
      'Compliance with the highest regulatory standards',
      'Fair treatment of every trader, regardless of account size',
    ],
  },
  {
    icon: Eye,
    title: 'Transparency',
    description:
      'We believe our clients deserve full visibility into how we operate. From pricing to policies, we keep everything open and accessible.',
    details: [
      'Clear, upfront pricing with no hidden fees',
      '公开的执行 statistics and slippage data',
      'Open-door regulatory reporting',
      'Transparent terms and conditions',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We continuously push the boundaries of what\'s possible in online trading. Our technology evolves to meet the changing needs of modern traders.',
    details: [
      'Regular platform updates and feature releases',
      'AI-powered trading insights and analytics',
      'Cutting-edge charting and execution tools',
      'Mobile-first design philosophy',
    ],
  },
  {
    icon: Heart,
    title: 'Client Focus',
    description:
      'Everything we do starts with our clients. We listen, we learn, and we build solutions that genuinely help traders succeed.',
    details: [
      '24/7 multilingual support in 20+ languages',
      'Dedicated account managers for VIP clients',
      'Free educational resources and webinars',
      'Client feedback drives our product roadmap',
    ],
  },
]

const commitments = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for the highest standards in everything we do — from platform performance to client support.',
  },
  {
    icon: Handshake,
    title: 'Partnership',
    description: 'We view our clients as partners. Your success is our success, and we invest in tools that help you grow.',
  },
  {
    icon: Lock,
    title: 'Security',
    description: 'Bank-grade encryption, segregated funds, and robust cybersecurity protect your assets and data.',
  },
  {
    icon: BookOpen,
    title: 'Education',
    description: 'We empower traders with knowledge through free courses, webinars, market analysis, and trading guides.',
  },
  {
    icon: Zap,
    title: 'Speed',
    description: 'Fast execution, fast support, fast innovation. We move quickly to deliver what traders need.',
  },
]

export default function OurPrinciplesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">Our Principles</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              The core values that guide every decision we make at TradeCircle.
              These principles define who we are and how we serve our clients.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Core Principles */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Core Values</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Four fundamental principles that shape our culture, drive our innovation,
              and define our relationship with every client.
            </p>
          </div>
          <div className="space-y-12">
            {principles.map((principle, i) => (
              <div
                key={principle.title}
                className={`grid gap-8 lg:grid-cols-2 items-center ${
                  i % 2 === 1 ? 'lg:direction-rtl' : ''
                }`}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="rounded-full bg-[#ff4758]/10 p-4 w-fit mb-4">
                    <principle.icon className="h-8 w-8 text-[#ff4758]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{principle.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {principle.description}
                  </p>
                  <ul className="space-y-3">
                    {principle.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#ff4758] shrink-0" />
                        <span className="text-sm">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="rounded-2xl bg-gradient-to-br from-[#ff4758]/5 to-[#ff4758]/10 border border-[#ff4758]/10 p-8 md:p-12">
                    <principle.icon className="h-24 w-24 text-[#ff4758]/20 mx-auto" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitments */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Commitments</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Beyond our core values, we hold ourselves accountable to these promises.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {commitments.map((commitment) => (
              <div
                key={commitment.title}
                className="rounded-xl border bg-card p-6 hover:shadow-lg transition-all hover:border-[#ff4758]/20"
              >
                <div className="rounded-full bg-[#ff4758]/10 p-3 w-fit">
                  <commitment.icon className="h-6 w-6 text-[#ff4758]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{commitment.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {commitment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Put Principles Into Practice */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Putting Principles Into Practice</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At TradeCircle, principles aren&apos;t just words on a page — they are the foundation
              of every product we build, every service we deliver, and every relationship we nurture.
              We regularly audit our practices against these values and welcome client feedback
              to ensure we stay true to our commitments.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our annual transparency report, published every year, provides a detailed look at
              our execution quality, client satisfaction scores, and regulatory compliance. We
              believe that holding ourselves accountable is the best way to earn and maintain
              your trust.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Trade with a Broker You Can Trust</h2>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Experience the TradeCircle difference. Open an account today and see how our principles translate into better trading.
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
