import React, { useState, useEffect } from 'react';
import { CreditCard, Search, Download, DollarSign, ArrowUpRight } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminPayments() {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState('all');

  useEffect(() => {
    adminApiService.fetchTransactions().then(data => { setTransactions(data); setIsLoading(false); });
  }, []);

  const paidTxs = transactions.filter(t => t.status === 'PAID');
  const totalCollected = paidTxs.reduce((a, t) => a + parseInt(t.amount.replace(/,/g, '')), 0);
  const pendingCount = transactions.filter(t => t.status === 'PENDING').length;
  const failedCount = transactions.filter(t => t.status === 'FAILED').length;

  const filtered = transactions.filter(t => {
    const matchSearch = !searchQuery || t.member.toLowerCase().includes(searchQuery.toLowerCase()) || t.txId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchMethod = methodFilter === 'all' || t.method.toLowerCase() === methodFilter.toLowerCase();
    return matchSearch && matchMethod;
  });

  const statusColors = {
    PAID: 'bg-[#22C55E]/10 text-[#22C55E]',
    PENDING: 'bg-[#F97316]/10 text-[#F97316]',
    FAILED: 'bg-[#EF4444]/10 text-[#EF4444]'
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" /></div>;
  }

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
        <div>
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Payments</h2>
          <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">Transaction records & fee collection</p>
        </div>
        <button className="self-start sm:self-center px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors flex items-center gap-2">
          <Download className="w-3.5 h-3.5" /> Export
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2"><DollarSign className="w-4 h-4 text-[#22C55E]" /><span className="font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">Total Collected</span></div>
          <span className="font-sans text-2xl font-bold text-[#22C55E]">₹{totalCollected.toLocaleString()}</span>
        </div>
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2"><CreditCard className="w-4 h-4 text-[#F97316]" /><span className="font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">Pending</span></div>
          <span className="font-sans text-2xl font-bold text-[#F97316]">{pendingCount}</span>
        </div>
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2"><CreditCard className="w-4 h-4 text-[#EF4444]" /><span className="font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">Failed</span></div>
          <span className="font-sans text-2xl font-bold text-[#EF4444]">{failedCount}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search payments..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#111111] border border-white/5 focus:border-[#22C55E]/50 outline-none font-sans text-xs text-white rounded-lg placeholder:text-white/20" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'Cash', 'UPI', 'Card', 'Bank Transfer'].map(m => (
            <button key={m} onClick={() => setMethodFilter(m === 'all' ? 'all' : m)}
              className={`px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider rounded-lg cursor-pointer transition-colors ${methodFilter.toLowerCase() === m.toLowerCase() ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30' : 'bg-[#111111] text-white/30 border border-white/5 hover:text-white/60'}`}>
              {m}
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
                {['Receipt', 'Member', 'Plan', 'Amount', 'Method', 'Date', 'Status'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx, idx) => (
                <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3.5 font-sans text-xs text-[#3B82F6] font-medium">{tx.txId}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/70 font-semibold">{tx.member}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/40">{tx.plan}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white font-bold">₹{tx.amount}</td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-white/5 text-white/40">{tx.method}</span>
                  </td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/30">{tx.date}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${statusColors[tx.status] || ''}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${tx.status === 'PAID' ? 'bg-[#22C55E]' : tx.status === 'FAILED' ? 'bg-[#EF4444]' : 'bg-[#F97316]'}`} />{tx.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="7" className="px-5 py-12 text-center font-sans text-xs text-white/20">No payments found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
