'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import AuthShell from '@/components/auth/AuthShell';
import styles from '@/components/auth/Auth.module.css';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const passwordChecks = useMemo(() => [
    { label: '8 or more characters', passed: password.length >= 8 },
    { label: 'Uppercase and lowercase letters', passed: /[a-z]/.test(password) && /[A-Z]/.test(password) },
    { label: 'At least one number', passed: /\d/.test(password) },
  ], [password]);

  return (
    <AuthShell
      eyebrow="Start trading"
      title="One account. Every opportunity."
      copy="Create your account in minutes and practise with virtual funds before you trade live."
    >
      <div className={styles.formHeading}>
        <span>Open account</span>
        <h1>Create your account</h1>
        <p>Join millions of traders with secure access to global markets.</p>
      </div>

      <div className={styles.socialGrid}>
        <button type="button"><b>G</b>Sign up with Google</button>
        <button type="button"><b>A</b>Sign up with Apple</button>
      </div>

      <div className={styles.divider}><span>or sign up with email</span></div>

      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <label>
          <span>Country of residence</span>
          <div className={`${styles.inputWrap} ${styles.selectWrap}`}>
            <select defaultValue="" required>
              <option value="" disabled>Select your country</option>
              <option>Nigeria</option>
              <option>South Africa</option>
              <option>United Kingdom</option>
              <option>United States</option>
              <option>United Arab Emirates</option>
              <option>Other</option>
            </select>
            <ChevronDown />
          </div>
        </label>

        <label>
          <span>Email address</span>
          <div className={styles.inputWrap}>
            <Mail />
            <input type="email" placeholder="name@example.com" autoComplete="email" required />
          </div>
        </label>

        <label>
          <span>Create password</span>
          <div className={styles.inputWrap}>
            <LockKeyhole />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label="Toggle password visibility">
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
        </label>

        <div className={styles.passwordChecks}>
          {passwordChecks.map((check) => (
            <span className={check.passed ? styles.checkPassed : ''} key={check.label}>
              <Check />{check.label}
            </span>
          ))}
        </div>

        <label className={styles.checkbox}>
          <input type="checkbox" required />
          <span><Check /></span>
          <small>
            I agree to the <Link href="/terms-and-conditions">Terms and Conditions</Link>,{' '}
            <Link href="/privacy-policy">Privacy Policy</Link>, and <Link href="/terms-and-conditions/risk-disclosure">Risk Disclosure</Link>.
          </small>
        </label>

        <button className={styles.submitButton} type="submit">
          Create account <ArrowRight />
        </button>
      </form>

      <p className={styles.switchPrompt}>
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </AuthShell>
  );
}
