'use client';
import { useState } from 'react';
import { AuthHeader, Field, inputClass } from './AuthModal';
import useAuth from '../../hooks/useAuth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordModal({ onClose, onBackToLogin }) {
  const { resetPassword } = useAuth(); // Firebase 
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState(''); // input
  const [enteredEmail, setEnteredEmail] = useState(''); 
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  let error;
  if (!email.trim()) error = 'Email is required';
  else if (!EMAIL_PATTERN.test(email.trim())) error = 'Please enter a valid email';

  const showError = touched || submitted ? error : undefined;
  const canSubmit = email.trim() !== '' && !submitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError('');

    if (error) return;

    setSubmitting(true);
    try {
      await resetPassword(email.trim());
      setEnteredEmail(email.trim());
      setStep(2);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };


  const handleResend = () => {
    setTouched(false);
    setSubmitted(false);
    setServerError('');
    setStep(1);
  };


  if (step === 2) {
    return (
      <div>
        <AuthHeader onClose={onClose} />

        <div className="mt-8 flex flex-col items-center text-center">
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
          {submitting ? 'Sending...' : 'Send Reset Link'}
        </button>
      </div>

      {serverError && <p className="mt-4 text-center text-sm text-red-500">{serverError}</p>}

      <p className="mt-6 text-center text-xs text-gray-400">
        Remember your password?{' '}
        <button type="button" onClick={onBackToLogin} className="font-semibold text-white">
          Login
        </button>
      </p>
    </form>
  );
}