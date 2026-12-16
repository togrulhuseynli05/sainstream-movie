'use client';
import { useEffect, useState } from 'react';
import useAuthModal from '../../hooks/useAuthModal';
import useAuth from '../../hooks/useAuth';
import AuthModal from '../auth/AuthModal';
import LoginModal from '../auth/LoginModal';
import RegisterModal from '../auth/RegisterModal';
import ForgotPasswordModal from '../auth/ForgotPasswordModal';

const links = ['Home', 'Discover', 'Movie Release', 'Forum', 'About'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false); 
  const [menuOpen, setMenuOpen] = useState(false); // mobil menyu
  const [active, setActive] = useState('Home');
  const [userMenuOpen, setUserMenuOpen] = useState(false); 
  const authModal = useAuthModal();
  const { user, loading, logout } = useAuth(); 

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const initial = (user?.displayName || user?.email || '?').charAt(0).toUpperCase();

  const handleLogout = async () => {
    setUserMenuOpen(false);
    try {
      await logout();
    } catch {

    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <a href="/" className="logo">
          <span className="logo-mark">SS</span> SaintStream
        </a>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className={`nav-link ${active === l ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setActive(l);
                setMenuOpen(false);
              }}
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" aria-label="Axtarış">⌕</button>

          {loading && (
            <span
              aria-label="Yüklənir"
              className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-zinc-600 border-t-brand"
            />
          )}

          {!loading && user && (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen((v) => !v)}
                aria-label="Hesab menyusu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-white"
              >
                {initial}
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-12 w-52 rounded-lg border border-zinc-800 bg-surface p-3 shadow-xl">
                  <p className="truncate text-sm font-semibold">{user.displayName || user.email}</p>
                  <button
                    onClick={handleLogout}
                    className="mt-3 w-full rounded-md border border-zinc-600 py-2 text-sm font-semibold hover:bg-white/10"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {!loading && !user && (
            <>
              <button
                onClick={authModal.openLogin}
                aria-label="Daxil ol"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-600 text-lg"
              >
                👤
              </button>
              <button className="btn btn-outline" onClick={authModal.openRegister}>Sign up</button>
              <button className="btn btn-primary" onClick={authModal.openLogin}>Login</button>
            </>
          )}

          <button className="burger" aria-label="Menyunu aç" onClick={() => setMenuOpen((v) => !v)}>
            ☰
          </button>
        </div>
      </header>

      <AuthModal isOpen={authModal.isOpen} onClose={authModal.closeModal}>
        {authModal.modalType === 'login' && (
          <LoginModal
            onClose={authModal.closeModal}
            onSwitch={authModal.switchToRegister}
            onForgotPassword={authModal.switchToForgotPassword}
          />
        )}

        {authModal.modalType === 'register' && (
          <RegisterModal onClose={authModal.closeModal} onSwitch={authModal.switchToLogin} />
        )}

        {authModal.modalType === 'forgot' && (
          <ForgotPasswordModal onClose={authModal.closeModal} onBackToLogin={authModal.switchToLogin} />
        )}
      </AuthModal>
    </>
  );
}