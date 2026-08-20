import React, { useState, useEffect } from 'react';
import { Users, Search, Plus, Eye, UserMinus, X, Phone, Mail, Calendar } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';
import CustomDropdown from '../../components/common/CustomDropdown';

export default function AdminMembers({ onNavigateToTab }) {
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMember, setViewMember] = useState(null);
  const [newMember, setNewMember] = useState({ name: '', email: '', phone: '', plan: '1 Month Package', price: '1,500', trainer: 'Unassigned', status: 'Active', gender: 'Male', joined: new Date().toISOString().split('T')[0] });

  useEffect(() => { loadMembers(); }, []);

  const loadMembers = () => {
    setIsLoading(true);
    adminApiService.fetchMembers().then(data => { setMembers(data); setIsLoading(false); });
  };

  const handleAddMember = async () => {
    if (!newMember.name.trim()) return;
    await adminApiService.addMember(newMember);
    setShowAddModal(false);
    setNewMember({ name: '', email: '', phone: '', plan: '1 Month Package', price: '1,500', trainer: 'Unassigned', status: 'Active', gender: 'Male', joined: new Date().toISOString().split('T')[0] });
    loadMembers();
  };

  const handleDeactivate = async (id) => {
    if (!confirm('Deactivate this member?')) return;
    await adminApiService.deactivateMember(id);
    loadMembers();
    setViewMember(null);
  };

  const filtered = members.filter(m => {
    const matchSearch = !searchQuery || m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || m.status.toLowerCase() === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const statusBadge = (status) => {
    const c = status === 'Active' ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#EF4444]/10 text-[#EF4444]';
    return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${c}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'Active' ? 'bg-[#22C55E]' : 'bg-[#EF4444]'}`} />{status}
    </span>;
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" /></div>;
  }

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
        <div>
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Members</h2>
          <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">{members.length} total members registered</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="self-start sm:self-center px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-black text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors flex items-center gap-2">
          <Plus className="w-3.5 h-3.5" /> Add Member
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search members..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#111111] border border-white/5 focus:border-[#22C55E]/50 outline-none font-sans text-xs text-white rounded-lg placeholder:text-white/20" />
        </div>
        <div className="flex gap-2">
          {['all', 'Active', 'Inactive'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s === 'all' ? 'all' : s)}
              className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer transition-colors ${statusFilter.toLowerCase() === s.toLowerCase() ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30' : 'bg-[#111111] text-white/30 border border-white/5 hover:text-white/60'}`}>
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
                {['Member', 'Phone', 'Membership', 'Trainer', 'Expiry', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((m, idx) => (
                <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E] font-bold text-[10px]">
                        {m.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <span className="font-sans text-xs font-semibold text-white">{m.name}</span>
                        <span className="font-sans text-[10px] text-white/20 block">{m.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/40">{m.phone}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/50 font-medium">{m.plan}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/40">{m.trainer}</td>
                  <td className="px-5 py-3.5">
                    <span className={`font-sans text-xs font-medium ${m.expiryDays > 7 ? 'text-white/40' : m.expiryDays > 0 ? 'text-[#F97316]' : 'text-[#EF4444]'}`}>
                      {m.expiryDays > 0 ? `${m.expiryDays} days` : 'Expired'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">{statusBadge(m.status)}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex gap-1">
                      <button onClick={() => setViewMember(m)} className="p-1.5 text-white/20 hover:text-[#3B82F6] cursor-pointer transition-colors rounded-lg hover:bg-[#3B82F6]/10">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDeactivate(m.id)} className="p-1.5 text-white/20 hover:text-[#EF4444] cursor-pointer transition-colors rounded-lg hover:bg-[#EF4444]/10">
                        <UserMinus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="7" className="px-5 py-12 text-center font-sans text-xs text-white/20">No members found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-white/10 rounded-xl w-full max-w-lg p-6 relative">
            <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 text-white/30 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            <h3 className="font-sans text-lg font-bold text-white mb-5">Add New Member</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'name', label: 'Full Name', type: 'text' },
                { key: 'phone', label: 'Phone', type: 'text' },
                { key: 'email', label: 'Email', type: 'email' },
                { key: 'joined', label: 'Join Date', type: 'date' }
              ].map(f => (
                <div key={f.key}>
                  <label className="font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold block mb-1.5">{f.label}</label>
                  <input type={f.type} value={newMember[f.key]} onChange={(e) => setNewMember({ ...newMember, [f.key]: e.target.value })}
                    className="w-full px-3 py-2.5 bg-white/5 border border-white/10 focus:border-[#22C55E]/50 outline-none font-sans text-xs text-white rounded-lg" />
                </div>
              ))}
              <CustomDropdown
                label="Plan"
                value={newMember.plan}
                onChange={(val) => {
                  const prices = {
                    '1 Month Package': '1,500',
                    '3 Month Package': '3,000',
                    '6 Month Package': '4,500',
                    '1 Year Package': '6,000',
                    'Personal Training 1 Month': '5,000',
                    'Personal Training 3 Months': '15,000'
                  };
                  setNewMember({ ...newMember, plan: val, price: prices[val] || '1,500' });
                }}
                options={[
                  { label: '1 Month - ₹1,500', value: '1 Month Package' },
                  { label: '3 Months - ₹3,000', value: '3 Month Package' },
                  { label: '6 Months - ₹4,500', value: '6 Month Package' },
                  { label: '1 Year - ₹6,000', value: '1 Year Package' },
                  { label: 'PT 1 Month - ₹5,000', value: 'Personal Training 1 Month' },
                  { label: 'PT 3 Months - ₹15,000', value: 'Personal Training 3 Months' }
                ]}
              />

              <CustomDropdown
                label="Gender"
                value={newMember.gender}
                onChange={(val) => setNewMember({ ...newMember, gender: val })}
                options={[
                  { label: 'Male', value: 'Male' },
                  { label: 'Female', value: 'Female' }
                ]}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleAddMember} className="flex-grow px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-black text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors">Add Member</button>
              <button onClick={() => setShowAddModal(false)} className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white/50 text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer transition-colors border border-white/10">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* View Member Modal */}
      {viewMember && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-white/10 rounded-xl w-full max-w-lg p-6 relative">
            <button onClick={() => setViewMember(null)} className="absolute top-4 right-4 text-white/30 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E] font-bold text-lg">
                {viewMember.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-sans text-lg font-bold text-white">{viewMember.name}</h3>
                <span className="font-sans text-xs text-white/30">{viewMember.id} · {viewMember.gender}</span>
              </div>
              <div className="ml-auto">{statusBadge(viewMember.status)}</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Phone, label: 'Phone', value: viewMember.phone },
                { icon: Mail, label: 'Email', value: viewMember.email },
                { icon: Calendar, label: 'Joined', value: viewMember.joined },
                { icon: Users, label: 'Trainer', value: viewMember.trainer }
              ].map((f, i) => (
                <div key={i} className="bg-white/[0.03] rounded-lg p-3">
                  <div className="flex items-center gap-1.5 mb-1"><f.icon className="w-3 h-3 text-white/20" /><span className="font-sans text-[9px] uppercase tracking-wider text-white/20 font-bold">{f.label}</span></div>
                  <span className="font-sans text-xs text-white/70">{f.value || '—'}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-white/[0.03] rounded-lg p-4">
              <span className="font-sans text-[9px] uppercase tracking-wider text-white/20 font-bold block mb-2">Membership</span>
              <div className="flex items-center justify-between">
                <span className="font-sans text-sm font-bold text-white">{viewMember.plan}</span>
                <span className="font-sans text-sm font-bold text-[#22C55E]">₹{viewMember.price}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="font-sans text-[10px] text-white/25">Expiry</span>
                <span className={`font-sans text-xs font-medium ${viewMember.expiryDays > 7 ? 'text-white/40' : viewMember.expiryDays > 0 ? 'text-[#F97316]' : 'text-[#EF4444]'}`}>
                  {viewMember.expiryDays > 0 ? `${viewMember.expiryDays} days remaining` : 'Expired'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
