import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPage() {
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
          <p>TradeCircle (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our trading platform and services.</p>

          <h2>2. Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul>
            <li><strong>Personal Information:</strong> Name, email, phone number, address, date of birth</li>
            <li><strong>Identity Documents:</strong> Passport, driver&apos;s licence, proof of address for KYC verification</li>
            <li><strong>Financial Information:</strong> Bank account details, payment card information</li>
            <li><strong>Trading Data:</strong> Trade history, account balance, positions, and orders</li>
            <li><strong>Technical Data:</strong> IP address, browser type, device information, cookies</li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul>
            <li>Provide and maintain our trading services</li>
            <li>Verify your identity and comply with regulatory requirements</li>
            <li>Process deposits, withdrawals, and trades</li>
            <li>Communicate with you about your account and our services</li>
            <li>Improve our platform and develop new features</li>
            <li>Detect and prevent fraud, money laundering, and other illegal activities</li>
          </ul>

          <h2>4. Information Sharing</h2>
          <p>We may share your information with:</p>
          <ul>
            <li>Regulatory authorities as required by law</li>
            <li>Payment processors and banks for transaction processing</li>
            <li>Technology providers who assist in platform operations</li>
            <li>Law enforcement when legally required</li>
          </ul>

          <h2>5. Data Security</h2>
          <p>We implement industry-standard security measures including SSL encryption, two-factor authentication, and regular security audits to protect your data.</p>

          <h2>6. Your Rights</h2>
          <p>Under applicable data protection laws, you have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to data processing</li>
            <li>Data portability</li>
          </ul>

          <h2>7. Cookies</h2>
          <p>We use cookies and similar technologies to enhance your experience, analyse usage, and assist in our marketing efforts. You can manage cookie preferences through your browser settings.</p>

          <h2>8. Data Retention</h2>
          <p>We retain your information for as long as necessary to provide our services and comply with legal obligations. Trade records are retained for at least 5 years as required by financial regulations.</p>

          <h2>9. Contact</h2>
          <p>For privacy-related inquiries, contact our Data Protection Officer at privacy@alphatrade.com.</p>
        </div>
      </section>
    </div>
  )
}
