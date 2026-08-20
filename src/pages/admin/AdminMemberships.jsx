import React, { useState, useEffect } from 'react';
import { Award, Check, Users, Plus, X } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminMemberships({ onNavigateToTab }) {
  const [plans, setPlans] = useState([]);
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddPlan, setShowAddPlan] = useState(false);

  useEffect(() => {
    Promise.all([adminApiService.fetchMembershipPlans(), adminApiService.fetchMembers()]).then(([p, m]) => {
      setPlans(p);
      setMembers(m);
      setIsLoading(false);
    });
  }, []);

  const getMemberCount = (planName) => members.filter(m => m.plan === planName).length;

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" /></div>;
  }

  // Separate gym and PT plans
  const gymPlans = plans.filter(p => !p.id.startsWith('pt-'));
  const ptPlans = plans.filter(p => p.id.startsWith('pt-'));

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
        <div>
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Membership Plans</h2>
          <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">SAI FITNESS STUDIO packages & pricing</p>
        </div>
        <button onClick={() => setShowAddPlan(true)} className="self-start sm:self-center px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-black text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors flex items-center gap-2">
          <Plus className="w-3.5 h-3.5" /> Add Plan
        </button>
      </div>

      {/* Gym Packages */}
      <div>
        <h3 className="font-sans text-xs font-bold text-white/25 uppercase tracking-[0.2em] mb-4">GYM PACKAGES</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {gymPlans.map((plan, idx) => (
            <div key={idx} className="bg-[#111111] border border-white/5 rounded-xl overflow-hidden hover:border-white/10 transition-all group relative">
              {/* Color accent top */}
              <div className="h-1" style={{ background: plan.color }} />
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-sans text-[10px] uppercase tracking-wider font-bold" style={{ color: plan.color }}>{plan.durationUnit}</span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#22C55E]/10 text-[#22C55E]">{plan.status}</span>
                </div>
                <h4 className="font-sans text-base font-bold text-white mb-1">{plan.name}</h4>
                
                {/* Price */}
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-sans text-3xl font-bold text-white">₹{plan.price.toLocaleString()}</span>
                  <span className="font-sans text-xs text-white/25">/ {plan.duration} {plan.duration === 1 ? 'month' : 'months'}</span>
                </div>

                {/* Benefits */}
                <div className="flex flex-col gap-2 mb-4 pt-4 border-t border-white/5">
                  {plan.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="w-3 h-3 shrink-0" style={{ color: plan.color }} />
                      <span className="font-sans text-[11px] text-white/40">{b}</span>
                    </div>
                  ))}
                </div>

                {/* Member count */}
                <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                  <Users className="w-3.5 h-3.5 text-white/15" />
                  <span className="font-sans text-[10px] text-white/25">{getMemberCount(plan.name)} active members</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Personal Training */}
      <div>
        <h3 className="font-sans text-xs font-bold text-white/25 uppercase tracking-[0.2em] mb-4">PERSONAL TRAINING</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ptPlans.map((plan, idx) => (
            <div key={idx} className="bg-[#111111] border border-white/5 rounded-xl overflow-hidden hover:border-white/10 transition-all relative">
              <div className="h-1" style={{ background: plan.color }} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-wider font-bold block mb-1" style={{ color: plan.color }}>Personal Training</span>
                    <h4 className="font-sans text-base font-bold text-white">{plan.name}</h4>
                  </div>
                  <div className="text-right">
                    <span className="font-sans text-2xl font-bold text-white">₹{plan.price.toLocaleString()}</span>
                    <span className="font-sans text-[10px] text-white/25 block">90 Days Terms</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {plan.benefits.map((b, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-white/5 text-white/40">{b}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-3 mt-3 border-t border-white/5">
                  <Users className="w-3.5 h-3.5 text-white/15" />
                  <span className="font-sans text-[10px] text-white/25">{getMemberCount(plan.name)} active members</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Plan Modal */}
      {showAddPlan && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-white/10 rounded-xl w-full max-w-md p-6 relative">
            <button onClick={() => setShowAddPlan(false)} className="absolute top-4 right-4 text-white/30 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            <h3 className="font-sans text-lg font-bold text-white mb-5">Add New Plan</h3>
            <div className="flex flex-col gap-4">
              {['Plan Name', 'Duration (months)', 'Price (₹)', 'Description'].map((f, i) => (
                <div key={i}>
                  <label className="font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold block mb-1.5">{f}</label>
                  <input type="text" className="w-full px-3 py-2.5 bg-white/5 border border-white/10 focus:border-[#22C55E]/50 outline-none font-sans text-xs text-white rounded-lg" />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button className="flex-grow px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-black text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors">Create Plan</button>
              <button onClick={() => setShowAddPlan(false)} className="px-5 py-2.5 bg-white/5 text-white/50 text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer border border-white/10">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
