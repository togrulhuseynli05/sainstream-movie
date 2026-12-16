'use client';
import { useState } from 'react';
import PasswordInput from './PasswordInput';
import { AuthHeader, Field, inputClass, noop } from './AuthModal';
import useAuth from '../../hooks/useAuth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterModal({ onClose, onSwitch }) {
  const { register } = useAuth(); // Firebase qeydiyyat 
  const [values, setValues] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const update = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const touch = (name) => setTouched((t) => ({ ...t, [name]: true }));


  const errors = {};
  const username = values.username.trim();
  if (!username) errors.username = 'Username is required';
  else if (username.length < 3) errors.username = 'Username must be at least 3 characters';

  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Please enter a valid email';

  if (!values.password) errors.password = 'Password is required';
  else if (values.password.length < 8) errors.password = 'Password must be at least 8 characters';

  if (!values.confirmPassword) errors.confirmPassword = 'Please confirm your password';
  else if (values.confirmPassword !== values.password) errors.confirmPassword = 'Passwords do not match';

  if (!values.agree) errors.agree = 'You must agree to the terms';

  const showError = (name) => (touched[name] || submitted ? errors[name] : undefined);

  const canSubmit =
    username !== '' &&
    values.email.trim() !== '' &&
    values.password !== '' &&
    values.confirmPassword !== '' &&
    values.agree &&
    !submitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError('');

    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      await register(username, values.email.trim(), values.password);
      onClose(); 
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <AuthHeader subtitle="Register to enjoy the features" onClose={onClose} />

      <div className="mt-6 flex flex-col gap-4">
        <Field id="reg-username" label="Username" error={showError('username')}>
          <input
            id="reg-username"
            type="text"
            placeholder="Username"
            value={values.username}
            onChange={(e) => update('username', e.target.value)}
            onBlur={() => touch('username')}
            className={inputClass(Boolean(showError('username')))}
          />
        </Field>

        <Field id="reg-email" label="Email" error={showError('email')}>
          <input
            id="reg-email"
            type="email"
            placeholder="Email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            onBlur={() => touch('email')}
            className={inputClass(Boolean(showError('email')))}
          />
        </Field>

        <Field id="reg-password" label="Password" error={showError('password')}>
          <PasswordInput
            id="reg-password"
            placeholder="Password"
            value={values.password}
            onChange={(e) => update('password', e.target.value)}
            onBlur={() => touch('password')}
            hasError={Boolean(showError('password'))}
          />
        </Field>

        <Field id="reg-confirm" label="Password" error={showError('confirmPassword')}>
          <PasswordInput
            id="reg-confirm"
            placeholder="Confirm password"
            value={values.confirmPassword}
            onChange={(e) => update('confirmPassword', e.target.value)}
            onBlur={() => touch('confirmPassword')}
            hasError={Boolean(showError('confirmPassword'))}
          />
        </Field>


        <div>
          <div className="flex items-start gap-3">
            <button
              type="button"
              role="checkbox"
              aria-checked={values.agree}
              aria-label="Şərtlərlə razıyam"
              onClick={() => {
                update('agree', !values.agree);
                touch('agree');
              }}
              className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border ${
                values.agree ? 'border-brand bg-brand' : 'border-zinc-500'
              }`}
            >
              {values.agree && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>

            <p className="text-sm text-gray-300">
              I agree to our{' '}
              <a href="#" onClick={noop} className="font-semibold text-white">
                Privacy Policy
              </a>{' '}
              and{' '}
              <a href="#" onClick={noop} className="font-semibold text-white">
                Term &amp; Conditions
              </a>
            </p>
          </div>
          {showError('agree') && <p className="mt-1 text-xs text-red-500">{showError('agree')}</p>}
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className={`w-full rounded-lg py-3 font-semibold transition ${
            canSubmit ? 'bg-brand text-white hover:brightness-110' : 'cursor-not-allowed bg-gray-100 text-gray-400'
          }`}
        >
          {submitting ? 'Creating account...' : 'Continue'}
        </button>
      </div>

      {serverError && <p className="mt-4 text-center text-sm text-red-500">{serverError}</p>}

      <p className="mt-6 text-center text-xs text-gray-400">
        Already have an account?{' '}
        <button type="button" onClick={onSwitch} className="font-semibold text-white">
          Login
        </button>
      </p>
    </form>
  );
}