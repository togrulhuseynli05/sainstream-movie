'use client';
import { useState } from 'react';
import { AuthHeader, Field, inputClass } from './AuthModal';

// LoginModal ilə eyni email yoxlaması
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Forgot Password modalı iki mərhələdən ibarətdir:
// step 1 — email daxil etmək, step 2 — "Check your email" təsdiqi.
// Modal AuthModal-ın içində açılır, ona görə backdrop və Close düyməsi eyni işləyir.
export default function ForgotPasswordModal({ onClose, onBackToLogin }) {
  const [step, setStep] = useState(1); // 1 — email formu, 2 — təsdiq
  const [email, setEmail] = useState(''); // input-dakı mətn
  const [enteredEmail, setEnteredEmail] = useState(''); // göndərilmiş email (step 2-də göstərmək üçün)
  const [touched, setTouched] = useState(false); // input-a toxunulubmu
  const [submitted, setSubmitted] = useState(false); // düymə basılıbmı

  // Xəta hər render-də email-ə görə hesablanır
  let error;
  if (!email.trim()) {
    error = 'Email is required';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    error = 'Please enter a valid email';
  }

  // Xəta yalnız input-a toxunulanda və ya düymə basılanda görünür
  const showError = touched || submitted ? error : undefined;

  // Düymə yalnız email yazılanda aktiv olur (LoginModal ilə eyni)
  const canSubmit = email.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Xəta varsa, növbəti mərhələyə keçmirik
    if (error) return;

    setEnteredEmail(email.trim());
    setStep(2);
  };

  // "Resend" linki step 1-ə qaytarır. Email input-da qalır, xəta vəziyyəti sıfırlanır.
  const handleResend = () => {
    setTouched(false);
    setSubmitted(false);
    setStep(1);
  };

  // ----- Mərhələ 2: təsdiq ekranı -----
  if (step === 2) {
    return (
      <div>
        <AuthHeader onClose={onClose} />

        <div className="mt-8 flex flex-col items-center text-center">
          {/* Yaşıl dairədə böyük işarə. text-brand rəngi stroke="currentColor" ilə svg-yə keçir */}
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/20 text-brand">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className="mt-6 text-xl font-bold">Check your email</h2>
          <p className="mt-3 text-sm text-gray-400">
            We&apos;ve sent a password reset link to{' '}
            <strong className="text-white">{enteredEmail}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToLogin}
          className="mt-8 w-full rounded-lg bg-brand py-3 font-semibold text-white hover:brightness-110"
        >
          Back to Login
        </button>

        <p className="mt-6 text-center text-xs text-gray-400">
          Didn&apos;t receive the email?{' '}
          <button type="button" onClick={handleResend} className="font-semibold text-white">
            Resend
          </button>
        </p>
      </div>
    );
  }

  // ----- Mərhələ 1: email formu -----
  return (
    <form onSubmit={handleSubmit} noValidate>
      <AuthHeader onClose={onClose} />

      <h2 className="mt-6 text-xl font-bold">Reset your password</h2>
      <p className="mt-2 text-sm text-gray-400">
        Enter your email address and we&apos;ll send you a link to reset your password.
      </p>

      <div className="mt-6 flex flex-col gap-5">
        <Field id="forgot-email" label="Email" error={showError}>
          <input
            id="forgot-email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            className={inputClass(Boolean(showError))}
          />
        </Field>

        <button
          type="submit"
          disabled={!canSubmit}
          className={`w-full rounded-lg py-3 font-semibold transition ${
            canSubmit ? 'bg-brand text-white hover:brightness-110' : 'cursor-not-allowed bg-gray-100 text-gray-400'
          }`}
        >
          Send Reset Link
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-gray-400">
        Remember your password?{' '}
        <button type="button" onClick={onBackToLogin} className="font-semibold text-white">
          Login
        </button>
      </p>
    </form>
  );
}