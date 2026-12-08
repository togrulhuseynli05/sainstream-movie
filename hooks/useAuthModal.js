'use client';
import { useState } from 'react';

// Modal vəziyyəti:
// isOpen — modal açıqdırmı
// modalType — 'login', 'register' və ya 'forgot'
export default function useAuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalType, setModalType] = useState('login');

  // Modalı açanda həm tipi təyin edirik, həm də isOpen-i true edirik
  const openLogin = () => {
    setModalType('login');
    setIsOpen(true);
  };

  const openRegister = () => {
    setModalType('register');
    setIsOpen(true);
  };

  // Modalı kənardan birbaşa Forgot Password ilə açmaq üçün
  const openForgotPassword = () => {
    setModalType('forgot');
    setIsOpen(true);
  };

  // Modal açıq qalır, yalnız tip dəyişir (məsələn Login-dən Register-ə keçid)
  const closeModal = () => setIsOpen(false);
  const switchToLogin = () => setModalType('login');
  const switchToRegister = () => setModalType('register');
  const switchToForgotPassword = () => setModalType('forgot');

  return {
    isOpen,
    modalType,
    openLogin,
    openRegister,
    openForgotPassword,
    closeModal,
    switchToLogin,
    switchToRegister,
    switchToForgotPassword,
  };
}