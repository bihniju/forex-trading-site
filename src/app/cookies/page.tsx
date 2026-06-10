import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function CookiesPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Cookie Policy</h1>
          <p className="mt-4 text-lg text-muted-foreground">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 prose prose-gray dark:prose-invert max-w-none">
          <h2>What Are Cookies</h2>
          <p>Cookies are small text files stored on your device when you visit our website. They help us provide a better user experience and understand how our platform is used.</p>

          <h2>Types of Cookies We Use</h2>

          <h3>Essential Cookies</h3>
          <p>These cookies are necessary for the website to function properly. They enable core features such as security, account authentication, and session management.</p>

          <h3>Performance Cookies</h3>
          <p>These cookies collect information about how visitors use our website, such as which pages are visited most often. This data is aggregated and anonymous.</p>

          <h3>Functionality Cookies</h3>
          <p>These cookies allow the website to remember choices you make, such as your language preference or region, to provide enhanced and personalised features.</p>

          <h3>Marketing Cookies</h3>
          <p>These cookies are used to track visitors across websites to display relevant advertisements. They help us measure the effectiveness of our marketing campaigns.</p>

          <h2>Managing Cookies</h2>
          <p>You can control and manage cookies through your browser settings. Most browsers allow you to:</p>
          <ul>
            <li>View what cookies are stored</li>
            <li>Delete cookies individually or all at once</li>
            <li>Block cookies from specific websites</li>
            <li>Block all cookies</li>
            <li>Set preferences for specific websites</li>
          </ul>

          <h2>Impact of Disabling Cookies</h2>
          <p>If you disable or refuse cookies, some parts of our website may become inaccessible or not function properly. Essential cookies cannot be disabled as they are necessary for the website to work.</p>

          <h2>Third-Party Cookies</h2>
          <p>We may use third-party services that set their own cookies, including analytics providers and advertising partners. These cookies are subject to the respective third party&apos;s privacy policy.</p>

          <h2>Changes to This Policy</h2>
          <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>

          <h2>Contact Us</h2>
          <p>If you have any questions about our use of cookies, please contact us at privacy@alphatrade.com.</p>
        </div>
      </section>
    </div>
  )
}
