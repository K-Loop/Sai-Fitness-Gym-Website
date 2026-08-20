import React from 'react';
import { Dumbbell, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ isAuthenticated, setCurrentTab, onLogout }) {
  const handleNavClick = (id) => {
    if (id === 'profile') {
      setCurrentTab('profile');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    setCurrentTab('home');
    
    setTimeout(() => {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 100);
  };

  return (
    <footer className="bg-[#080808] text-white border-t border-white/5 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand column */}
        <div className="flex flex-col gap-4 text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E]">
              <Dumbbell className="w-4 h-4" />
            </div>
            <span className="font-sans text-base tracking-widest font-bold text-white">SAI FITNESS STUDIO</span>
          </div>
          <p className="font-sans text-xs text-[#22C55E] tracking-[0.2em] uppercase font-bold">
            STRONGER YOU, BETTER YOU
          </p>
          <p className="font-sans text-xs text-white/50 max-w-xs leading-relaxed">
            Professional gym facilities, CrossFit, weight training, kettlebell workouts & custom diet counseling in Otteri, Chennai.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-[#22C55E] transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-[#22C55E] transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-[#22C55E] transition-colors" aria-label="YouTube">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div className="text-left">
          <h4 className="font-sans text-[#22C55E] tracking-wider text-xs font-bold uppercase mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-3.5">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'membership', label: 'Membership Packages' },
              { id: 'contact', label: 'Contact Us' }
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className="font-sans text-sm text-white/50 hover:text-[#22C55E] transition-colors tracking-wide cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
            {isAuthenticated && (
              <>
                <li className="pt-2 border-t border-white/5">
                  <button
                    onClick={() => handleNavClick('profile')}
                    className="font-sans text-sm text-[#22C55E] hover:underline tracking-wide cursor-pointer font-semibold"
                  >
                    My Profile
                  </button>
                </li>
                <li>
                  <button
                    onClick={onLogout}
                    className="font-sans text-sm text-red-400 hover:text-red-300 tracking-wide cursor-pointer font-semibold"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
            <li className="pt-2 border-t border-white/5">
              <a
                href="/admin"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigateTo) {
                    onNavigateTo('/admin');
                  } else {
                    window.location.href = '/admin';
                  }
                }}
                className="font-sans text-xs text-[#22C55E] hover:underline transition-colors tracking-wide font-bold block text-left uppercase cursor-pointer"
              >
                Admin ERP Command →
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info from Brochure */}
        <div className="text-left">
          <h4 className="font-sans text-[#22C55E] tracking-wider text-xs font-bold uppercase mb-6">Studio Location</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
              <span className="font-sans text-sm text-white/70 leading-relaxed">
                2/140, Konnur High Road, Otteri, Chennai - 600010
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span className="font-sans text-sm text-white/70 font-mono">9940412124 / 7 066 066 966</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span className="font-sans text-sm text-white/70">contact@saifitness.com</span>
            </li>
          </ul>
        </div>

        {/* Operating Hours */}
        <div className="text-left">
          <h4 className="font-sans text-[#22C55E] tracking-wider text-xs font-bold uppercase mb-6">Gym Timings</h4>
          <ul className="flex flex-col gap-3 font-sans text-sm text-white/50">
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Morning</span>
              <span className="text-white font-medium">5:30 AM — 11:30 AM</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Evening</span>
              <span className="text-white font-medium">4:30 PM — 10:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span>
              <span className="text-[#22C55E] font-medium">6:00 AM — 1:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans text-xs text-white/40">
          © 2026 SAI FITNESS STUDIO. All rights reserved. 2/140 Konnur High Rd, Otteri, Chennai - 600010.
        </p>
        <div className="flex gap-6 text-xs text-white/40">
          <a href="#privacy" className="hover:text-[#22C55E] transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-[#22C55E] transition-colors">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}
