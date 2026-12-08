'use client';
import { useEffect } from 'react';

export default function AuthModal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Yalnız boş fona klik olanda bağlanır. Kartın içinə klik bağlamır.
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm sm:flex sm:items-center sm:justify-center sm:p-4"
    >
      <div className="h-full w-full overflow-y-auto bg-surface px-5 py-8 sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-2xl sm:border sm:border-zinc-800 sm:px-8">
        {children}
      </div>
    </div>
  );
}

export function AuthHeader({ subtitle, onClose }) {
  return (
    <div className="relative flex flex-col items-center sm:items-start">
      <button
        type="button"
        onClick={onClose}
        aria-label="Geri"
        className="absolute left-0 top-0 text-2xl sm:hidden"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={onClose}
        className="absolute right-0 top-0 hidden rounded-lg border border-zinc-600 px-4 py-2 text-sm font-semibold sm:block"
      >
        Close
      </button>

      <span className="logo">
        <span className="logo-mark">SS</span> SaintStream
      </span>
      {subtitle && <p className="mt-1 text-xs text-gray-400">{subtitle}</p>}
    </div>
  );
}

export function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function inputClass(hasError) {
  return `w-full rounded-lg border bg-black px-4 py-3 text-sm text-white outline-none placeholder-zinc-600 focus:border-zinc-300 ${
    hasError ? 'border-red-500' : 'border-zinc-700'
  }`;
}

export const noop = (e) => e.preventDefault();