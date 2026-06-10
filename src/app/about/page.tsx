import Link from 'next/link'
import { Shield, Users, Globe, Award, ArrowRight } from 'lucide-react'

const stats = [
  { value: '1M+', label: 'Traders Worldwide' },
  { value: '15+', label: 'Years Experience' },
  { value: '$50B+', label: 'Monthly Volume' },
  { value: '150+', label: 'Countries Served' },
]

const values = [
  {
    icon: Shield,
    title: 'Security First',
    description: 'We use bank-grade encryption and follow strict regulatory standards to protect your funds and personal data.',
  },
  {
    icon: Users,
    title: 'Client Focused',
    description: 'Your success is our priority. We provide 24/7 support and educational resources to help you trade with confidence.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'With offices in major financial centres, we serve traders from over 150 countries worldwide.',
  },
  {
    icon: Award,
    title: 'Industry Recognition',
    description: 'Award-winning platform and services recognised by leading financial publications and industry bodies.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">About TradeCircle</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We&apos;re on a mission to democratise access to global financial markets. Since 2011, we&apos;ve been providing traders with the tools, technology, and support they need to succeed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Founded in 2011, TradeCircle began with a simple vision: to make global markets accessible to everyone. What started as a small team of passionate traders and technologists has grown into a global brokerage serving over 1 million clients across 150+ countries.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We believe that everyone deserves access to the same tools and technology used by professional traders. That&apos;s why we&apos;ve invested heavily in our trading platform, offering competitive spreads, fast execution, and a wide range of markets.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Today, we process over $50 billion in monthly trading volume and continue to innovate with new products, features, and services that put our clients first.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto rounded-full bg-primary/10 p-3 w-fit">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Our Regulations</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            We are regulated by multiple tier-1 authorities worldwide, ensuring the highest standards of transparency and client protection.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {['FCA (UK)', 'CySEC (Cyprus)', 'ASIC (Australia)'].map((regulator) => (
              <div key={regulator} className="rounded-xl border bg-card p-6 text-center">
                <Shield className="h-8 w-8 text-primary mx-auto" />
                <h3 className="mt-3 font-semibold">{regulator}</h3>
                <p className="mt-1 text-sm text-muted-foreground">Authorised and regulated</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Ready to Join?</h2>
          <p className="mt-2 text-muted-foreground">Open an account and start trading with TradeCircle today.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Open Account
            </Link>
            <Link href="/why-choose-us" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
              Why Choose Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
