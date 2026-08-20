import React, { useState, useEffect } from 'react';
import { UserCheck, Users, Activity, Calendar, Phone, X } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminTrainers() {
  const [trainers, setTrainers] = useState([]);
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewTrainer, setViewTrainer] = useState(null);

  useEffect(() => {
    Promise.all([adminApiService.fetchTrainers(), adminApiService.fetchMembers()]).then(([t, m]) => {
      setTrainers(t);
      setMembers(m);
      setIsLoading(false);
    });
  }, []);

  const getTrainees = (trainer) => {
    if (!trainer.trainees) return [];
    return trainer.trainees.map(tid => members.find(m => m.id === tid)).filter(Boolean);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" /></div>;
  }

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      {/* Header */}
      <div className="pb-5 border-b border-white/5">
        <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Trainers</h2>
        <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">{trainers.length} personal trainers on staff</p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Trainers', value: trainers.length, color: '#22C55E' },
          { label: 'Active', value: trainers.filter(t => t.status === 'Active').length, color: '#3B82F6' },
          { label: 'Total Sessions', value: trainers.reduce((a, t) => a + t.sessions, 0), color: '#F97316' },
          { label: 'Avg Capacity', value: `${Math.round(trainers.reduce((a, t) => a + parseInt(t.capacity), 0) / trainers.length)}%`, color: '#EC4899' }
        ].map((k, i) => (
          <div key={i} className="bg-[#111111] border border-white/5 rounded-xl p-4 text-center">
            <span className="font-sans text-xl font-bold text-white block">{k.value}</span>
            <span className="font-sans text-[10px] uppercase tracking-wider font-bold block mt-1" style={{ color: k.color }}>{k.label}</span>
          </div>
        ))}
      </div>

      {/* Trainer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trainers.map((trainer, idx) => {
          const trainees = getTrainees(trainer);
          const capNum = parseInt(trainer.capacity);
          return (
            <div key={idx} className="bg-[#111111] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors cursor-pointer group" onClick={() => setViewTrainer(trainer)}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center text-[#22C55E] font-bold text-sm">
                  {trainer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-grow">
                  <h3 className="font-sans text-sm font-bold text-white group-hover:text-[#22C55E] transition-colors">{trainer.name}</h3>
                  <span className="font-sans text-[10px] text-white/25">{trainer.specialty}</span>
                </div>
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${trainer.status === 'Active' ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>
                  {trainer.status}
                </span>
              </div>

              {/* Capacity Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-sans text-[10px] text-white/25 uppercase tracking-wider font-bold">Capacity</span>
                  <span className="font-sans text-[10px] font-bold text-white/50">{trainer.capacity}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${capNum > 80 ? 'bg-[#F97316]' : 'bg-[#22C55E]'}`} style={{ width: trainer.capacity }} />
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                <div className="text-center">
                  <span className="font-sans text-sm font-bold text-white">{trainer.sessions}</span>
                  <span className="font-sans text-[9px] text-white/20 block uppercase">Sessions</span>
                </div>
                <div className="text-center">
                  <span className="font-sans text-sm font-bold text-white">{trainees.length}</span>
                  <span className="font-sans text-[9px] text-white/20 block uppercase">Trainees</span>
                </div>
                <div className="text-center">
                  <span className="font-sans text-sm font-bold text-white">{trainer.attendance}</span>
                  <span className="font-sans text-[9px] text-white/20 block uppercase">Attend.</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trainer Detail Modal */}
      {viewTrainer && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-white/10 rounded-xl w-full max-w-lg p-6 relative">
            <button onClick={() => setViewTrainer(null)} className="absolute top-4 right-4 text-white/30 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E] font-bold text-lg">
                {viewTrainer.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-sans text-lg font-bold text-white">{viewTrainer.name}</h3>
                <span className="font-sans text-xs text-white/30">{viewTrainer.specialty}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'Phone', value: viewTrainer.phone },
                { label: 'Status', value: viewTrainer.status },
                { label: 'Sessions', value: viewTrainer.sessions },
                { label: 'Attendance', value: viewTrainer.attendance }
              ].map((f, i) => (
                <div key={i} className="bg-white/[0.03] rounded-lg p-3">
                  <span className="font-sans text-[9px] uppercase tracking-wider text-white/20 font-bold block mb-1">{f.label}</span>
                  <span className="font-sans text-xs text-white/70 font-medium">{f.value}</span>
                </div>
              ))}
            </div>

            {/* Assigned Trainees */}
            <div>
              <h4 className="font-sans text-xs font-bold text-white/40 uppercase tracking-wider mb-3">Assigned Trainees</h4>
              <div className="flex flex-col gap-2">
                {getTrainees(viewTrainer).map((t, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/[0.03] rounded-lg p-3">
                    <div className="w-8 h-8 rounded-full bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] font-bold text-[10px]">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-grow">
                      <span className="font-sans text-xs font-semibold text-white">{t.name}</span>
                      <span className="font-sans text-[10px] text-white/20 block">{t.plan}</span>
                    </div>
                    <span className={`text-[10px] font-bold ${t.status === 'Active' ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>{t.status}</span>
                  </div>
                ))}
                {getTrainees(viewTrainer).length === 0 && (
                  <span className="font-sans text-xs text-white/20">No trainees assigned.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
