import React, { useState, useEffect } from 'react';
import { RefreshCw, Search, Eye, AlertTriangle, Clock, Calendar } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminRenewals() {
  const [renewals, setRenewals] = useState([]);
  const [subs, setSubs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminApiService.fetchRenewals(), adminApiService.fetchSubscriptions()]).then(([r, s]) => {
      setRenewals(r);
      setSubs(s);
      setIsLoading(false);
    });
  }, []);

  const expiringToday = subs.filter(s => s.status === 'Expiring').length;
  const expiringWeek = subs.filter(s => s.status === 'Expiring' || s.status === 'Active').length;
  const expired = subs.filter(s => s.status === 'Expired').length;

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" /></div>;
  }

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      <div className="pb-5 border-b border-white/5">
        <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Renewals</h2>
        <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">Membership renewal management</p>
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#111111] border border-[#F97316]/20 rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#F97316]/10 flex items-center justify-center"><Clock className="w-5 h-5 text-[#F97316]" /></div>
          <div>
            <span className="font-sans text-2xl font-bold text-white">{expiringToday}</span>
            <span className="font-sans text-[10px] text-[#F97316] uppercase tracking-wider font-bold block">Expiring Soon</span>
          </div>
        </div>
        <div className="bg-[#111111] border border-[#EF4444]/20 rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#EF4444]/10 flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-[#EF4444]" /></div>
          <div>
            <span className="font-sans text-2xl font-bold text-white">{expired}</span>
            <span className="font-sans text-[10px] text-[#EF4444] uppercase tracking-wider font-bold block">Already Expired</span>
          </div>
        </div>
        <div className="bg-[#111111] border border-[#22C55E]/20 rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#22C55E]/10 flex items-center justify-center"><RefreshCw className="w-5 h-5 text-[#22C55E]" /></div>
          <div>
            <span className="font-sans text-2xl font-bold text-white">{renewals.length}</span>
            <span className="font-sans text-[10px] text-[#22C55E] uppercase tracking-wider font-bold block">Total Renewals</span>
          </div>
        </div>
      </div>

      {/* Expiring Members Quick List */}
      <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
        <h3 className="font-sans text-sm font-bold text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#F97316]" /> Members Needing Renewal
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {subs.filter(s => s.status === 'Expiring' || s.status === 'Expired').map((sub, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-white/[0.03] rounded-lg p-3">
              <div className="w-8 h-8 rounded-full bg-[#F97316]/10 flex items-center justify-center text-[#F97316] font-bold text-[10px]">
                {sub.member.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-grow">
                <span className="font-sans text-xs font-semibold text-white">{sub.member}</span>
                <span className="font-sans text-[10px] text-white/20 block">{sub.plan} · Expires {sub.expiryDate}</span>
              </div>
              <span className={`text-[10px] font-bold ${sub.status === 'Expired' ? 'text-[#EF4444]' : 'text-[#F97316]'}`}>{sub.status}</span>
            </div>
          ))}
          {subs.filter(s => s.status === 'Expiring' || s.status === 'Expired').length === 0 && (
            <span className="font-sans text-xs text-white/20">All memberships are active.</span>
          )}
        </div>
      </div>

      {/* Renewal History */}
      <div className="bg-[#111111] border border-white/5 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="font-sans text-sm font-bold text-white">Renewal History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Member', 'Old Plan', 'New Plan', 'Prev. Expiry', 'New Expiry', 'Amount', 'Date'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {renewals.map((r, idx) => (
                <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3.5 font-sans text-xs text-white/70 font-semibold">{r.member}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/30 line-through">{r.oldPlan}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-[#22C55E] font-medium">{r.newPlan}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/20">{r.previousExpiry}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/40">{r.newExpiry}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white font-bold">₹{r.amount}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/30">{r.renewalDate}</td>
                </tr>
              ))}
              {renewals.length === 0 && (
                <tr><td colSpan="7" className="px-5 py-12 text-center font-sans text-xs text-white/20">No renewal records.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
