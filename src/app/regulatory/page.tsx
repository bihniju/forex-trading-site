import Link from 'next/link'
import { ArrowLeft, Shield, Globe, FileCheck, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const regulators = [
  {
    name: 'Labuan Financial Services Authority (FSA)',
    jurisdiction: 'Malaysia (Labuan)',
    license: 'MB/20/0123',
    description: 'Regulated under the Labuan Financial Services Act 2010. Provides a robust regulatory framework for offshore financial services including forex and CFD trading.',
    tier: 'Tier 2',
    protections: ['Segregated client funds', 'Negative balance protection', 'Capital adequacy requirements'],
  },
  {
    name: 'British Virgin Islands Financial Services Commission (BVI FSC)',
    jurisdiction: 'British Virgin Islands',
    license: 'SIBA/L/XX/1234',
    description: 'Authorised and regulated by the BVI FSC under the Securities and Investment Business Act, 2010. A recognised jurisdiction for international financial services.',
    tier: 'Tier 2',
    protections: ['Client fund segregation', 'Annual audits', 'Compliance monitoring'],
  },
  {
    name: 'Cyprus Securities and Exchange Commission (CySEC)',
    jurisdiction: 'Cyprus / European Union',
    license: '123/45',
    description: 'Regulated under MiFID II as a Cyprus Investment Firm. passporting rights across all EU/EEA member states under European financial regulation.',
    tier: 'Tier 1',
    protections: ['MiFID II compliance', 'Investor Compensation Fund (ICF)', 'Best execution policy', 'Strict capital requirements'],
  },
  {
    name: 'Vanuatu Financial Services Commission (VFSC)',
    jurisdiction: 'Vanuatu',
    license: '40321',
    description: 'Authorised under the Dealers in Securities (Licensing) Act [Cap 70]. Provides access to global markets under a recognised offshore regulatory framework.',
    tier: 'Tier 3',
    protections: ['Operational standards', 'Financial reporting', 'Client fund handling rules'],
  },
  {
    name: 'Financial Sector Conduct Authority (FSCA)',
    jurisdiction: 'South Africa',
    license: 'FSP 567890',
    description: 'Authorised Financial Services Provider under the Financial Advisory and Intermediary Services Act, 2002. One of Africa\'s leading financial regulators.',
    tier: 'Tier 1',
    protections: ['Ombud schemes', 'Fidelity fund', 'Client fund segregation', 'Regular inspections'],
  },
  {
    name: 'International Financial Services Authority (IFSA)',
    jurisdiction: 'St. Vincent & the Grenadines',
    license: 'IFSA/2024/XXXX',
    description: 'Registered under the International Business Companies Act. Provides a flexible regulatory environment for international brokerage operations.',
    tier: 'Tier 3',
    protections: ['Operational guidelines', 'Basic compliance framework'],
  },
]

const commitments = [
  {
    icon: Shield,
    title: 'Segregated Client Funds',
    description: 'All client funds are held in segregated accounts at tier-1 international banks, completely separate from TradeCircle\'s own operational funds.',
  },
  {
    icon: Globe,
    title: 'Global Compliance',
    description: 'We comply with international anti-money laundering (AML) regulations, know-your-customer (KYC) requirements, and data protection standards in every jurisdiction we operate.',
  },
  {
    icon: FileCheck,
    title: 'Regular Audits',
    description: 'TradeCircle undergoes independent external audits and regulatory examinations to ensure full compliance with all applicable laws and standards.',
  },
  {
    icon: AlertTriangle,
    title: 'Transparent Reporting',
    description: 'We publish regular financial reports and maintain full transparency with our regulators regarding client fund segregation, capital adequacy, and operational standards.',
  },
]

export default function RegulatoryPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">Regulatory Information</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              TradeCircle is committed to operating under the highest standards of regulatory compliance across multiple international jurisdictions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">Our Licenses &amp; Regulations</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              TradeCircle holds licences and authorisations from multiple recognised financial regulators worldwide. This ensures that we meet strict standards for capital adequacy, client fund protection, operational transparency, and fair trading practices.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regulators.map((reg) => (
              <Card key={reg.name} className="relative overflow-hidden">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      reg.tier === 'Tier 1' ? 'bg-green-100 text-green-700' :
                      reg.tier === 'Tier 2' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {reg.tier}
                    </span>
                  </div>
                  <CardTitle className="text-base">{reg.name}</CardTitle>
                  <CardDescription className="text-xs">
                    Jurisdiction: {reg.jurisdiction} &middot; License: {reg.license}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{reg.description}</p>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Client Protections</p>
                    <ul className="space-y-1">
                      {reg.protections.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">Our Compliance Commitments</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Across all jurisdictions, TradeCircle maintains rigorous internal controls and compliance programmes.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {commitments.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="rounded-xl bg-primary/10 p-3 h-fit">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-primary shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-semibold">Important Notice</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  The services and products described on this website are not available to residents of certain jurisdictions where such distribution or use would be contrary to local law or regulation. It is your responsibility to ensure that trading in financial instruments is lawful in your jurisdiction. TradeCircle reserves the right to restrict access to its services in certain jurisdictions at its sole discretion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Have Questions About Our Regulation?</h2>
          <p className="mt-2 text-muted-foreground">Our compliance team is available to answer any questions about our regulatory status.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" size="lg">
              <Link href="/contact-us">Contact Compliance</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/regulatory">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
