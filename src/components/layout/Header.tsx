'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Globe2, Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import styles from './Header.module.css';

type NavLink = { label: string; href: string; external?: boolean };
type NavGroup = { heading: string; links: NavLink[] };
type NavSection = {
  label: string;
  groups: NavGroup[];
  image: string;
  imageTitle: string;
  imageCopy: string;
  imageHref: string;
};

const navigation: NavSection[] = [
  {
    label: 'Trading',
    groups: [
      {
        heading: 'Markets',
        links: [
          { label: 'Forex', href: '/markets/forex' },
          { label: 'Derived Indices', href: '/markets/derived-indices/synthetic-indices' },
          { label: 'Stocks', href: '/markets/stocks' },
          { label: 'Stock Indices', href: '/markets/stock-indices' },
          { label: 'Commodities', href: '/markets/commodities' },
          { label: 'Cryptocurrencies', href: '/markets/cryptocurrencies' },
          { label: 'ETFs', href: '/markets/etfs' },
        ],
      },
      {
        heading: 'Trade',
        links: [
          { label: 'CFDs', href: '/trade/cfds' },
          { label: 'Options', href: '/trade/options' },
          { label: 'Trading specifications', href: '/trading-specifications' },
        ],
      },
      {
        heading: 'Tools',
        links: [
          { label: 'Trading calculator', href: '/trading-calculators' },
          { label: 'MT5 signals', href: '/mt5-trading-signals' },
          { label: 'Economic calendar', href: '/tools/economic-calendar' },
        ],
      },
    ],
    image: '/images/navbar/trading.webp',
    imageTitle: 'Live market insights',
    imageCopy: 'Monitor price movements, sentiment shifts, and key market developments in real time.',
    imageHref: '/tools/economic-calendar',
  },
  {
    label: 'Platforms',
    groups: [
      {
        heading: 'CFD trading',
        links: [
          { label: 'TradingView', href: '/trading-platforms/tradingview' },
          { label: 'TradeCircle MT5', href: '/trading-platforms/deriv-mt5' },
        ],
      },
      {
        heading: 'Copy trading',
        links: [{ label: 'TradeCircle cTrader', href: '/trading-platforms/deriv-ctrader' }],
      },
      {
        heading: 'Options trading',
        links: [
          { label: 'TradeCircle Trader', href: '/trading-platforms/deriv-trader' },
          { label: 'TradeCircle Bot', href: '/trading-platforms/deriv-bot' },
          { label: 'Mobile app', href: '/trading-app-mobile' },
          { label: 'P2P', href: '/p2p' },
        ],
      },
    ],
    image: '/images/navbar/platforms.webp',
    imageTitle: 'Trade with TradingView',
    imageCopy: 'Professional-grade charting, real-time analysis, and 24/7 Derived Indices trading.',
    imageHref: '/trading-platforms/tradingview',
  },
  {
    label: 'About',
    groups: [
      {
        heading: 'About us',
        links: [
          { label: 'Who we are', href: '/who-we-are' },
          { label: 'Why choose us', href: '/why-choose-us' },
          { label: 'Our principles', href: '/our-principles' },
          { label: 'Regulatory information', href: '/regulatory' },
          { label: 'Newsroom', href: '/newsroom' },
          { label: 'Deriv Life', href: '/derivlife' },
        ],
      },
    ],
    image: '/images/navbar/about.webp',
    imageTitle: 'Why choose us',
    imageCopy: 'We put our clients first, keeping their interests at the centre of every decision.',
    imageHref: '/why-choose-us',
  },
  {
    label: 'Learning & support',
    groups: [
      {
        heading: 'Learn',
        links: [
          { label: 'Trading basics', href: '/learn/basics' },
          { label: 'Technical analysis', href: '/learn/technical' },
          { label: 'Trading strategies', href: '/learn/strategies' },
          { label: 'Glossary', href: '/trading-terms-glossary' },
        ],
      },
      {
        heading: 'Get support',
        links: [
          { label: 'Help centre', href: '/help-centre' },
          { label: 'FAQ', href: '/faq' },
          { label: 'Contact us', href: '/contact-us' },
        ],
      },
    ],
    image: '/images/navbar/learning.webp',
    imageTitle: 'Unfiltered expertise',
    imageCopy: 'Discover insights from professionals who share the realities of the financial industry.',
    imageHref: '/learn/basics',
  },
];

export default function Header() {
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  return (
    <header className={styles.header}>
      <div className={styles.desktopShell} onMouseLeave={() => setDesktopOpen(null)}>
        <Link href="/" className={styles.logo}>tradecircle</Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navigation.map((section) => (
            <div
              className={styles.desktopNavItem}
              key={section.label}
              onMouseEnter={() => setDesktopOpen(section.label)}
            >
              <button
                className={desktopOpen === section.label ? styles.navButtonActive : styles.navButton}
                type="button"
                aria-expanded={desktopOpen === section.label}
              >
                {section.label}
                <ChevronDown />
              </button>
              {desktopOpen === section.label && <DesktopDropdown section={section} />}
            </div>
          ))}
          <Link href="/who-we-are" className={styles.partnerLink}>Partners <ExternalLink /></Link>
        </nav>

        <div className={styles.desktopActions}>
          <button className={styles.languageButton} type="button"><Globe2 /> EN</button>
          <Link href="/login" className={styles.loginButton}>Log in</Link>
          <Link href="/register" className={styles.accountButton}>Open account</Link>
        </div>
      </div>

      <div className={styles.mobileBar}>
        <Link href="/" className={styles.logo}>tradecircle</Link>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger className={styles.menuButton} aria-label="Open navigation">
            {mobileOpen ? <X /> : <Menu />}
          </SheetTrigger>
          <SheetContent
            side="right"
            showCloseButton={false}
            className={styles.mobilePanel}
          >
            <div className={styles.mobileScroll}>
              {navigation.map((section) => {
                const expanded = mobileSection === section.label;
                return (
                  <div className={styles.mobileSection} key={section.label}>
                    <button
                      type="button"
                      className={styles.mobileSectionButton}
                      onClick={() => setMobileSection(expanded ? null : section.label)}
                      aria-expanded={expanded}
                    >
                      {section.label}
                      <ChevronDown className={expanded ? styles.chevronOpen : ''} />
                    </button>
                    {expanded && (
                      <div className={styles.mobileSectionContent}>
                        {section.groups.map((group) => (
                          <div className={styles.mobileGroup} key={group.heading}>
                            <strong>{group.heading}</strong>
                            {group.links.map((link) => (
                              <Link
                                href={link.href}
                                key={link.label}
                                onClick={() => setMobileOpen(false)}
                              >
                                {link.label}<ChevronRight />
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <Link href="/who-we-are" className={styles.mobileSimpleLink} onClick={() => setMobileOpen(false)}>
                Partners <ExternalLink />
              </Link>
              <button className={styles.mobileSimpleLink} type="button">
                <span><Globe2 /> English</span><ChevronRight />
              </button>
            </div>
            <div className={styles.mobileActions}>
              <Link href="/login" onClick={() => setMobileOpen(false)}>Log in</Link>
              <Link href="/register" onClick={() => setMobileOpen(false)}>Open account</Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function DesktopDropdown({ section }: { section: NavSection }) {
  return (
    <div className={styles.dropdown}>
      <div className={styles.dropdownLinks}>
        {section.groups.map((group) => (
          <div className={styles.dropdownGroup} key={group.heading}>
            <strong>{group.heading}</strong>
            {group.links.map((link) => (
              <Link href={link.href} key={link.label}>
                {link.label}<ChevronRight />
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.dropdownFeature}>
        <Image src={section.image} alt="" fill sizes="430px" />
        <div>
          <strong>{section.imageTitle}</strong>
          <p>{section.imageCopy}</p>
          <Link href={section.imageHref}>Learn more <ChevronRight /></Link>
        </div>
      </div>
    </div>
  );
}
