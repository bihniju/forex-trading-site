import Link from 'next/link'
import {
  ArrowRight,
  Heart,
  Users,
  Rocket,
  Coffee,
  GraduationCap,
  TreePalm,
  Dumbbell,
  Plane,
  HandHeart,
  Quote,
} from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'People First',
    description:
      'We believe our team is our greatest asset. We invest in our people through competitive benefits, career development, and a supportive work environment.',
  },
  {
    icon: Rocket,
    title: 'Ambition',
    description:
      'We set bold goals and work relentlessly to achieve them. Every team member is empowered to push boundaries and make an impact.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description:
      'Great things happen when talented people work together. We foster cross-functional teamwork and open communication across all levels.',
  },
  {
    icon: Coffee,
    title: 'Work-Life Balance',
    description:
      'We trust our team to manage their time. Flexible hours, remote work options, and generous leave ensure everyone stays refreshed.',
  },
]

const benefits = [
  {
    icon: GraduationCap,
    title: 'Learning & Development',
    description: 'Annual learning budget, mentorship programs, and access to online courses.',
  },
  {
    icon: TreePalm,
    title: 'Generous Leave',
    description: '30 days annual leave plus public holidays and your birthday off.',
  },
  {
    icon: Dumbbell,
    title: 'Wellness',
    description: 'Gym membership, mental health support, and wellness stipend.',
  },
  {
    icon: Plane,
    title: 'Travel',
    description: 'Annual team retreats and opportunities for international relocation.',
  },
  {
    icon: HandHeart,
    title: 'Charity',
    description: 'Paid volunteer days and company-matched charitable donations.',
  },
  {
    icon: Coffee,
    title: 'Perks',
    description: 'Free snacks, coffee, and meals at the office. Latest tech provided.',
  },
]

const testimonials = [
  {
    quote:
      'TradeCircle genuinely cares about its people. I\'ve grown more in two years here than in the previous five. The mentorship and culture are unmatched.',
    name: 'Alex K.',
    role: 'Senior Software Engineer',
    years: '2 years at TradeCircle',
  },
  {
    quote:
      'The flexibility and trust we\'re given is incredible. I work remotely from Bali half the year and nobody bats an eye — as long as the work gets done.',
    name: 'Priya M.',
    role: 'Product Designer',
    years: '3 years at TradeCircle',
  },
  {
    quote:
      'What I love most is that my ideas actually get heard. I pitched a feature that now serves 500K+ users. That kind of impact keeps me motivated.',
    name: 'James T.',
    role: 'Product Manager',
    years: '4 years at TradeCircle',
  },
]

const openRoles = [
  { department: 'Engineering', roles: ['Senior Backend Engineer', 'Frontend Developer', 'DevOps Engineer'] },
  { department: 'Product', roles: ['Product Manager', 'UX Designer', 'Data Analyst'] },
  { department: 'Marketing', roles: ['Growth Marketing Lead', 'Content Strategist', 'SEO Specialist'] },
  { department: 'Operations', roles: ['Compliance Officer', 'Client Relations Manager', 'Risk Analyst'] },
]

export default function DerivLifePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">Life at TradeCircle</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We&apos;re more than a brokerage — we&apos;re a team of innovators, traders, and
              problem-solvers building the future of finance. Discover what makes
              TradeCircle a great place to work.
            </p>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { value: '500+', label: 'Team Members' },
              { value: '30+', label: 'Nationalities' },
              { value: '8', label: 'Global Offices' },
              { value: '4.5', label: 'Glassdoor Rating' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Photo Placeholder */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-[#ff4758]/10 to-[#ff4758]/5 border border-[#ff4758]/10 p-12 md:p-20 text-center">
            <Users className="h-16 w-16 text-[#ff4758]/30 mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-3">Our Team, Our Strength</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              From engineers in London to compliance experts in Singapore, our diverse team
              of 500+ professionals shares a common goal: making global markets accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Culture Values</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              These values guide how we work, collaborate, and grow together.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border bg-card p-6 hover:shadow-lg transition-all hover:border-[#ff4758]/20"
              >
                <div className="rounded-full bg-[#ff4758]/10 p-3 w-fit">
                  <value.icon className="h-6 w-6 text-[#ff4758]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Benefits & Perks</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              We take care of our people so they can focus on doing their best work.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border bg-card p-6"
              >
                <div className="rounded-full bg-[#ff4758]/10 p-3 w-fit">
                  <benefit.icon className="h-6 w-6 text-[#ff4758]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">What Our Team Says</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-xl bg-card border p-6 relative"
              >
                <Quote className="h-8 w-8 text-[#ff4758]/20 mb-4" />
                <p className="text-sm text-muted-foreground leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 pt-4 border-t">
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-[#ff4758]">{t.role}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.years}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Open Positions</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              We&apos;re always looking for talented people to join our mission. Find a role that fits you.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {openRoles.map((dept) => (
              <div key={dept.department} className="rounded-xl border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4">{dept.department}</h3>
                <div className="space-y-3">
                  {dept.roles.map((role) => (
                    <div
                      key={role}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <span className="text-sm font-medium">{role}</span>
                      <Link
                        href="/contact-us"
                        className="text-xs font-medium text-[#ff4758] hover:underline"
                      >
                        Apply
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to Join Us?</h2>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Explore open positions and find where you fit in the TradeCircle story.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-lg bg-[#ff4758] px-8 py-3 text-sm font-medium text-white hover:bg-[#ff4758]/90 transition-colors"
            >
              View Open Roles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-transparent px-8 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Join as a Trader
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
