import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function AMLPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Anti-Money Laundering Policy</h1>
          <p className="mt-4 text-lg text-muted-foreground">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 prose prose-gray dark:prose-invert max-w-none">
          <h2>1. Our Commitment</h2>
          <p>TradeCircle is committed to preventing money laundering and terrorist financing. We have implemented comprehensive policies and procedures to detect, prevent, and report suspicious activities in compliance with applicable laws and regulations.</p>

          <h2>2. Know Your Customer (KYC)</h2>
          <p>Before opening an account, we verify the identity of all clients through a rigorous KYC process:</p>
          <ul>
            <li>Collection of government-issued photo identification</li>
            <li>Verification of residential address through utility bills or bank statements</li>
            <li>Enhanced due diligence for high-risk clients</li>
            <li>Ongoing monitoring of account activity</li>
          </ul>

          <h2>3. Customer Due Diligence</h2>
          <p>We conduct due diligence on all clients to assess risk levels and ensure compliance. This includes:</p>
          <ul>
            <li>Standard Due Diligence (SDD) for all clients</li>
            <li>Enhanced Due Diligence (EDD) for Politically Exposed Persons (PEPs) and high-risk clients</li>
            <li>Simplified Due Diligence (SDD) for low-risk situations</li>
          </ul>

          <h2>4. Transaction Monitoring</h2>
          <p>We continuously monitor client transactions and account activity to detect unusual patterns that may indicate:</p>
          <ul>
            <li>Money laundering</li>
            <li>Terrorist financing</li>
            <li>Fraud</li>
            <li>Sanctions violations</li>
          </ul>

          <h2>5. Suspicious Activity Reporting</h2>
          <p>We are required to file Suspicious Activity Reports (SARs) with relevant authorities when we detect unusual or suspicious transactions. We are prohibited from disclosing the existence of SARs to clients.</p>

          <h2>6. Record Keeping</h2>
          <p>We maintain comprehensive records of all client identification documents, account information, and transaction history for a minimum of five years as required by law.</p>

          <h2>7. Staff Training</h2>
          <p>All employees receive regular training on AML regulations, identifying suspicious activities, and reporting procedures.</p>

          <h2>8. Sanctions Compliance</h2>
          <p>We screen all clients against international sanctions lists to ensure we do not provide services to sanctioned individuals or entities.</p>

          <h2>9. Contact</h2>
          <p>For questions about our AML policy, contact our Compliance Officer at compliance@alphatrade.com.</p>
        </div>
      </section>
    </div>
  )
}
