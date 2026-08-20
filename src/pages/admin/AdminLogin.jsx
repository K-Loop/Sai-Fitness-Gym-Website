import React, { useState } from 'react';
import { Dumbbell, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminLogin({ onAuthSuccess }) {
  const [email, setEmail] = useState('admin@saifitness.com');
  const [password, setPassword] = useState('admin123');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const res = await adminApiService.adminLogin(email, password);
      setIsLoading(false);
      onAuthSuccess(res.admin);
    } catch (err) {
      setIsLoading(false);
      setErrorMsg(err.message || 'Invalid administrative credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center p-4 relative overflow-hidden text-left font-sans selection:bg-[#22C55E] selection:text-black">
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#22C55E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-[#111111] border border-white/10 rounded-2xl p-8 shadow-2xl relative z-10 animate-fade-in">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 border border-[#22C55E]/40 bg-[#22C55E]/10 rounded-2xl flex items-center justify-center text-[#22C55E] mb-4 shadow-[0_0_20px_rgba(34,197,94,0.15)]">
            <Dumbbell className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold tracking-[0.15em] text-white uppercase">SAI FITNESS STUDIO</h1>
          <span className="text-[10px] tracking-[0.3em] text-[#22C55E] font-bold uppercase mt-1">ADMIN ERP SYSTEM</span>
        </div>

        {/* Demo Credentials Alert */}
        <div className="bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-xl p-3 mb-6 text-center">
          <span className="text-[11px] text-white/50 block font-medium">Demo Access Credentials</span>
          <span className="text-xs font-mono text-[#22C55E] font-bold">admin@saifitness.com / admin123</span>
        </div>

        {/* Error Message */}
        {errorMsg && (
          <div className="bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-xl p-3 mb-6 text-center text-xs text-[#EF4444] font-medium">
            {errorMsg}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@saifitness.com"
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none text-xs text-white rounded-xl transition-colors placeholder:text-white/20"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/40 block mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none text-xs text-white rounded-xl transition-colors placeholder:text-white/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-[#22C55E] hover:bg-[#16A34A] text-black font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(34,197,94,0.2)] cursor-pointer flex items-center justify-center gap-2 mt-6"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                Access Admin ERP <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-center gap-2 text-[10px] text-white/30">
          <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
          <span>Encrypted Administrator Command Interface</span>
        </div>

      </div>
    </div>
  );
}
