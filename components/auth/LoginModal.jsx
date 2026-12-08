'use client';
import { useState } from 'react';
import PasswordInput from './PasswordInput';
import { AuthHeader, Field, inputClass } from './AuthModal';

// Sadə email yoxlaması: @ və nöqtə olmalıdır (məsələn ali@mail.com)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// onForgotPassword: "Forgot Password" klik ediləndə çağırılır (Forgot modalına keçid)
export default function LoginModal({ onClose, onSwitch, onForgotPassword }) {
  const [values, setValues] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({}); // hansı sahəyə toxunulub
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');

  const update = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const touch = (name) => setTouched((t) => ({ ...t, [name]: true }));

  // Xətalar hər render-də dəyərlərə görə hesablanır
  const errors = {};
  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Please enter a valid email';
  if (!values.password) errors.password = 'Password is required';

  // Xəta yalnız sahəyə toxunulanda və ya forma göndəriləndə görünür
  const showError = (name) => (touched[name] || submitted ? errors[name] : undefined);

  // Düymə yalnız hər iki sahə doldurulanda aktiv olur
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
          {/* type="button" vacibdir: düymə formu göndərməsin */}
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