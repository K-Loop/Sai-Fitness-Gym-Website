import React from 'react';
import { Dumbbell, LayoutDashboard, Users, CreditCard, CalendarCheck, Award, FileText, Bell, LogOut, UserCheck, RefreshCw, Receipt, BarChart3, ClipboardList } from 'lucide-react';

export default function AdminSidebar({ activeTab, setActiveTab, adminUser, onLogout }) {
  const sections = [
    {
      label: null,
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }
      ]
    },
    {
      label: 'OPERATIONS',
      items: [
        { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
        { id: 'members', label: 'Members', icon: Users },
        { id: 'trainers', label: 'Trainers', icon: UserCheck }
      ]
    },
    {
      label: 'MEMBERSHIP',
      items: [
        { id: 'memberships', label: 'Plans', icon: Award },
        { id: 'subscriptions', label: 'Subscriptions', icon: ClipboardList },
        { id: 'renewals', label: 'Renewals', icon: RefreshCw }
      ]
    },
    {
      label: 'FINANCE',
      items: [
        { id: 'payments', label: 'Payments', icon: CreditCard },
        { id: 'receipts', label: 'Receipts', icon: Receipt }
      ]
    },
    {
      label: 'INSIGHTS',
      items: [
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'notifications', label: 'Notifications', icon: Bell }
      ]
    }
  ];

  return (
    <aside className="w-64 bg-[#0A0A0A] text-white flex flex-col justify-between h-screen fixed left-0 top-0 z-30 border-r border-white/5">
      
      {/* Brand Header */}
      <div className="p-5 border-b border-white/5 flex items-center gap-3">
        <div className="w-9 h-9 border border-[#22C55E]/40 rounded-lg flex items-center justify-center text-[#22C55E] bg-[#22C55E]/10">
          <Dumbbell className="w-4 h-4" />
        </div>
        <div className="text-left">
          <h1 className="font-sans text-sm tracking-[0.15em] font-bold text-white">SAI FITNESS</h1>
          <span className="font-sans text-[8px] tracking-[0.3em] uppercase text-[#22C55E] font-bold">ADMIN ERP</span>
        </div>
      </div>

      {/* Navigation Sections */}
      <nav className="flex-grow px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className={section.label ? 'mt-4' : ''}>
            {section.label && (
              <span className="px-3 text-[9px] tracking-[0.2em] uppercase text-white/25 font-bold block mb-2">
                {section.label}
              </span>
            )}
            {section.items.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 font-sans text-[13px] tracking-wide transition-all cursor-pointer relative rounded-lg mb-0.5 ${
                    isActive 
                      ? 'text-white font-semibold bg-[#22C55E]/15' 
                      : 'text-white/50 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] bg-[#22C55E] rounded-r-full" />
                  )}
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-[#22C55E]' : 'text-white/30'}`} />
                  {item.label}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Admin User Footer */}
      <div className="p-4 border-t border-white/5 bg-white/[0.02] flex flex-col gap-2.5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 overflow-hidden flex items-center justify-center font-bold text-[#22C55E] text-xs uppercase shrink-0">
            {adminUser?.name?.substring(0, 1) || 'A'}
          </div>
          <div className="text-left flex-grow overflow-hidden">
            <h4 className="font-sans text-xs font-semibold text-white truncate">{adminUser?.name || 'Admin'}</h4>
            <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#22C55E]/70 font-bold">{adminUser?.role || 'Administrator'}</span>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full py-2 px-3 text-[11px] font-sans font-bold uppercase tracking-wider text-white/60 hover:text-white bg-white/5 hover:bg-[#22C55E]/20 hover:text-[#22C55E] border border-white/10 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
        >
          <LogOut className="w-3.5 h-3.5" />
          ← Back to Website
        </button>
      </div>
    </aside>
  );
}
