'use client';
import { useState } from 'react';
import PasswordInput from './PasswordInput';
import { AuthHeader, Field, inputClass, noop } from './AuthModal';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginModal({ onClose, onSwitch }) {
  const [values, setValues] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({}); // hansı sahəyə toxunulub
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');

  const update = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const touch = (name) => setTouched((t) => ({ ...t, [name]: true }));


  const errors = {};
  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Please enter a valid email';
  if (!values.password) errors.password = 'Password is required';

  const showError = (name) => ((touched[name] || submitted) ? errors[name] : undefined);

  const canSubmit = values.email.trim() !== '' && values.password !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) {
      setMessage('Demo rejimdir: form düzgündür, real giriş hələ qoşulmayıb.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <AuthHeader subtitle="Login to your account" onClose={onClose} />

      <div className="mt-6 flex flex-col gap-5">
        <Field id="login-email" label="Email" error={showError('email')}>
          <input
            id="login-email"
            type="email"
            placeholder="Email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            onBlur={() => touch('email')}
            className={inputClass(showError('email'))}
          />
        </Field>

        <Field id="login-password" label="Password" error={showError('password')}>
          <PasswordInput
            id="login-password"
            placeholder="Password"
            value={values.password}
            onChange={(e) => update('password', e.target.value)}
            onBlur={() => touch('password')}
            hasError={Boolean(showError('password'))}
          />
        </Field>

        <div className="text-center">
          <a href="#" onClick={noop} className="text-sm font-semibold">
            Forgot Password
          </a>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className={`w-full rounded-lg py-3 font-semibold transition ${
            canSubmit ? 'bg-brand text-white hover:brightness-110' : 'cursor-not-allowed bg-gray-100 text-gray-400'
          }`}
        >
          Login
        </button>
      </div>

      {message && <p className="mt-4 text-center text-sm text-brand">{message}</p>}

      <p className="mt-6 text-center text-xs text-gray-400">
        Don&apos;t have an account?{' '}
        <button type="button" onClick={onSwitch} className="font-semibold text-white">
          Sign up
        </button>
      </p>
    </form>
  );
}