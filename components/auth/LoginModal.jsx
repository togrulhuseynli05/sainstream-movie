'use client';
import { useState } from 'react';
import PasswordInput from './PasswordInput';
import { AuthHeader, Field, inputClass } from './AuthModal';
import useAuth from '../../hooks/useAuth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginModal({ onClose, onSwitch, onForgotPassword }) {
  const { login } = useAuth(); // Firebase 
  const [values, setValues] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({}); 
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false); // Firebase cavabı 
  const [serverError, setServerError] = useState(''); // Firebase xəta mesajı

  const update = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const touch = (name) => setTouched((t) => ({ ...t, [name]: true }));


  const errors = {};
  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Please enter a valid email';
  if (!values.password) errors.password = 'Password is required';

  const showError = (name) => (touched[name] || submitted ? errors[name] : undefined);

  const canSubmit = values.email.trim() !== '' && values.password !== '' && !submitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError('');


    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      await login(values.email.trim(), values.password);
      onClose(); 
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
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
            className={inputClass(Boolean(showError('email')))}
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
          {/* type="button": düymə formu göndərmir */}
          <button type="button" onClick={onForgotPassword} className="text-sm font-semibold">
            Forgot Password
          </button>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className={`w-full rounded-lg py-3 font-semibold transition ${
            canSubmit ? 'bg-brand text-white hover:brightness-110' : 'cursor-not-allowed bg-gray-100 text-gray-400'
          }`}
        >
          {submitting ? 'Logging in...' : 'Login'}
        </button>
      </div>

      {serverError && <p className="mt-4 text-center text-sm text-red-500">{serverError}</p>}

      <p className="mt-6 text-center text-xs text-gray-400">
        Don&apos;t have an account?{' '}
        <button type="button" onClick={onSwitch} className="font-semibold text-white">
          Sign up
        </button>
      </p>
    </form>
  );
}