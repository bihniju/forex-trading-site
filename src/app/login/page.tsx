'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import AuthShell from '@/components/auth/AuthShell';
import styles from '@/components/auth/Auth.module.css';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Your markets are waiting"
      copy="Log in to manage your accounts, move funds, and continue trading global markets."
    >
      <div className={styles.formHeading}>
        <span>Log in</span>
        <h1>Welcome back</h1>
        <p>Enter your details to access your TradeCircle account.</p>
      </div>

      <SocialButtons action="Log in" />

      <div className={styles.divider}><span>or continue with email</span></div>

      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <label>
          <span>Email address</span>
          <div className={styles.inputWrap}>
            <Mail />
            <input type="email" placeholder="name@example.com" autoComplete="email" required />
          </div>
        </label>

        <label>
          <span>Password</span>
          <div className={styles.inputWrap}>
            <LockKeyhole />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label="Toggle password visibility">
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
        </label>

        <div className={styles.formOptions}>
          <label className={styles.checkbox}>
            <input type="checkbox" />
            <span><Check /></span>
            Remember me
          </label>
          <Link href="/help-centre">Forgot password?</Link>
        </div>

        <button className={styles.submitButton} type="submit">
          Log in <ArrowRight />
        </button>
      </form>

      <p className={styles.switchPrompt}>
        New to TradeCircle? <Link href="/register">Create an account</Link>
      </p>
    </AuthShell>
  );
}

function SocialButtons({ action }: { action: string }) {
  return (
    <div className={styles.socialGrid}>
      <button type="button"><b>G</b>{action} with Google</button>
      <button type="button"><b>A</b>{action} with Apple</button>
    </div>
  );
}
