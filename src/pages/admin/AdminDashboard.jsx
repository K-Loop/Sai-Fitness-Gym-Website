import React, { useState, useEffect } from 'react';
import { Users, CalendarCheck, CreditCard, AlertTriangle, TrendingUp, Clock, Activity, Award, ArrowUpRight } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminDashboard({ onNavigateToTab }) {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminApiService.fetchAdminDashboard().then(data => {
      setStats(data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading || !stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" />
      </div>
    );
  }

  const weeklyData = [
    { day: 'Mon', amount: 5500 },
    { day: 'Tue', amount: 7200 },
    { day: 'Wed', amount: 4800 },
    { day: 'Thu', amount: 8900 },
    { day: 'Fri', amount: 11000 },
    { day: 'Sat', amount: 9500 },
    { day: 'Sun', amount: 6200 }
  ];
  const maxAmount = Math.max(...weeklyData.map(d => d.amount));

  const kpiCards = [
    {
      label: 'Total Members',
      value: stats.totalMembers,
      sub: `${stats.activeMembers} active · ${stats.inactiveMembers} inactive`,
      icon: Users,
      color: '#22C55E',
      trend: '+12%'
    },
    {
      label: "Today's Attendance",
      value: `${stats.present}/${stats.totalMembers}`,
      sub: `${stats.late} late · ${stats.absent} absent · ${stats.attendancePercent}%`,
      icon: CalendarCheck,
      color: '#3B82F6',
      trend: `${stats.attendancePercent}%`
    },
    {
      label: 'Active Memberships',
      value: stats.activeSubs,
      sub: `${stats.expiringSubs} expiring · ${stats.expiredSubs} expired`,
      icon: Award,
      color: '#F97316',
      trend: null
    },
    {
      label: "Today's Revenue",
      value: `₹${stats.monthlyRevenue.toLocaleString()}`,
      sub: `${stats.pendingFees} pending fees`,
      icon: CreditCard,
      color: '#EC4899',
      trend: '+8%'
    }
  ];

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
        <div>
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">
            Dashboard
          </h2>
          <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">
            SAI FITNESS STUDIO · Real-time overview
          </p>
        </div>
        <button
          onClick={() => onNavigateToTab('members')}
          className="self-start sm:self-center px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-black text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors"
        >
          + New Member
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, idx) => {
          const IconComp = kpi.icon;
          return (
            <div key={idx} className="bg-[#111111] border border-white/5 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden group hover:border-white/10 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-[0.04] -translate-y-8 translate-x-8" style={{ background: kpi.color }} />
              <div className="flex items-start justify-between mb-3">
                <span className="font-sans text-[10px] uppercase tracking-[0.15em] text-white/30 font-bold">{kpi.label}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${kpi.color}15` }}>
                  <IconComp className="w-4 h-4" style={{ color: kpi.color }} />
                </div>
              </div>
              <span className="font-sans text-2xl font-bold text-white tracking-tight">{kpi.value}</span>
              <div className="flex items-center justify-between mt-2">
                <span className="font-sans text-[10px] text-white/25">{kpi.sub}</span>
                {kpi.trend && (
                  <span className="font-sans text-[10px] font-bold" style={{ color: kpi.color }}>{kpi.trend}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart + Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-[#111111] border border-white/5 rounded-xl p-5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-sans text-sm font-bold text-white">Weekly Revenue</h3>
              <span className="font-sans text-[10px] text-white/25">Last 7 days collection</span>
            </div>
            <span className="font-sans text-lg font-bold text-[#22C55E]">₹{weeklyData.reduce((a, b) => a + b.amount, 0).toLocaleString()}</span>
          </div>
          <div className="flex items-end justify-between gap-2 h-36">
            {weeklyData.map((d, i) => {
              const height = (d.amount / maxAmount) * 100;
              const isHighest = d.amount === maxAmount;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <span className="font-sans text-[9px] text-white/30 font-bold">₹{(d.amount / 1000).toFixed(1)}k</span>
                  <div className="w-full relative rounded-t-md overflow-hidden" style={{ height: `${height}%` }}>
                    <div className={`absolute inset-0 rounded-t-md transition-colors ${isHighest ? 'bg-[#22C55E]' : 'bg-[#22C55E]/20 hover:bg-[#22C55E]/40'}`} />
                  </div>
                  <span className="font-sans text-[10px] text-white/40 font-medium">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-[#111111] border border-white/5 rounded-xl p-5">
          <h3 className="font-sans text-sm font-bold text-white mb-4">Recent Activity</h3>
          <div className="flex flex-col gap-3">
            {stats.recentActivity.map((act, idx) => {
              const dotColors = { checkin: '#22C55E', payment: '#3B82F6', renewal: '#F97316', alert: '#EF4444' };
              return (
                <div key={idx} className="flex items-start gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: dotColors[act.type] || '#22C55E' }} />
                  <div className="flex-grow min-w-0">
                    <p className="font-sans text-xs text-white/70 truncate">{act.text}</p>
                    <span className="font-sans text-[10px] text-white/20">{act.time} · {act.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Attendance', tab: 'attendance', icon: CalendarCheck, color: '#3B82F6' },
          { label: 'Members', tab: 'members', icon: Users, color: '#22C55E' },
          { label: 'Payments', tab: 'payments', icon: CreditCard, color: '#EC4899' },
          { label: 'Analytics', tab: 'analytics', icon: TrendingUp, color: '#F97316' }
        ].map((link, idx) => {
          const IconComp = link.icon;
          return (
            <button
              key={idx}
              onClick={() => onNavigateToTab(link.tab)}
              className="bg-[#111111] border border-white/5 rounded-xl p-4 flex items-center gap-3 hover:border-white/10 transition-colors cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${link.color}15` }}>
                <IconComp className="w-4 h-4" style={{ color: link.color }} />
              </div>
              <span className="font-sans text-xs font-bold text-white/50 group-hover:text-white transition-colors">{link.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white/15 ml-auto group-hover:text-white/40 transition-colors" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
