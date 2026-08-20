import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Lock, ShieldAlert, Dumbbell, Phone } from 'lucide-react';

export default function SignupForm({ onSubmit, onSwitch, error, isLoading }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    if (!agreeTerms) {
      alert('You must agree to the Terms & Conditions to register.');
      return;
    }
    onSubmit(name, email, password, phone);
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Form Title */}
      <div className="text-center">
        <div className="w-12 h-12 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 mx-auto flex items-center justify-center text-[#22C55E] mb-3 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
          <Dumbbell className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-3xl font-bold tracking-tight text-white mb-1">
          Create Account
        </h3>
        <p className="font-sans text-xs text-white/40 uppercase tracking-widest font-semibold">
          Join SAI FITNESS STUDIO today
        </p>
      </div>

      {/* Error alert */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-xs font-sans flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Name Field */}
        <div className="flex flex-col gap-1.5 text-left">
          <label className="font-sans text-xs uppercase tracking-widest text-white/70 font-semibold">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Vijay Kumar"
              required
              className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-colors rounded-xl placeholder:text-white/20"
            />
          </div>
        </div>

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

        {/* Phone Field */}
        <div className="flex flex-col gap-1.5 text-left">
          <label className="font-sans text-xs uppercase tracking-widest text-white/70 font-semibold">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 98765 43210"
              className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-colors rounded-xl placeholder:text-white/20"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1.5 text-left">
          <label className="font-sans text-xs uppercase tracking-widest text-white/70 font-semibold">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters"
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

        {/* Terms agreement */}
        <div className="flex items-start gap-2.5 text-left mt-1">
          <input
            type="checkbox"
            id="agreeTerms"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            required
            className="w-4 h-4 accent-[#22C55E] cursor-pointer rounded border-white/10 bg-white/5 mt-0.5"
          />
          <label htmlFor="agreeTerms" className="font-sans text-xs text-white/60 select-none cursor-pointer leading-normal">
            I agree to the <span className="text-[#22C55E] hover:underline font-semibold">Terms & Conditions</span> of SAI FITNESS STUDIO.
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#22C55E] hover:bg-[#16A34A] text-black font-bold w-full py-3.5 uppercase text-xs tracking-widest rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center justify-center mt-3 cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
        >
          {isLoading ? 'Creating Account...' : 'Create Member Account'}
        </button>
      </form>

      {/* Footer Switch */}
      <p className="font-sans text-xs text-white/50 text-center">
        Already have an account?{' '}
        <button onClick={onSwitch} className="text-[#22C55E] hover:underline font-bold cursor-pointer">
          Login now
        </button>
      </p>
    </div>
  );
}
