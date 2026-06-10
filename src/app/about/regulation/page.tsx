import Link from 'next/link'
import { ArrowLeft, Shield, FileText, Users, Lock } from 'lucide-react'

const regulators = [
  {
    name: 'Financial Conduct Authority (FCA)',
    country: 'United Kingdom',
    registration: 'FRN 123456',
    description: 'The FCA is one of the most respected financial regulators globally. We adhere to strict capital requirements, client fund segregation, and transparent reporting.',
    protections: ['Client funds in segregated accounts', 'Negative balance protection', 'FSCS compensation scheme', 'Regular audits and reporting'],
  },
  {
    name: 'Cyprus Securities and Exchange Commission (CySEC)',
    country: 'Cyprus',
    registration: 'Licence 123/45',
    description: 'CySEC regulates our European operations under MiFID II, ensuring the highest standards of investor protection and market integrity.',
    protections: ['MiFID II compliance', 'Investor Compensation Fund', 'Segregated client funds', 'Transparent pricing'],
  },
  {
    name: 'Australian Securities and Investments Commission (ASIC)',
    country: 'Australia',
    registration: 'AFSL 123456',
    description: 'ASIC oversees our Australian operations, enforcing strict rules on financial services, consumer protection, and market conduct.',
    protections: ['Australian client protections', 'Segregated trust accounts', 'External dispute resolution', 'Regular compliance audits'],
  },
]

const policies = [
  {
    icon: FileText,
    title: 'Client Agreement',
    description: 'Our Client Agreement outlines the terms and conditions governing your trading account and our services.',
  },
  {
    icon: Shield,
    title: 'Risk Disclosure',
    description: 'We provide comprehensive risk disclosures to ensure you understand the risks associated with leveraged trading.',
  },
  {
    icon: Lock,
    title: 'Data Protection',
    description: 'We comply with GDPR and other data protection regulations to safeguard your personal information.',
  },
  {
    icon: Users,
    title: 'AML/KYC Policy',
    description: 'We follow strict Anti-Money Laundering and Know Your Customer procedures to prevent financial crime.',
  },
]

export default function RegulationPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/who-we-are" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to About
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Regulation & Security</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Your security is our top priority. We are regulated by multiple tier-1 authorities and follow strict compliance standards.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {regulators.map((reg) => (
              <div key={reg.name} className="rounded-xl border bg-card p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3 shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{reg.name}</h2>
                    <p className="text-sm text-muted-foreground mt-1">{reg.country} • {reg.registration}</p>
                    <p className="mt-4 text-muted-foreground">{reg.description}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {reg.protections.map((p, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Compliance Policies</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {policies.map((policy) => (
              <div key={policy.title} className="rounded-xl border bg-card p-6">
                <policy.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 text-lg font-semibold">{policy.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{policy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Trade with Confidence</h2>
          <p className="mt-2 text-muted-foreground">Your funds are protected by industry-leading safeguards.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Open Secure Account
            </Link>
            <Link href="/terms-and-conditions/risk-disclosure" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              Read Risk Disclosure
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
