import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="mt-4 text-lg text-muted-foreground">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 prose prose-gray dark:prose-invert max-w-none">
          <h2>1. Introduction</h2>
          <p>
            TradeCircle (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your personal data and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, trading platform, and services (collectively, the &quot;Services&quot;).
          </p>
          <p>
            This policy applies to all clients, website visitors, and users of our Services. By using our Services, you consent to the collection and use of information as described in this policy. If you do not agree to this policy, please do not use our Services.
          </p>

          <h2>2. Data Controller</h2>
          <p>
            The data controller responsible for your personal data is TradeCircle. Our Data Protection Officer can be contacted at privacy@tradecircle.com.
          </p>

          <h2>3. Information We Collect</h2>
          <h3>3.1 Personal Identification Information</h3>
          <ul>
            <li>Full name, date of birth, and nationality</li>
            <li>Government-issued identification documents (passport, national ID, driver&apos;s licence)</li>
            <li>Proof of address (utility bill, bank statement)</li>
            <li>Photograph or selfie for identity verification</li>
          </ul>

          <h3>3.2 Financial Information</h3>
          <ul>
            <li>Bank account details and payment card information</li>
            <li>Trading history and account balance</li>
            <li>Source of funds and source of wealth documentation</li>
            <li>Tax identification numbers</li>
          </ul>

          <h3>3.3 Technical and Usage Information</h3>
          <ul>
            <li>IP address, browser type, and operating system</li>
            <li>Device identifiers and hardware information</li>
            <li>Pages visited, time spent on pages, and navigation patterns</li>
            <li>Trading activity and platform usage data</li>
            <li>Location data (country/region level)</li>
          </ul>

          <h3>3.4 Communications</h3>
          <ul>
            <li>Email correspondence and support tickets</li>
            <li>Live chat transcripts</li>
            <li>Telephone call recordings (where permitted by law)</li>
          </ul>

          <h2>4. How We Use Your Information</h2>
          <p>We use your personal data for the following purposes:</p>
          <ul>
            <li><strong>Account management:</strong> To open, maintain, and administer your trading account</li>
            <li><strong>Identity verification:</strong> To comply with KYC and AML regulatory requirements</li>
            <li><strong>Trade execution:</strong> To process your orders and manage your positions</li>
            <li><strong>Risk management:</strong> To assess and monitor trading risks</li>
            <li><strong>Regulatory compliance:</strong> To comply with applicable laws, regulations, and regulatory requirements</li>
            <li><strong>Customer support:</strong> To respond to your enquiries and provide assistance</li>
            <li><strong>Service improvement:</strong> To analyse usage patterns and improve our platform and services</li>
            <li><strong>Marketing:</strong> To send you information about products and services that may interest you (with your consent where required)</li>
            <li><strong>Security:</strong> To detect and prevent fraud, unauthorised access, and other illegal activities</li>
          </ul>

          <h2>5. Legal Basis for Processing</h2>
          <p>We process your personal data under the following legal bases:</p>
          <ul>
            <li><strong>Contractual necessity:</strong> Processing is necessary for the performance of our contract with you</li>
            <li><strong>Legal obligation:</strong> Processing is required to comply with applicable laws and regulations</li>
            <li><strong>Legitimate interest:</strong> Processing is necessary for our legitimate business interests, balanced against your rights</li>
            <li><strong>Consent:</strong> Where you have given explicit consent for specific processing activities</li>
          </ul>

          <h2>6. Data Sharing</h2>
          <p>We may share your personal data with the following categories of recipients:</p>
          <ul>
            <li><strong>Regulatory authorities:</strong> As required by law or regulation</li>
            <li><strong>Financial institutions:</strong> Banks, payment processors, and liquidity providers for trade execution and fund management</li>
            <li><strong>Service providers:</strong> Technology providers, cloud hosting services, analytics providers, and customer support platforms</li>
            <li><strong>Legal and professional advisors:</strong> Lawyers, auditors, and accountants</li>
            <li><strong>Law enforcement:</strong> When required by law, court order, or governmental regulation</li>
          </ul>
          <p>We do not sell your personal data to third parties.</p>

          <h2>7. International Data Transfers</h2>
          <p>
            Your data may be transferred to and processed in countries outside your country of residence, including jurisdictions that may not provide the same level of data protection. Where we transfer data internationally, we ensure appropriate safeguards are in place, including Standard Contractual Clauses (SCCs) approved by the European Commission.
          </p>

          <h2>8. Cookies and Tracking Technologies</h2>
          <p>We use cookies and similar technologies to:</p>
          <ul>
            <li>Enable core platform functionality and security</li>
            <li>Remember your preferences and settings</li>
            <li>Analyse platform usage and performance</li>
            <li>Deliver relevant marketing communications</li>
          </ul>
          <p>
            You can manage cookie preferences through your browser settings. For detailed information, please see our <Link href="/cookies" className="text-primary hover:underline">Cookie Policy</Link>.
          </p>

          <h2>9. Data Retention</h2>
          <p>We retain your personal data for as long as necessary to:</p>
          <ul>
            <li>Maintain your account and provide our services</li>
            <li>Comply with legal and regulatory obligations (typically 5-7 years after account closure)</li>
            <li>Resolve disputes and enforce our agreements</li>
          </ul>

          <h2>10. Your Rights</h2>
          <p>Under applicable data protection laws, you have the following rights:</p>
          <ul>
            <li><strong>Access:</strong> The right to request a copy of the personal data we hold about you</li>
            <li><strong>Rectification:</strong> The right to request correction of inaccurate or incomplete data</li>
            <li><strong>Erasure:</strong> The right to request deletion of your personal data (subject to legal obligations)</li>
            <li><strong>Restriction:</strong> The right to request restriction of processing in certain circumstances</li>
            <li><strong>Portability:</strong> The right to receive your data in a structured, commonly used, machine-readable format</li>
            <li><strong>Objection:</strong> The right to object to processing based on legitimate interests or direct marketing</li>
            <li><strong>Withdraw consent:</strong> The right to withdraw consent at any time where processing is based on consent</li>
          </ul>
          <p>To exercise these rights, contact our Data Protection Officer at privacy@tradecircle.com.</p>

          <h2>11. GDPR Compliance</h2>
          <p>
            For clients in the European Economic Area (EEA), United Kingdom, and Switzerland, we comply with the General Data Protection Regulation (GDPR) and equivalent national legislation. Our Data Protection Officer oversees GDPR compliance across all operations.
          </p>
          <p>
            You have the right to lodge a complaint with your local data protection supervisory authority if you believe your data protection rights have been infringed.
          </p>

          <h2>12. Data Security</h2>
          <p>We implement robust technical and organisational measures to protect your personal data, including:</p>
          <ul>
            <li>AES-256 encryption for data at rest</li>
            <li>TLS 1.3 encryption for data in transit</li>
            <li>Multi-factor authentication for account access</li>
            <li>Regular penetration testing and security audits</li>
            <li>Staff training on data protection and security</li>
            <li>Incident response and breach notification procedures</li>
          </ul>

          <h2>13. Children&apos;s Privacy</h2>
          <p>
            Our Services are not intended for individuals under the age of 18. We do not knowingly collect personal data from children. If we become aware that we have collected data from a child, we will take steps to delete it promptly.
          </p>

          <h2>14. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of material changes by email or through a prominent notice on our platform. The &quot;Last updated&quot; date at the top of this page indicates when this policy was last revised.
          </p>

          <h2>15. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <ul>
            <li>Email: privacy@tradecircle.com</li>
            <li>Data Protection Officer: dpo@tradecircle.com</li>
            <li>Address: TradeCircle Ltd, 2nd Floor, Genesis Building, Georgetown, Grand Cayman, KY1-1104, Cayman Islands</li>
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Questions About Your Privacy?</h2>
          <p className="mt-2 text-muted-foreground">Our Data Protection Officer is here to help with any privacy concerns.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" size="lg">
              <Link href="/contact-us">Contact Privacy Team</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/cookies">Cookie Policy</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
