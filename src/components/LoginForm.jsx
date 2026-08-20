import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, ShieldAlert, Dumbbell } from 'lucide-react';

export default function LoginForm({ onSubmit, onSwitch, error, isLoading }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    onSubmit(email, password, rememberMe);
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Form Title */}
      <div className="text-center">
        <div className="w-12 h-12 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 mx-auto flex items-center justify-center text-[#22C55E] mb-3 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
          <Dumbbell className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-3xl font-bold tracking-tight text-white mb-1">
          Welcome Back.
        </h3>
        <p className="font-sans text-xs text-white/40 uppercase tracking-widest font-semibold">
          Login to your SAI FITNESS account
        </p>
      </div>

      {/* Error alert */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-xs font-sans flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Quick Demo Bypass Login */}
      <button
        type="button"
        onClick={() => {
          setEmail('vijay@saifitness.com');
          setPassword('password123');
          onSubmit('vijay@saifitness.com', 'password123', true);
        }}
        className="w-full bg-[#22C55E]/10 hover:bg-[#22C55E]/20 border border-[#22C55E]/30 py-3 rounded-xl flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-wider text-[#22C55E] transition-all cursor-pointer font-bold"
      >
        ⚡ Quick Demo Login (Vijay)
      </button>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email Field */}
        <div className="flex flex-col gap-1.5 text-left">
          <label className="font-sans text-xs uppercase tracking-widest text-white/70 font-semibold">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. vijay@saifitness.com"
              required
              className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-colors rounded-xl placeholder:text-white/20"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1.5 text-left">
          <div className="flex justify-between items-center">
            <label className="font-sans text-xs uppercase tracking-widest text-white/70 font-semibold">
              Password
            </label>
            <button
              type="button"
              className="font-sans text-xs text-[#22C55E] hover:underline cursor-pointer"
              onClick={() => alert('Password reset: Use default password123 for demo accounts.')}
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full pl-11 pr-12 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-colors rounded-xl placeholder:text-white/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center gap-2.5 text-left mt-1">
          <input
            type="checkbox"
            id="rememberMe"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 accent-[#22C55E] cursor-pointer rounded border-white/10 bg-white/5"
          />
          <label htmlFor="rememberMe" className="font-sans text-xs text-white/60 select-none cursor-pointer">
            Remember my credentials
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#22C55E] hover:bg-[#16A34A] text-black font-bold w-full py-3.5 uppercase text-xs tracking-widest rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center justify-center mt-3 cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
        >
          {isLoading ? 'Authenticating...' : 'Login to Account'}
        </button>
      </form>

      {/* Footer Switch */}
      <p className="font-sans text-xs text-white/50 text-center">
        Don't have an account?{' '}
        <button onClick={onSwitch} className="text-[#22C55E] hover:underline font-bold cursor-pointer">
          Sign up now
        </button>
      </p>
    </div>
  );
}
