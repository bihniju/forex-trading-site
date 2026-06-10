import Image from 'next/image';
import Link from 'next/link';

const groups = [
  {
    title: 'Trade',
    links: [['CFDs', '/trade/cfds'], ['Options', '/trade/options'], ['Trading specifications', '/trading-specifications']],
  },
  {
    title: 'Markets',
    links: [['Forex', '/markets/forex'], ['Derived Indices', '/markets/derived-indices/synthetic-indices'], ['Stocks', '/markets/stocks'], ['Stock Indices', '/markets/stock-indices'], ['Commodities', '/markets/commodities'], ['Cryptocurrencies', '/markets/cryptocurrencies'], ['ETFs', '/markets/etfs']],
  },
  {
    title: 'Platforms',
    links: [['TradeCircle App', '/trading-app-mobile'], ['TradingView', '/trading-platforms/tradingview'], ['TradeCircle MT5', '/trading-platforms/deriv-mt5'], ['TradeCircle cTrader', '/trading-platforms/deriv-ctrader'], ['TradeCircle Bot', '/trading-platforms/deriv-bot']],
  },
  {
    title: 'About',
    links: [['Who we are', '/who-we-are'], ['Why choose us', '/why-choose-us'], ['Our principles', '/our-principles'], ['Regulatory information', '/regulatory'], ['Newsroom', '/newsroom'], ['Contact us', '/contact-us']],
  },
  {
    title: 'Learn & support',
    links: [['Help centre', '/help-centre'], ['Trading basics', '/learn/basics'], ['Strategies', '/learn/strategies'], ['Glossary', '/trading-terms-glossary'], ['FAQ', '/faq']],
  },
  {
    title: 'Legal',
    links: [['Terms & conditions', '/terms-and-conditions'], ['Privacy policy', '/privacy-policy'], ['Risk disclosure', '/terms-and-conditions/risk-disclosure'], ['Responsible trading', '/responsible'], ['Fraud prevention', '/fraud-prevention']],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white text-[#181c25]">
      <div className="mx-auto w-full max-w-[1248px] px-6 py-20">
        <div className="mb-14 flex flex-col gap-9 border-b border-slate-200 pb-14 lg:flex-row lg:items-start lg:justify-between">
          <Link href="/" className="text-[30px] font-black italic tracking-[-0.08em] text-[#ff4758]">tradecircle</Link>
          <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:ml-20 lg:grid-cols-6">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-4 text-sm font-bold">{group.title}</h3>
                <ul className="space-y-3">
                  {group.links.map(([label, href]) => (
                    <li key={label}><Link href={href} className="text-sm text-slate-600 transition-colors hover:text-[#ff4758]">{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="text-xs leading-6 text-slate-500">
            <p>TradeCircle (FX) Ltd is licensed and regulated by the Labuan Financial Services Authority. TradeCircle (BVI) Ltd is licensed and regulated by the British Virgin Islands Financial Services Commission. TradeCircle Investments is regulated by the relevant financial authorities in the jurisdictions where it operates.</p>
            <p className="mt-5">Make sure to read our <Link href="/terms-and-conditions" className="underline">Terms and Conditions</Link> and <Link href="/terms-and-conditions/risk-disclosure" className="underline">Risk Disclosure</Link> to fully understand the risks involved before using our services. Information on this website does not constitute investment advice.</p>
          </div>
          <div className="rounded-3xl bg-[#f3f4f6] p-6">
            <div className="flex items-center gap-4">
              <Image src="/images/deriv-app.svg" alt="" width={70} height={70} />
              <div><strong className="block text-lg">TradeCircle App</strong><span className="text-sm text-slate-500">Manage accounts and access markets anywhere.</span></div>
            </div>
            <Link href="/trading-app-mobile" className="mt-5 inline-flex rounded-full bg-[#181c25] px-5 py-3 text-sm font-bold text-white">Explore the app</Link>
          </div>
        </div>

        <div className="rounded-2xl bg-[#181c25] p-6 text-center text-xs leading-5 text-slate-300">
          <strong className="text-white">Risk warning:</strong> CFDs and other derivative products are complex instruments with a high risk of losing money rapidly due to leverage. Consider whether you understand how these products work and whether you can afford the risk.
        </div>
        <div className="mt-8 flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} TradeCircle. All rights reserved.</span>
          <span>Built for traders, available worldwide.</span>
        </div>
      </div>
    </footer>
  );
}
