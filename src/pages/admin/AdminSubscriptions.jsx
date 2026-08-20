import React, { useState, useEffect } from 'react';
import { ClipboardList, Search, Eye } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminSubscriptions() {
  const [subs, setSubs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    adminApiService.fetchSubscriptions().then(data => { setSubs(data); setIsLoading(false); });
  }, []);

  const filtered = subs.filter(s => {
    const matchSearch = !searchQuery || s.member.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || s.status.toLowerCase() === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const statusColors = {
    Active: { bg: 'bg-[#22C55E]/10', text: 'text-[#22C55E]', dot: 'bg-[#22C55E]' },
    Expiring: { bg: 'bg-[#F97316]/10', text: 'text-[#F97316]', dot: 'bg-[#F97316]' },
    Expired: { bg: 'bg-[#EF4444]/10', text: 'text-[#EF4444]', dot: 'bg-[#EF4444]' },
    Cancelled: { bg: 'bg-white/5', text: 'text-white/30', dot: 'bg-white/30' }
  };

  const active = subs.filter(s => s.status === 'Active').length;
  const expiring = subs.filter(s => s.status === 'Expiring').length;
  const expired = subs.filter(s => s.status === 'Expired').length;

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" /></div>;
  }

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      <div className="pb-5 border-b border-white/5">
        <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Subscriptions</h2>
        <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">Member subscription management</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Active', value: active, color: '#22C55E' },
          { label: 'Expiring', value: expiring, color: '#F97316' },
          { label: 'Expired', value: expired, color: '#EF4444' }
        ].map((k, i) => (
          <div key={i} className="bg-[#111111] border border-white/5 rounded-xl p-4 text-center">
            <span className="font-sans text-2xl font-bold text-white">{k.value}</span>
            <span className="font-sans text-[10px] uppercase tracking-wider font-bold block mt-1" style={{ color: k.color }}>{k.label}</span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search subscriptions..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#111111] border border-white/5 focus:border-[#22C55E]/50 outline-none font-sans text-xs text-white rounded-lg placeholder:text-white/20" />
        </div>
        <div className="flex gap-2">
          {['all', 'active', 'expiring', 'expired'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer transition-colors ${statusFilter === s ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30' : 'bg-[#111111] text-white/30 border border-white/5 hover:text-white/60'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#111111] border border-white/5 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Member', 'Plan', 'Start', 'Expiry', 'Amount', 'Payment', 'Status'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub, idx) => {
                const sc = statusColors[sub.status] || statusColors.Active;
                return (
                  <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 font-bold text-[10px]">
                          {sub.member.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <span className="font-sans text-xs font-semibold text-white">{sub.member}</span>
                          <span className="font-sans text-[10px] text-white/20 block">{sub.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-sans text-xs text-white/50">{sub.plan}</td>
                    <td className="px-5 py-3.5 font-sans text-xs text-white/30">{sub.startDate}</td>
                    <td className="px-5 py-3.5 font-sans text-xs text-white/30">{sub.expiryDate}</td>
                    <td className="px-5 py-3.5 font-sans text-xs text-white font-bold">₹{sub.amount}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[10px] font-bold ${sub.paymentStatus === 'PAID' ? 'text-[#22C55E]' : 'text-[#F97316]'}`}>{sub.paymentStatus}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${sc.bg} ${sc.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />{sub.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan="7" className="px-5 py-12 text-center font-sans text-xs text-white/20">No subscriptions found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
