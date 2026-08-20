import React, { useState, useEffect } from 'react';
import { User, ShieldAlert, Award, Calendar, Save, LogOut, Check, CreditCard, Sparkles } from 'lucide-react';
import CustomDropdown from './common/CustomDropdown';

export default function MemberProfile({ userData, onUpdateUserData, onLogout, setCurrentTab }) {
  const [name, setName] = useState(userData?.name || 'Vijay Kumar');
  const [phone, setPhone] = useState(userData?.phone || '9876543210');
  const [notifications, setNotifications] = useState(userData?.preferences?.notifications ?? true);
  const [workoutGoals, setWorkoutGoals] = useState(userData?.preferences?.workoutGoals || 'Hypertrophy & Strength');
  const [privacy, setPrivacy] = useState(userData?.preferences?.privacy || 'private');
  const [theme, setTheme] = useState(userData?.preferences?.theme || 'dark');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (userData) {
      setName(userData.name);
      setPhone(userData.phone);
      setNotifications(userData.preferences?.notifications ?? true);
      setWorkoutGoals(userData.preferences?.workoutGoals || 'Hypertrophy & Strength');
      setPrivacy(userData.preferences?.privacy || 'private');
      setTheme(userData.preferences?.theme || 'dark');
    }
  }, [userData]);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    const updated = {
      ...userData,
      name,
      phone,
      preferences: {
        notifications,
        workoutGoals,
        privacy,
        theme
      }
    };

    try {
      await onUpdateUserData(updated);
      alert('Preferences saved successfully!');
    } catch (err) {
      alert('Error saving preferences: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRenew = () => {
    if (!userData) return;
    const updated = {
      ...userData,
      membership: {
        ...userData.membership,
        daysLeft: userData.membership.daysLeft + 30,
        nextRenewal: new Date(new Date(userData.membership.nextRenewal).getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }
    };
    onUpdateUserData(updated);
    alert('Simulated renewal success! 30 days added to your membership.');
  };

  const handleUpgradeClick = () => {
    setCurrentTab('home');
    setTimeout(() => {
      const element = document.getElementById('membership');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const currentTier = userData?.membership?.tier || 'None';
  const daysLeft = userData?.membership?.daysLeft || 0;
  const isPremium = currentTier.toLowerCase() === 'premium';
  const isElite = currentTier.toLowerCase() === 'elite';
  const isBasic = currentTier.toLowerCase() === 'basic';

  // Get active tier benefits list
  const activeBenefits = userData?.membership?.benefits || [];

  return (
    <div className="bg-[#050505] min-h-screen py-24 text-left relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8 pt-8">
        
        {/* Profile Title Header */}
        <div className="bg-[#111111]/85 backdrop-blur-md border border-white/5 p-8 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full border border-[#22C55E]/40 bg-[#22C55E]/10 flex items-center justify-center font-serif text-2xl text-[#22C55E] font-bold overflow-hidden select-none">
              {name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-white tracking-wide">{name}</h2>
              <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#22C55E] font-bold">
                {currentTier?.toUpperCase()} MEMBER
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleRenew}
              className="bg-[#22C55E] hover:bg-[#16A34A] text-black font-bold px-6 py-3.5 text-xs uppercase tracking-widest rounded-xl cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
            >
              Renew Membership
            </button>
            <button
              onClick={handleUpgradeClick}
              className="border border-[#22C55E]/40 hover:border-[#22C55E] text-[#22C55E] hover:bg-[#22C55E]/10 font-bold px-6 py-3.5 text-xs uppercase tracking-widest rounded-xl cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Upgrade Plan
            </button>
          </div>
        </div>

        {/* Info Grid (Account vs Membership) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Account Information */}
          <div className="bg-[#111111]/85 backdrop-blur-md border border-white/5 p-8 shadow-premium flex flex-col justify-between">
            <div>
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-text font-bold block mb-6">
                Account Information
              </span>
              
              <div className="flex flex-col gap-5 font-sans text-sm">
                <div className="border-b border-white/5 pb-3.5 flex justify-between">
                  <span className="text-muted-text font-medium">Full Name</span>
                  <span className="text-white font-semibold">{name}</span>
                </div>
                <div className="border-b border-white/5 pb-3.5 flex justify-between">
                  <span className="text-muted-text font-medium">Email Address</span>
                  <span className="text-white font-semibold">{userData?.email}</span>
                </div>
                <div className="border-b border-white/5 pb-3.5 flex justify-between">
                  <span className="text-muted-text font-medium">Mobile Number</span>
                  <span className="text-white font-semibold">{phone || 'Not Configured'}</span>
                </div>
                <div className="border-b border-white/5 pb-3.5 flex justify-between">
                  <span className="text-muted-text font-medium">Member Since</span>
                  <span className="text-white font-semibold">October 2021</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-text font-medium">Status</span>
                  <span className="text-emerald-500 font-bold uppercase tracking-wider text-xs">Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Membership Info */}
          <div className="bg-[#111111]/85 backdrop-blur-md border border-white/5 p-8 shadow-premium flex flex-col justify-between">
            <div>
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-text font-bold block mb-6">
                My Membership
              </span>
              
              <div className="mb-6">
                <h3 className="font-serif text-3xl font-bold text-[#C9A227] mb-1">
                  {currentTier} Tier
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-sans text-4xl font-extrabold text-white">{daysLeft}</span>
                  <span className="font-sans text-xs uppercase tracking-widest text-muted-text font-light">
                    Days left
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 font-sans text-xs border-t border-white/5 pt-4 mb-6">
                  <div>
                    <span className="text-muted-text block mb-1">Next Renewal Date:</span>
                    <span className="font-semibold text-white">{userData?.membership?.nextRenewal}</span>
                  </div>
                  <div>
                    <span className="text-muted-text block mb-1">Gym Access Level:</span>
                    <span className="font-semibold text-white">
                      {isBasic ? 'Weekdays Only' : '24/7 Access'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Benefits checklist based on actual user benefits */}
              <div>
                <h4 className="font-serif text-sm font-bold text-white mb-3 uppercase tracking-wider">Plan Benefits</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans text-xs text-white/80">
                  {activeBenefits.length > 0 ? (
                    activeBenefits.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-muted-text italic">Select a plan from the home page.</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Member Settings Card */}
        <div className="bg-[#111111]/85 backdrop-blur-md border border-white/5 p-8 rounded-2xl shadow-2xl">
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-muted-text font-bold block mb-6">
            Account Preferences
          </span>

          <form onSubmit={handleSave} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2 text-left">
                <label className="font-sans text-xs uppercase tracking-widest text-white/90 font-bold">
                  Member Display Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#161616] border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-all rounded-xl"
                  required
                />
              </div>

              <div className="flex flex-col gap-2 text-left">
                <label className="font-sans text-xs uppercase tracking-widest text-white/90 font-bold">
                  Contact Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-[#161616] border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-all rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <CustomDropdown
                label="Primary Fitness Focus"
                value={workoutGoals}
                onChange={(val) => setWorkoutGoals(val)}
                options={[
                  'CrossFit & Conditioning',
                  'Weight Training & Hypertrophy',
                  'Kettlebell & Functional Mobility',
                  'Personal Training & Diet Transformation'
                ]}
              />

              <CustomDropdown
                label="Profile Directory Privacy"
                value={privacy}
                onChange={(val) => setPrivacy(val)}
                options={[
                  { label: 'Private (Restricted to Trainers & Staff)', value: 'private' },
                  { label: 'Community Roster Visible', value: 'public' }
                ]}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3 mt-4">
                <input
                  type="checkbox"
                  id="notifications"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="w-4 h-4 accent-[#22C55E] cursor-pointer rounded border-white/10 bg-[#161616]"
                />
                <label htmlFor="notifications" className="font-sans text-xs text-white/70 cursor-pointer select-none font-bold uppercase tracking-wider">
                  Enable SMS & WhatsApp reminders
                </label>
              </div>
            </div>

            <div className="flex gap-4 pt-6 border-t border-white/5">
              <button
                type="submit"
                disabled={isSaving}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-black font-bold px-8 py-3.5 text-xs uppercase tracking-widest rounded-xl shadow-[0_0_15px_rgba(34,197,94,0.3)] flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300"
              >
                {isSaving ? 'Saving...' : 'Save Settings'}
              </button>
              
              <button
                type="button"
                onClick={onLogout}
                className="border border-red-500/30 hover:border-red-500 text-red-400 font-bold px-6 py-3.5 text-xs uppercase tracking-widest rounded-xl flex items-center gap-2 cursor-pointer ml-auto hover:bg-red-500/10 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <LogOut className="w-4 h-4" />
                Logout Account
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
