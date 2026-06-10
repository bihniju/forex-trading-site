import Link from 'next/link'
import { ArrowLeft, AlertTriangle, Shield, Mail, Phone, Eye, Lock, UserX, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const commonScams = [
  {
    icon: UserX,
    title: 'Phishing Emails &amp; Websites',
    description: 'Scammers create fake emails and websites that closely mimic TradeCircle\'s branding to trick you into entering your login credentials or personal information.',
    warning: 'Never click links in unsolicited emails. Always access TradeCircle directly through our official website or app.',
  },
  {
    icon: Phone,
    title: 'Impersonation Calls',
    description: 'Fraudsters may call claiming to be from TradeCircle support, asking for your account details, passwords, or requesting you transfer funds to a "safe account".',
    warning: 'TradeCircle will never ask for your password over the phone or request fund transfers to third-party accounts.',
  },
  {
    icon: Mail,
    title: 'Fake Investment Schemes',
    description: 'Be wary of unsolicited offers promising guaranteed returns or exclusive investment opportunities. If it sounds too good to be true, it probably is.',
    warning: 'Legitimate trading does not guarantee profits. All trading involves risk of loss.',
  },
  {
    icon: Eye,
    title: 'Social Engineering',
    description: 'Scammers may gather information from your social media profiles to impersonate you or build trust before attempting to defraud you.',
    warning: 'Be cautious about sharing financial information or trading activity on social media.',
  },
]

const protectionTips = [
  {
    icon: Lock,
    title: 'Use Strong, Unique Passwords',
    description: 'Create a strong password that combines uppercase and lowercase letters, numbers, and special characters. Never reuse passwords from other websites. Consider using a password manager.',
  },
  {
    icon: Shield,
    title: 'Enable Two-Factor Authentication (2FA)',
    description: 'Activate 2FA on your TradeCircle account for an additional layer of security. This requires a second form of verification when logging in or making withdrawals.',
  },
  {
    icon: ExternalLink,
    title: 'Verify Website URLs',
    description: 'Always ensure you are on the official TradeCircle website (tradecircle.com) before entering any credentials. Check for the padlock icon in your browser\'s address bar.',
  },
  {
    icon: Mail,
    title: 'Be Skeptical of Unsolicited Contact',
    description: 'If you receive an unexpected email, call, or message claiming to be from TradeCircle, verify its authenticity by contacting us through official channels before taking any action.',
  },
  {
    icon: Eye,
    title: 'Monitor Your Account Regularly',
    description: 'Check your account activity and transaction history frequently. Report any suspicious or unauthorised transactions immediately.',
  },
  {
    icon: Lock,
    title: 'Keep Software Updated',
    description: 'Ensure your operating system, browser, and antivirus software are up to date. Software updates often include critical security patches.',
  },
]

const reportingSteps = [
  {
    step: 1,
    title: 'Secure Your Account',
    description: 'Immediately change your password and enable 2FA if not already active. Contact TradeCircle support to report the incident and request an account freeze if necessary.',
  },
  {
    step: 2,
    title: 'Document Everything',
    description: 'Save all evidence of the fraud attempt, including emails, messages, screenshots, phone numbers, and any transaction details. This will be important for any investigation.',
  },
  {
    step: 3,
    title: 'Report to Authorities',
    description: 'File a report with your local law enforcement and financial regulatory authority. In the UK, report to Action Fraud; in the US, to the FTC or IC3; in the EU, to your national consumer protection agency.',
  },
  {
    step: 4,
    title: 'Contact Your Bank',
    description: 'If you have transferred funds to a fraudulent account, contact your bank or payment provider immediately to request a recall or chargeback where applicable.',
  },
]

export default function FraudPreventionPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight">Fraud Prevention</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Protect yourself from fraud and scams. Learn how to identify common threats and keep your TradeCircle account secure.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border-2 border-yellow-500/50 bg-yellow-500/5 p-6 mb-12">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-yellow-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-semibold">TradeCircle Will Never:</h2>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  <li>• Ask for your password via email, phone, or live chat</li>
                  <li>• Request you transfer funds to a personal or third-party bank account</li>
                  <li>• Guarantee profits or promise risk-free returns</li>
                  <li>• Ask you to install remote access software on your device</li>
                  <li>• Pressure you into making immediate investment decisions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">Common Scams to Watch For</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Stay informed about the latest fraud tactics targeting traders and investors.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {commonScams.map((scam) => (
              <Card key={scam.title}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-red-500/10 p-2">
                      <scam.icon className="h-5 w-5 text-red-600" />
                    </div>
                    <CardTitle className="text-base" dangerouslySetInnerHTML={{ __html: scam.title }} />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: scam.description }} />
                  <div className="rounded-lg bg-yellow-500/5 border border-yellow-500/30 p-3">
                    <p className="text-xs font-medium text-yellow-700" dangerouslySetInnerHTML={{ __html: scam.warning }} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">Account Security Tips</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Follow these best practices to keep your TradeCircle account and personal information secure.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {protectionTips.map((tip) => (
              <Card key={tip.title}>
                <CardHeader>
                  <div className="rounded-full bg-primary/10 p-2 w-fit mb-2">
                    <tip.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold">How to Report Fraud</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              If you believe you have been the victim of fraud, take these steps immediately.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {reportingSteps.map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  {item.step}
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
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">Report Suspicious Activity</h2>
          <p className="mt-2 text-muted-foreground">If you suspect fraud or have received a suspicious communication, contact us immediately.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="default" size="lg">
              <Link href="/contact-us">Report Fraud</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/responsible">Responsible Trading</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
