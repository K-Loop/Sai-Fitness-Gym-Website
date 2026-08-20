import React, { useState, useEffect } from 'react';
import { CalendarCheck, Search, Filter, Download, Clock, UserCheck, UserX, AlertTriangle } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminAttendance() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    adminApiService.fetchAttendanceRecords().then(data => {
      setRecords(data);
      setIsLoading(false);
    });
  }, []);

  const present = records.filter(r => r.status === 'Present').length;
  const absent = records.filter(r => r.status === 'Absent').length;
  const late = records.filter(r => r.status === 'Late').length;
  const total = records.length;
  const percent = total > 0 ? Math.round((present / total) * 100) : 0;

  const filtered = records.filter(r => {
    const matchSearch = !searchQuery || r.member.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || r.status.toLowerCase() === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusColors = {
    Present: { bg: 'bg-[#22C55E]/10', text: 'text-[#22C55E]', dot: 'bg-[#22C55E]' },
    Late: { bg: 'bg-[#F97316]/10', text: 'text-[#F97316]', dot: 'bg-[#F97316]' },
    Absent: { bg: 'bg-[#EF4444]/10', text: 'text-[#EF4444]', dot: 'bg-[#EF4444]' }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#3B82F6]/30 border-t-[#3B82F6] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
        <div>
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Attendance</h2>
          <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">Today's gym attendance tracking</p>
        </div>
        <button className="self-start sm:self-center px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors flex items-center gap-2">
          <Download className="w-3.5 h-3.5" /> Export
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Present', value: present, icon: UserCheck, color: '#22C55E' },
          { label: 'Absent', value: absent, icon: UserX, color: '#EF4444' },
          { label: 'Late', value: late, icon: Clock, color: '#F97316' },
          { label: 'Rate', value: `${percent}%`, icon: CalendarCheck, color: '#3B82F6' }
        ].map((kpi, idx) => {
          const IconComp = kpi.icon;
          return (
            <div key={idx} className="bg-[#111111] border border-white/5 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${kpi.color}15` }}>
                <IconComp className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
              <div>
                <span className="font-sans text-xl font-bold text-white">{kpi.value}</span>
                <span className="font-sans text-[10px] text-white/25 block uppercase tracking-wider">{kpi.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search member..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#111111] border border-white/5 focus:border-[#3B82F6]/50 outline-none font-sans text-xs text-white rounded-lg placeholder:text-white/20"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'present', 'late', 'absent'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer transition-colors ${
                statusFilter === s 
                  ? 'bg-[#3B82F6]/15 text-[#3B82F6] border border-[#3B82F6]/30' 
                  : 'bg-[#111111] text-white/30 border border-white/5 hover:text-white/60'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-[#111111] border border-white/5 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">Member</th>
                <th className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">Membership</th>
                <th className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">Check-in</th>
                <th className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">Check-out</th>
                <th className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((record, idx) => {
                const sc = statusColors[record.status] || statusColors.Absent;
                return (
                  <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 font-bold text-[10px]">
                          {record.member.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <span className="font-sans text-xs font-semibold text-white">{record.member}</span>
                          <span className="font-sans text-[10px] text-white/20 block">{record.memberId}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-sans text-xs text-white/40">{record.membership}</td>
                    <td className="px-5 py-3.5 font-sans text-xs text-white/50 font-medium">{record.checkIn}</td>
                    <td className="px-5 py-3.5 font-sans text-xs text-white/50 font-medium">{record.checkOut}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${sc.bg} ${sc.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                        {record.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-12 text-center font-sans text-xs text-white/20">No attendance records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
