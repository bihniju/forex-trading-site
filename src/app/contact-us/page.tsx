'use client'

import { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  Globe,
  Building2,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const offices = [
  {
    city: 'London',
    country: 'United Kingdom',
    address: '1 Canada Square, Canary Wharf, London E14 5AB',
    phone: '+44 20 7946 0958',
    email: 'london@tradecircle.com',
    hours: 'Mon - Fri: 8:00 AM - 6:00 PM GMT',
    flag: '🇬🇧',
  },
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    address: 'Burj Khalifa, Level 14, Dubai, UAE',
    phone: '+971 4 123 4567',
    email: 'dubai@tradecircle.com',
    hours: 'Sun - Thu: 9:00 AM - 6:00 PM GST',
    flag: '🇦🇪',
  },
  {
    city: 'Labuan',
    country: 'Malaysia',
    address: 'Level 8, Main Office Tower, Financial Park, Labuan',
    phone: '+60 87 123 456',
    email: 'labuan@tradecircle.com',
    hours: 'Mon - Fri: 9:00 AM - 5:00 PM MYT',
    flag: '🇲🇾',
  },
]

const supportChannels = [
  {
    icon: MessageSquare,
    title: 'Live Chat',
    description: 'Get instant answers from our support team. Available 24 hours a day, 7 days a week.',
    action: 'Start Live Chat',
    available: true,
  },
  {
    icon: Mail,
    title: 'Email Support',
    description: 'Send us a detailed message and we will respond within 2 hours during business hours.',
    action: 'Send Email',
    available: true,
  },
  {
    icon: Phone,
    title: 'Phone Support',
    description: 'Speak directly with our multilingual support team for urgent enquiries.',
    action: 'Call Now',
    available: true,
  },
]

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#ff4758]/5 to-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            TradeCircle Support
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Our multilingual support team is available 24/7 to help you with
            account enquiries, technical issues, and trading questions.
          </p>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {supportChannels.map((channel) => (
              <div
                key={channel.title}
                className="rounded-xl border bg-card p-6 text-center hover:shadow-md transition-all hover:border-[#ff4758]/30"
              >
                <div className="mx-auto rounded-full bg-[#ff4758]/10 p-4 w-fit">
                  <channel.icon className="h-6 w-6 text-[#ff4758]" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{channel.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {channel.description}
                </p>
                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Available now
                </div>
                <Button asChild variant="outline" className="mt-4" href="/contact-us">
                  {channel.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Offices */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and our team will get back to you within
                2 hours.
              </p>

              {submitted && (
                <div className="mb-6 rounded-lg bg-green-50 border border-green-200 p-4 text-sm text-green-800 dark:bg-green-950 dark:border-green-800 dark:text-green-200">
                  Your message has been sent successfully. We will get back to
                  you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="John Doe"
                      className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="john@example.com"
                      className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758] transition-colors"
                  >
                    <option value="">Select a topic</option>
                    <option value="account">Account Enquiry</option>
                    <option value="trading">Trading Support</option>
                    <option value="deposit">Deposit & Withdrawal</option>
                    <option value="technical">Technical Issue</option>
                    <option value="partnership">Partnership</option>
                    <option value="complaint">Complaint</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="How can we help you?"
                    className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4758]/20 focus:border-[#ff4758] transition-colors resize-none"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Business Hours */}
            <div>
              <h2 className="text-2xl font-bold mb-2">Business Hours</h2>
              <p className="text-muted-foreground mb-8">
                Our offices operate during the following local business hours.
                Online support is available 24/7.
              </p>
              <div className="rounded-xl border bg-card p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="rounded-lg bg-[#ff4758]/10 p-2">
                    <Globe className="h-5 w-5 text-[#ff4758]" />
                  </div>
                  <h3 className="font-semibold">Online Support</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Live chat and email support are available 24 hours a day, 7
                  days a week, 365 days a year.
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-sm text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Currently open
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="text-muted-foreground w-32 shrink-0">Monday - Friday</span>
                  <span className="font-medium">8:00 AM - 8:00 PM GMT</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="text-muted-foreground w-32 shrink-0">Saturday</span>
                  <span className="font-medium">9:00 AM - 5:00 PM GMT</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="text-muted-foreground w-32 shrink-0">Sunday</span>
                  <span className="font-medium">Closed (Live chat only)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold">Our Global Offices</h2>
            <p className="mt-2 text-muted-foreground">
              Visit us at any of our offices around the world.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {offices.map((office) => (
              <div
                key={office.city}
                className="rounded-xl border bg-card p-6 hover:shadow-md transition-all hover:border-[#ff4758]/30"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{office.flag}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{office.city}</h3>
                    <p className="text-xs text-muted-foreground">
                      {office.country}
                    </p>
                  </div>
                </div>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2.5">
                    <Building2 className="h-4 w-4 mt-0.5 shrink-0 text-[#ff4758]" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#ff4758]" />
                    <span>{office.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#ff4758]" />
                    <span>{office.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#ff4758]" />
                    <span>{office.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Find Us on the Map</h2>
          <div className="rounded-xl border bg-card p-8 flex items-center justify-center min-h-[300px]">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-[#ff4758] mx-auto mb-3" />
              <p className="text-muted-foreground">
                Interactive map coming soon. Contact us for directions to any of
                our offices.
              </p>
              <Button asChild variant="outline" className="mt-4" href="/contact-us">
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Join 3M+ Global Traders</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Open a TradeCircle account today and start trading with a trusted
            broker. Access competitive spreads, fast execution, and 24/7 support.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" href="/accounts/register">
              Open Live Account
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button asChild variant="outline" size="lg" href="/accounts/demo">
              Try Demo Account
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
