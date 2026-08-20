import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, LogOut, ChevronDown, User, Key } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminHeader({ adminUser, onLogout, onNavigateToTab }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotificationBadge, setShowNotificationBadge] = useState(true);
  
  const searchRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const query = searchQuery.toLowerCase();
    const matches = [];

    adminApiService.fetchMembers().then(members => {
      members.forEach(m => {
        if (m.name.toLowerCase().includes(query) || m.id.toLowerCase().includes(query)) {
          matches.push({ type: 'Member', id: m.id, title: m.name, sub: `Plan: ${m.plan} • ${m.status}`, tab: 'members' });
        }
      });
    });

    adminApiService.fetchTransactions().then(txs => {
      txs.forEach(t => {
        if (t.txId.toLowerCase().includes(query) || t.member.toLowerCase().includes(query)) {
          matches.push({ type: 'Payment', id: t.txId, title: t.member, sub: `₹${t.amount} • ${t.txId} • ${t.status}`, tab: 'payments' });
        }
      });
    });

    const timer = setTimeout(() => {
      setSearchResults(matches.slice(0, 5));
    }, 100);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleResultClick = (result) => {
    onNavigateToTab(result.tab);
    setSearchQuery('');
    setShowSearchDropdown(false);
  };

  return (
    <header className="h-16 bg-[#111111]/90 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 md:px-8 sticky top-0 z-20">
      
      {/* Global Search */}
      <div className="relative w-72 hidden md:block" ref={searchRef}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchDropdown(true);
            }}
            onFocus={() => setShowSearchDropdown(true)}
            placeholder="Search members, payments..."
            className="w-full pl-9 pr-4 py-2 bg-white/5 border border-white/10 focus:border-[#22C55E]/50 outline-none font-sans text-xs text-white transition-colors rounded-lg placeholder:text-white/20"
          />
        </div>

        {showSearchDropdown && searchResults.length > 0 && (
          <div className="absolute top-full left-0 w-full bg-[#181818] border border-white/10 shadow-2xl mt-1.5 z-50 text-left max-h-80 overflow-y-auto rounded-lg">
            {searchResults.map((r, idx) => (
              <button
                key={idx}
                onClick={() => handleResultClick(r)}
                className="w-full px-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors cursor-pointer flex flex-col items-start"
              >
                <div className="flex items-center justify-between w-full mb-0.5">
                  <span className="font-sans font-bold text-xs text-white">{r.title}</span>
                  <span className="font-sans text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-[#22C55E]/10 text-[#22C55E] rounded">
                    {r.type}
                  </span>
                </div>
                <span className="font-sans text-[10px] text-white/40">{r.sub}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-5 ml-auto">
        
        {/* Notification Bell */}
        <button 
          onClick={() => {
            onNavigateToTab('notifications');
            setShowNotificationBadge(false);
          }}
          className="relative text-white/40 hover:text-[#22C55E] p-1.5 cursor-pointer transition-colors"
        >
          <Bell className="w-5 h-5" />
          {showNotificationBadge && (
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-[#22C55E] rounded-full" />
          )}
        </button>

        <div className="h-5 w-[1px] bg-white/10" />

        {/* Admin Profile Menu */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 text-white/60 hover:text-white cursor-pointer transition-colors font-sans text-xs font-semibold"
          >
            <div className="w-7 h-7 rounded-full bg-[#22C55E]/15 border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E] text-[10px] font-bold">
              {adminUser?.name?.substring(0, 1) || 'A'}
            </div>
            <span className="hidden sm:inline">{adminUser?.name || 'Admin'}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-50" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 top-full mt-2 bg-[#181818] border border-white/10 shadow-2xl w-48 text-left z-50 rounded-lg overflow-hidden">
              <div className="p-4 border-b border-white/5">
                <h4 className="font-sans text-xs font-bold text-white">{adminUser?.name}</h4>
                <p className="font-sans text-[10px] text-white/30 uppercase tracking-wider">{adminUser?.role}</p>
              </div>
              
              <ul className="py-1">
                <li>
                  <button
                    onClick={() => { setShowProfileMenu(false); }}
                    className="w-full px-4 py-2.5 text-xs text-white/60 hover:bg-white/5 hover:text-white flex items-center gap-2 cursor-pointer transition-colors font-medium"
                  >
                    <User className="w-3.5 h-3.5 text-[#22C55E]/60" />
                    Account Settings
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setShowProfileMenu(false); }}
                    className="w-full px-4 py-2.5 text-xs text-white/60 hover:bg-white/5 hover:text-white flex items-center gap-2 cursor-pointer transition-colors font-medium"
                  >
                    <Key className="w-3.5 h-3.5 text-[#22C55E]/60" />
                    Security
                  </button>
                </li>
                <li className="border-t border-white/5 mt-1">
                  <button
                    onClick={onLogout}
                    className="w-full px-4 py-2.5 text-xs text-red-400 hover:bg-red-500/10 flex items-center gap-2 cursor-pointer transition-colors font-semibold"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Exit to Website
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
