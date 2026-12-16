'use client';
import { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../lib/firebase';

export function getAuthErrorMessage(code) {
  switch (code) {
    case 'auth/user-not-found':
      return 'No account found with this email';
    case 'auth/wrong-password':
      return 'Incorrect password';
    case 'auth/invalid-credential':
      return 'Email or password is incorrect';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists';
    case 'auth/weak-password':
      return 'Password is too weak';
    case 'auth/invalid-email':
      return 'Please enter a valid email';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection';
    default:
      return 'Something went wrong. Please try again';
  }
}

export default function useAuth() {
  const [user, setUser] = useState(null); // cari istifadəçi, yoxdursa null
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);


  const run = async (action) => {
    setError(null);
    try {
      return await action();
    } catch (err) {
      const message = getAuthErrorMessage(err.code);
      setError(message);
      throw new Error(message);
    }
  };

  const register = (username, email, password) =>
    run(async () => {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName: username });
      return credential.user;
    });

  const login = (email, password) =>
    run(async () => {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      return credential.user;
    });

  const logout = () => run(() => signOut(auth));

  const resetPassword = (email) => run(() => sendPasswordResetEmail(auth, email));

  return { user, loading, error, register, login, logout, resetPassword };
}