'use client';
import { useEffect, useState } from 'react';
import useAuthModal from '../../hooks/useAuthModal';
import AuthModal from '../auth/AuthModal';
import LoginModal from '../auth/LoginModal';
import RegisterModal from '../auth/RegisterModal';
import ForgotPasswordModal from '../auth/ForgotPasswordModal';

const links = ['Home', 'Discover', 'Movie Release', 'Forum', 'About'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false); // aşağı sürüşəndə true
  const [menuOpen, setMenuOpen] = useState(false); // mobil menyu
  const [active, setActive] = useState('Home');
  const auth = useAuthModal(); // Login / Register / Forgot modalının vəziyyəti

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
          <button className="btn btn-outline" onClick={auth.openRegister}>Sign up</button>
          <button className="btn btn-primary" onClick={auth.openLogin}>Login</button>
          <button className="burger" aria-label="Menyunu aç" onClick={() => setMenuOpen((v) => !v)}>
            ☰
          </button>
        </div>
      </header>

      <AuthModal isOpen={auth.isOpen} onClose={auth.closeModal}>
        {auth.modalType === 'login' && (
          <LoginModal
            onClose={auth.closeModal}
            onSwitch={auth.switchToRegister}
            onForgotPassword={auth.switchToForgotPassword}
          />
        )}

        {auth.modalType === 'register' && (
          <RegisterModal onClose={auth.closeModal} onSwitch={auth.switchToLogin} />
        )}

        {auth.modalType === 'forgot' && (
          <ForgotPasswordModal onClose={auth.closeModal} onBackToLogin={auth.switchToLogin} />
        )}
      </AuthModal>
    </>
  );
}