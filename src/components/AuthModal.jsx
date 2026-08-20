import React, { useState, useEffect } from 'react';
import { X, ShieldAlert, Dumbbell } from 'lucide-react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import { apiService } from '../services/api';

export default function AuthModal({ isOpen, initialType, message, onClose, onAuthSuccess }) {
  const [authType, setAuthType] = useState('login'); // 'login' | 'signup'
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initialType) {
      setAuthType(initialType);
    }
    setError('');
  }, [initialType, isOpen]);

  if (!isOpen) return null;

  const handleLoginSubmit = async (email, password, rememberMe) => {
    setError('');
    setIsLoading(true);
    try {
      const data = await apiService.login(email, password);
      onAuthSuccess(data.user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupSubmit = async (name, email, password, phone) => {
    setError('');
    setIsLoading(true);
    try {
      await apiService.signup(name, email, password, phone);
      // Auto-login after signup for convenience
      const data = await apiService.login(email, password);
      onAuthSuccess(data.user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-all duration-300">
      {/* Modal Card wrapper */}
      <div 
        className="relative bg-[#111111] border border-[#22C55E]/30 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)] p-8 max-w-md w-full animate-fade-in overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Guard warning banner */}
        {message && (
          <div className="mb-6 bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] rounded-xl p-3.5 text-xs font-sans flex items-start gap-2.5">
            <ShieldAlert className="w-4.5 h-4.5 shrink-0 mt-0.5" />
            <span className="leading-relaxed font-semibold">{message}</span>
          </div>
        )}

        {/* Render Form */}
        {authType === 'login' ? (
          <LoginForm
            onSubmit={handleLoginSubmit}
            onSwitch={() => {
              setAuthType('signup');
              setError('');
            }}
            error={error}
            isLoading={isLoading}
          />
        ) : (
          <SignupForm
            onSubmit={handleSignupSubmit}
            onSwitch={() => {
              setAuthType('login');
              setError('');
            }}
            error={error}
            isLoading={isLoading}
          />
        )}
      </div>
    </div>
  );
}
