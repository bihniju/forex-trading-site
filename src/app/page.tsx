'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  ArrowRight,
  BarChart3,
  Bitcoin,
  Bot,
  ChartCandlestick,
  Coins,
  Gem,
  Globe2,
  Headphones,
  LineChart,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import styles from './page.module.css';

const markets = [
  {
    name: 'Forex',
    description: 'Trade the most popular currency pairs with high leverage, tight spreads, and fast execution.',
    href: '/markets/forex',
    icon: Globe2,
    tone: 'blue',
    animation: '/animations/markets/forex.lottie',
  },
  {
    name: 'Derived Indices',
    description: 'Trade 24/7 on exclusive Synthetic and Derived Indices. Choose volatility levels that match your strategy.',
    href: '/markets/forex',
    icon: ChartCandlestick,
    tone: 'violet',
    animation: '/animations/markets/derived-indices.lottie',
  },
  {
    name: 'Stocks',
    description: 'Trade global market leaders like Apple, Tesla, and NVIDIA.',
    href: '/markets/stocks',
    icon: TrendingUp,
    tone: 'coral',
    animation: '/animations/markets/stocks.lottie',
  },
  {
    name: 'Commodities',
    description: 'Trade gold, silver, oil, natural gas, sugar, and more with competitive leverage and tight spreads.',
    href: '/markets/commodities',
    icon: Gem,
    tone: 'gold',
    animation: '/animations/markets/commodities.lottie',
  },
  {
    name: 'Crypto',
    description: 'Trade round the clock on the volatility of cryptocurrencies like Bitcoin and Ethereum.',
    href: '/markets/crypto',
    icon: Bitcoin,
    tone: 'green',
    animation: '/animations/markets/crypto.lottie',
  },
  {
    name: 'Stock Indices',
    description: 'Trade offerings that track the top global stock indices.',
    href: '/markets/indices',
    icon: BarChart3,
    tone: 'navy',
    animation: '/animations/markets/stock-indices.lottie',
  },
];

const platforms = [
  {
    title: 'World-class charts, 24/7 trading',
    description: 'Analyse markets with 400+ indicators, 17 chart types, and powerful drawing tools. Trade global financial markets and exclusive 24/7 Derived Indices.',
    href: '/platforms/tradingview',
    icon: LineChart,
    accent: '#ff4758',
    label: 'TradingView',
    animation: '/animations/platforms/tradingview.json',
  },
  {
    title: 'Power of MT5 with exclusive indices',
    description: 'Use the world’s favourite trading platform for forex, stocks, commodities, cryptocurrencies, and exclusive Derived Indices.',
    href: '/platforms/mt5',
    icon: ChartCandlestick,
    accent: '#1677ff',
    label: 'TradeCircle MT5',
    animation: '/animations/platforms/mt5.lottie',
  },
  {
    title: 'Copy expert traders',
    description: 'Tap into the expertise of seasoned traders, follow their strategies, and mirror their trades automatically.',
    href: '/dashboard/cfds',
    icon: Sparkles,
    accent: '#8b5cf6',
    label: 'TradeCircle cTrader',
    animation: '/animations/platforms/ctrader.lottie',
  },
  {
    title: 'Optimised payouts, limited downsides',
    description: 'Know your maximum risk upfront when trading global markets and our round-the-clock indices.',
    href: '/dashboard/options',
    icon: Coins,
    accent: '#f59e0b',
    label: 'TradeCircle Trader',
    animation: '/animations/platforms/trader.lottie',
  },
  {
    title: 'Automate your trades',
    description: 'Keep your strategies running on 24/7 exclusive indices and traditional markets with predetermined risk.',
    href: '/platforms/mobile',
    icon: Bot,
    accent: '#14b8a6',
    label: 'TradeCircle Bot',
    animation: '/animations/platforms/bot.lottie',
  },
];

const payments = [
  'mastercard',
  'credit-debit',
  'tether-usdt',
  'eusdt',
  'volet',
  'skrill',
  'airtm',
  'usd-coin',
  'bitcoin',
  'ethereum',
  'tron',
  'instant-bank',
  'e-wallet',
  'jeton',
];

const testimonials = [
  ['Trading with TradeCircle has been great. It has beautiful low spreads and withdrawals on the same day are fantastic.', 'Tshepang Israel Phake'],
  ['TradeCircle is an easy and smooth trading experience. The peer-to-peer transaction is revolutionary for traders in emerging markets.', 'Tinashe Kurebwaseka'],
  ['I have traded for more than five years without difficulty. Deposits, trading, and withdrawals have always been straightforward.', 'Ezra Hutabarat'],
  ['The service keeps me informed with daily account statements, and the support team is responsive whenever I need help.', 'Wandile S. Ninela'],
  ['Fast payments, useful trading choices, and a platform that stays simple even when the markets get busy.', 'Philip Sserugunda'],
];

const confidenceStats = [
  ['168M+', 'Monthly deals'],
  ['3M+', 'Customers worldwide'],
  ['$700B+', 'Monthly volume'],
  ['1999', 'Established since'],
];

export default function HomePage() {
  const [activeStat, setActiveStat] = useState(0);
  const [activeMarket, setActiveMarket] = useState(0);
  const [activePlatform, setActivePlatform] = useState(0);
  const [nightProgress, setNightProgress] = useState(0);
  const marketItemsRef = useRef<(HTMLElement | null)[]>([]);
  const platformItemsRef = useRef<(HTMLElement | null)[]>([]);
  const dayNightRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStat((current) => (current + 1) % confidenceStats.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateActivePlatform = () => {
      frame = 0;
      const viewportCenter = window.innerHeight / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      platformItemsRef.current.forEach((item, index) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      setActivePlatform(closestIndex);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActivePlatform);
    };
    updateActivePlatform();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateActiveMarket = () => {
      frame = 0;
      const viewportCenter = window.innerHeight / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      marketItemsRef.current.forEach((item, index) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveMarket(closestIndex);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveMarket);
    };

    updateActiveMarket();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateDayNight = () => {
      frame = 0;
      const section = dayNightRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      setNightProgress(Math.min(1, Math.max(0, -rect.top / scrollable)));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateDayNight);
    };

    updateDayNight();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const nightStyle = { '--night-progress': nightProgress } as React.CSSProperties;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBackdrop}>
          <Image src="/images/hero-bg.webp" alt="" fill priority sizes="100vw" className={styles.heroBackground} />
          <div className={styles.heroShade} />
          <Image
            src="/images/hero-person.webp"
            alt="Trader using the TradeCircle app"
            width={1080}
            height={1724}
            priority
            className={styles.heroPerson}
          />
          <Image
            src="/images/hero-device.webp"
            alt=""
            width={500}
            height={1070}
            priority
            className={styles.heroDevice}
          />
        </div>

        <div className={styles.heroContent}>
          <p className={styles.heroKicker}>Trading for</p>
          <h1>Anyone<br />Anywhere<br />Anytime</h1>
          <p className={styles.heroCopy}>Widest range of products, markets, platforms with 24/7 customer support.</p>
          <Link href="/register" className={styles.primaryButton}>Open account</Link>
          <div className={styles.appDownload}>
            <Image src="/images/deriv-app.svg" alt="" width={64} height={64} />
            <span><b>Download now</b>TradeCircle app</span>
          </div>
        </div>

        <div className={styles.trustBar}>
          <Image src="/images/trustpilot-stars.svg" alt="" width={153} height={30} />
          <span>TradeCircle scores <b>4.3</b> out of 5 based on <b>71,887</b> reviews</span>
          <Image src="/images/trustpilot-logo.svg" alt="Trustpilot" width={102} height={26} />
        </div>
      </section>

      <section className={styles.confidence}>
        <div className={styles.sectionHeading}>
          <h2>Trade with confidence</h2>
          <p>For over 25 years, TradeCircle Group has been a trusted partner of traders worldwide.</p>
        </div>
        <div className={styles.achievementGrid}>
          <div className={styles.awardColumn}>
            <Award title="Best Trade Execution Award (MEA)" source="Ultimate Fintech 2026" />
            <Award title="Best Trading Experience - Global" source="Ultimate Fintech 2025" />
          </div>
          <div className={styles.statWheel}>
            <div className={styles.statTrack}>
              {confidenceStats.map(([value, label], index) => {
                let distance = index - activeStat;
                if (distance > confidenceStats.length / 2) distance -= confidenceStats.length;
                if (distance < -confidenceStats.length / 2) distance += confidenceStats.length;

                return (
                  <div
                    className={styles.statItem}
                    key={value}
                    style={{
                      opacity: Math.abs(distance) === 0 ? 1 : Math.abs(distance) === 1 ? 0.24 : 0,
                      transform: `translateY(${distance * 128}px) scale(${distance === 0 ? 1 : 0.72})`,
                    }}
                  >
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className={`${styles.awardColumn} ${styles.awardColumnBottom}`}>
            <Award title="Best Broker - Africa" source="Global Forex Awards 2025" />
            <Award title="Best Trading Conditions - Global" source="Finance Magnates 2025" />
          </div>
        </div>
      </section>

      <section className={styles.storySection}>
        <div className={styles.sectionHeading}><h2>All your markets in one place</h2></div>
        <div className={`${styles.stickyStory} ${styles.marketStory}`}>
          <div className={styles.storyList}>
            {markets.map((market, i) => {
              return (
                <article
                  className={`${styles.storyItem} ${activeMarket === i ? styles.storyItemActive : ''}`}
                  data-market-index={i}
                  key={market.name}
                  ref={(element) => { marketItemsRef.current[i] = element; }}
                >
                  <h3>{market.name}</h3>
                  <div className={styles.mobileMarketAnimation}>
                    {activeMarket === i && <DotLottieReact key={`mobile-${market.animation}`} src={market.animation} autoplay />}
                  </div>
                  <div className={styles.storyCopy}>
                    <p>{market.description}</p>
                    <Link href={market.href}>Learn more <ArrowRight /></Link>
                  </div>
                </article>
              );
            })}
          </div>
          <div className={styles.marketVisual}>
            <div className={styles.marketAnimation} key={markets[activeMarket].animation}>
              <DotLottieReact
                src={markets[activeMarket].animation}
                autoplay
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.dayNight} ref={dayNightRef} style={nightStyle}>
        <div className={`${styles.dayNightBackdrop} ${styles.dayBackdrop}`} />
        <div className={`${styles.dayNightBackdrop} ${styles.nightBackdrop}`} />
        <div className={styles.dayNightShade} />
        <div className={styles.dayNightContent}>
          <h2>Trade all <span>day</span><em>night</em></h2>
          <p>Cryptocurrencies and our unique Synthetic Indices are available 24/7.</p>
          <Link href="/register" className={styles.primaryButton}>Open account</Link>
        </div>
      </section>

      <section className={styles.storySection}>
        <div className={styles.sectionHeading}><h2>Trade the way you want</h2></div>
        <div className={`${styles.stickyStory} ${styles.platformStory}`}>
          <div className={styles.platformVisual}>
            <div className={styles.platformAnimation} key={platforms[activePlatform].animation}>
              <DotLottieReact src={platforms[activePlatform].animation} autoplay />
            </div>
          </div>
          <div className={styles.storyList}>
            {platforms.map((platform, index) => {
              return (
                <article
                  className={`${styles.storyItem} ${activePlatform === index ? styles.storyItemActive : ''}`}
                  key={platform.title}
                  ref={(element) => { platformItemsRef.current[index] = element; }}
                >
                  <h3>{platform.title}</h3>
                  <div className={styles.mobilePlatformAnimation}>
                    {activePlatform === index && <DotLottieReact key={`mobile-${platform.animation}`} src={platform.animation} autoplay />}
                  </div>
                  <div className={styles.storyCopy}>
                    <p>{platform.description}</p>
                    <Link href={platform.href}>Explore {platform.label} <ArrowRight /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.paymentsSection}>
        <div className={styles.paymentCloud}>
          <div className={styles.paymentColumn}>
            {[...payments.slice(0, 7), ...payments.slice(0, 7)].map((payment, index) => (
              <PaymentLogo key={`${payment}-${index}`} name={payment} />
            ))}
          </div>
          <div className={`${styles.paymentColumn} ${styles.paymentColumnReverse}`}>
            {[...payments.slice(7), ...payments.slice(7)].map((payment, index) => (
              <PaymentLogo key={`${payment}-${index}`} name={payment} />
            ))}
          </div>
        </div>
        <div className={styles.paymentCopy}>
          <h2>Your money,<br />your way</h2>
          <p>Quick deposits, easy withdrawals, and local payment options mean your money is always accessible.</p>
          <small>*Availability and processing speeds may vary based on location and selected payment option.</small>
          <Link href="/accounts/live">Learn more <ArrowRight /></Link>
        </div>
      </section>

      <section className={styles.support}>
        <div>
          <h2>Get answers when you need</h2>
          <p>We don’t have opening or closing hours. Speak to our Support whenever you need, wherever you are.</p>
        </div>
        <div className={styles.supportArt}>
          <span><Headphones /></span>
          <i>24/7</i>
          <ShieldCheck />
        </div>
      </section>

      <section className={styles.testimonials}>
        <div className={styles.sectionHeading}><h2>What our customers say</h2></div>
        <div className={styles.testimonialRail}>
          {testimonials.map(([text, name]) => (
            <article key={name}>
              <Image src="/images/trustpilot-stars.svg" alt="" width={120} height={24} />
              <p>{text}</p>
              <strong>{name}</strong>
            </article>
          ))}
        </div>
        <Image src="/images/trustpilot-rating.svg" alt="TradeCircle on Trustpilot" width={180} height={55} />
      </section>

      <section className={styles.steps}>
        <div className={styles.sectionHeading}><h2>Get started in 3 simple steps</h2></div>
        <StepCard number="01" title="Sign up" copy="Sign up in minutes. Practise with a zero-risk demo account." image="step-signup.webp" className={styles.stepLight} />
        <StepCard number="02" title="Deposit" copy="Use your favourite local payment method to fund your account." image="step-deposit.webp" className={styles.stepCoral} />
        <StepCard number="03" title="Trade" copy="Start your trading journey." image="step-trade.webp" className={styles.stepDark} />
      </section>

      <section className={styles.finalCta}>
        <div className={styles.ctaGrid}>{Array.from({ length: 135 }).map((_, index) => <i key={index} />)}</div>
        <div><h2>Join 3M+ global traders</h2><Link href="/register" className={styles.darkButton}>Open account</Link></div>
      </section>
    </div>
  );
}

function Award({ title, source }: { title: string; source: string }) {
  return (
    <div className={styles.award}>
      <div><strong>{title}</strong><span>{source}</span></div>
    </div>
  );
}

function PaymentLogo({ name }: { name: string }) {
  return <div className={styles.paymentLogo}><Image src={`/images/payments/${name}.svg`} alt={name} width={130} height={42} /></div>;
}

function StepCard({ number, title, copy, image, className }: { number: string; title: string; copy: string; image: string; className: string }) {
  return (
    <article className={`${styles.stepCard} ${className}`}>
      <div><span>{number}</span><h3>{title}</h3><p>{copy}</p></div>
      <Image src={`/images/${image}`} alt="" width={730} height={615} />
    </article>
  );
}
