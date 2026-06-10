import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Clock,
  Code,
  Cpu,
  Gamepad2,
  Globe,
  Layers,
  ShieldCheck,
  Shield,
  Users,
} from 'lucide-react'

export default function DerivBotPage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.webp')] bg-cover bg-center opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="inline-block rounded-full bg-[#ff4758]/20 px-4 py-1.5 text-sm font-medium text-[#ff4758] mb-6">
                Deriv Bot
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                Automated trading,{' '}
                <span className="text-[#ff4758]">no coding required</span>
              </h1>
              <p className="mt-6 text-lg text-gray-300 max-w-xl">
                Build your own trading bot with our drag-and-drop interface.
                Trade 24/7 with predetermined risk — no programming skills
                needed.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#ff4758]/90 transition-colors"
                >
                  Build Your Bot
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Learn More
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-8 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#ff4758]" />
                  <span>Regulated</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code className="h-4 w-4 text-[#ff4758]" />
                  <span>No Coding</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#ff4758]" />
                  <span>3M+ Traders</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-2xl bg-gradient-to-br from-[#ff4758]/20 to-[#ff4758]/5 p-8 flex items-center justify-center border border-white/10">
                <Bot className="h-32 w-32 text-[#ff4758]/40" />
                <div className="absolute top-4 right-4 rounded-lg bg-white/10 backdrop-blur-sm p-3">
                  <Gamepad2 className="h-6 w-6 text-[#ff4758]" />
                </div>
                <div className="absolute bottom-4 left-4 rounded-lg bg-white/10 backdrop-blur-sm p-3">
                  <Cpu className="h-6 w-6 text-green-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block rounded-full bg-[#ff4758]/10 px-4 py-1.5 text-sm font-medium text-[#ff4758] mb-4">
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Build bots, not code
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Create automated trading strategies with our visual builder.
              No programming experience required.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Gamepad2,
                title: 'Drag-and-Drop Builder',
                description:
                  'Visually build trading strategies by dragging and connecting blocks — no code needed.',
              },
              {
                icon: Code,
                title: 'No Coding Required',
                description:
                  'Our intuitive interface lets anyone create complex trading bots without writing a single line of code.',
              },
              {
                icon: Clock,
                title: '24/7 Automated Trading',
                description:
                  'Your bot runs around the clock, executing trades even while you sleep.',
              },
              {
                icon: Shield,
                title: 'Predetermined Risk',
                description:
                  'Set your risk parameters upfront. Know exactly how much you stand to gain or lose.',
              },
              {
                icon: Layers,
                title: 'Pre-Built Strategies',
                description:
                  'Start with proven bot templates and customise them to match your trading style.',
              },
              {
                icon: Globe,
                title: 'Multiple Markets',
                description:
                  'Trade forex, derived indices, commodities, and crypto with your automated bot.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border bg-card p-6 hover:shadow-lg hover:border-[#ff4758]/20 transition-all"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#ff4758]/10">
                  <feature.icon className="h-6 w-6 text-[#ff4758]" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block rounded-full bg-[#ff4758]/10 px-4 py-1.5 text-sm font-medium text-[#ff4758] mb-4">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Build your bot in 3 steps
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Choose a Strategy',
                description:
                  'Start from scratch or pick a pre-built strategy template to customise.',
              },
              {
                step: '02',
                title: 'Set Parameters',
                description:
                  'Define your trades, risk limits, and conditions using our visual blocks.',
              },
              {
                step: '03',
                title: 'Launch & Monitor',
                description:
                  'Activate your bot and monitor its performance from your dashboard.',
              },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ff4758] text-white text-xl font-bold">
                  {s.step}
                </div>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Let your bot do the work
            </h2>
            <p className="mt-4 text-lg text-gray-300 max-w-xl mx-auto">
              Join over 3 million traders and start automating your trades with
              Deriv Bot — no coding required.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff4758] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#ff4758]/90 transition-colors"
              >
                Open Free Account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Try Demo Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
