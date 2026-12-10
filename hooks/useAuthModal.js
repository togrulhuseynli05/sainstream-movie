'use client';
import { useState } from 'react';

export default function useAuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalType, setModalType] = useState('login');


  const openLogin = () => {
    setModalType('login');
    setIsOpen(true);
  };

  const openRegister = () => {
    setModalType('register');
    setIsOpen(true);
  };


  const openForgotPassword = () => {
    setModalType('forgot');
    setIsOpen(true);
  };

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