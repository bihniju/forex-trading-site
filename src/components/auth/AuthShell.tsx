import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, Headphones, ShieldCheck } from 'lucide-react';
import styles from './Auth.module.css';

export default function AuthShell({
  children,
  eyebrow,
  title,
  copy,
}: {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <main className={styles.authPage}>
      <section className={styles.visualPanel}>
        <Image src="/images/hero-bg.webp" alt="" fill priority sizes="(max-width: 900px) 0px, 50vw" />
        <div className={styles.visualShade} />
        <Link href="/" className={styles.visualLogo}>tradecircle</Link>
        <div className={styles.visualCopy}>
          <span>{eyebrow}</span>
          <h2>{title}</h2>
          <p>{copy}</p>
          <div className={styles.featureList}>
            <div><ShieldCheck /><span><b>Secure by design</b>Protected accounts and encrypted access.</span></div>
            <div><BadgeCheck /><span><b>25+ years of experience</b>A platform built around trader confidence.</span></div>
            <div><Headphones /><span><b>Support whenever needed</b>Get help around the clock.</span></div>
          </div>
        </div>
        <div className={styles.visualFoot}>Trading involves risk. Only trade with money you can afford to lose.</div>
      </section>

      <section className={styles.formPanel}>
        <div className={styles.mobileTop}>
          <Link href="/" className={styles.mobileLogo}>tradecircle</Link>
          <Link href="/" aria-label="Back to homepage"><ArrowLeft /></Link>
        </div>
        <div className={styles.formCard}>{children}</div>
        <p className={styles.formFoot}>TradeCircle uses secure encryption to protect your information.</p>
      </section>
    </main>
  );
}
