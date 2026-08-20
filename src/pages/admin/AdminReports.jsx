import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, CalendarCheck, Award, Download, ArrowUpRight } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminAnalytics() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminApiService.fetchAnalytics().then(res => {
      setData(res);
      setIsLoading(false);
    });
  }, []);

  if (isLoading || !data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" />
      </div>
    );
  }

  const maxRevenue = Math.max(...data.monthlyTrend.map(t => t.revenue));

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
        <div>
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Analytics & Insights</h2>
          <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">Revenue trends, member retention & attendance intelligence</p>
        </div>
        <button
          onClick={() => alert('Exporting full analytics report PDF...')}
          className="self-start sm:self-center px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-black text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors flex items-center gap-2"
        >
          <Download className="w-3.5 h-3.5" /> Export Analytics PDF
        </button>
      </div>

      {/* Revenue Top KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <span className="font-sans text-[10px] uppercase tracking-wider text-white/30 font-bold block mb-1">Today's Revenue</span>
          <span className="font-sans text-2xl font-bold text-[#22C55E]">₹{data.dailyRevenue.toLocaleString()}</span>
          <span className="font-sans text-[10px] text-[#22C55E] block mt-1">+15% from yesterday</span>
        </div>
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <span className="font-sans text-[10px] uppercase tracking-wider text-white/30 font-bold block mb-1">Weekly Revenue</span>
          <span className="font-sans text-2xl font-bold text-[#3B82F6]">₹{data.weeklyRevenue.toLocaleString()}</span>
          <span className="font-sans text-[10px] text-[#3B82F6] block mt-1">+8% vs last week</span>
        </div>
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <span className="font-sans text-[10px] uppercase tracking-wider text-white/30 font-bold block mb-1">Monthly (MTD)</span>
          <span className="font-sans text-2xl font-bold text-[#F97316]">₹{data.monthlyRevenue.toLocaleString()}</span>
          <span className="font-sans text-[10px] text-[#F97316] block mt-1">Target 90% reached</span>
        </div>
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <span className="font-sans text-[10px] uppercase tracking-wider text-white/30 font-bold block mb-1">Retention Rate</span>
          <span className="font-sans text-2xl font-bold text-[#EC4899]">{data.retentionRate}%</span>
          <span className="font-sans text-[10px] text-[#EC4899] block mt-1">High retention</span>
        </div>
      </div>

      {/* Revenue Growth Trend Chart */}
      <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-sans text-base font-bold text-white">Income Revenue Growth Trend</h3>
            <span className="font-sans text-xs text-white/30">Monthly earnings overview</span>
          </div>
          <span className="font-sans text-xl font-bold text-[#22C55E]">₹{data.totalRevenue.toLocaleString()}</span>
        </div>

        <div className="flex items-end justify-between gap-3 h-48 pt-6">
          {data.monthlyTrend.map((m, idx) => {
            const pct = Math.round((m.revenue / maxRevenue) * 100);
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="font-sans text-[10px] text-white/40 group-hover:text-white transition-colors font-bold">
                  ₹{(m.revenue / 1000).toFixed(0)}k
                </span>
                <div className="w-full relative rounded-t-lg overflow-hidden bg-white/5" style={{ height: `${pct}%` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22C55E]/30 to-[#22C55E] rounded-t-lg group-hover:opacity-100 opacity-80 transition-opacity" />
                </div>
                <span className="font-sans text-xs text-white/40 font-semibold">{m.month}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Breakdown Grid: Revenue by Plan & Method */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue by Plan */}
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <h3 className="font-sans text-sm font-bold text-white mb-4">Revenue Breakdown by Plan</h3>
          <div className="flex flex-col gap-3">
            {data.revenueByPlan.map((p, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-white/70">{p.plan}</span>
                  <span className="font-bold text-white">₹{p.revenue.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(p.revenue / data.totalRevenue) * 100}%`, background: p.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <h3 className="font-sans text-sm font-bold text-white mb-4">Payment Method Distribution</h3>
          <div className="flex flex-col gap-3">
            {data.revenueByMethod.map((pm, idx) => {
              const colors = ['#22C55E', '#3B82F6', '#F97316', '#EC4899'];
              const col = colors[idx % colors.length];
              return (
                <div key={idx} className="flex items-center justify-between p-3 bg-white/[0.03] rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ background: col }} />
                    <span className="font-sans text-xs font-semibold text-white">{pm.method}</span>
                  </div>
                  <span className="font-sans text-xs font-bold text-white">₹{pm.amount.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
