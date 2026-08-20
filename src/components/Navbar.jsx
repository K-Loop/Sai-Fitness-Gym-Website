import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function NavLink({ link, isActive, onClick, isMobile = false }) {
  return (
    <button
      onClick={onClick}
      className={`font-sans uppercase cursor-pointer relative transition-all duration-300 outline-none hover:scale-105 active:scale-95 group font-bold ${
        isMobile ? 'text-[13px] tracking-[0.25em] py-2 px-5' : 'text-[11px] tracking-[0.25em] py-1.5 px-3.5'
      }`}
      style={{
        color: isActive ? '#22C55E' : 'white',
        textShadow: isActive ? '0 0 12px rgba(34,197,94,0.5)' : 'none'
      }}
    >
      <span className="relative z-10">{link.label}</span>
      
      {/* Corner Brackets */}
      <div className={`absolute inset-0 pointer-events-none transition-all duration-300 ${
        isActive 
          ? 'opacity-100 scale-100' 
          : 'opacity-0 scale-90 group-hover:opacity-40 group-hover:scale-95'
      }`}>
        {/* Top Left */}
        <div className={`absolute border-t border-l border-[#22C55E] transition-all duration-300 ${
          isMobile 
            ? isActive ? 'top-[-8px] left-[-8px] w-2 h-2 border-t-2 border-l-2' : 'top-0 left-0 w-2 h-2 border-t-2 border-l-2'
            : isActive ? 'top-[-6px] left-[-6px] w-1.5 h-1.5 border-t-[1.5px] border-l-[1.5px]' : 'top-0 left-0 w-1.5 h-1.5 border-t-[1.5px] border-l-[1.5px]'
        }`} />
        {/* Top Right */}
        <div className={`absolute border-t border-r border-[#22C55E] transition-all duration-300 ${
          isMobile 
            ? isActive ? 'top-[-8px] right-[-8px] w-2 h-2 border-t-2 border-r-2' : 'top-0 right-0 w-2 h-2 border-t-2 border-r-2'
            : isActive ? 'top-[-6px] right-[-6px] w-1.5 h-1.5 border-t-[1.5px] border-r-[1.5px]' : 'top-0 right-0 w-1.5 h-1.5 border-t-[1.5px] border-r-[1.5px]'
        }`} />
        {/* Bottom Left */}
        <div className={`absolute border-b border-l border-[#22C55E] transition-all duration-300 ${
          isMobile 
            ? isActive ? 'bottom-[-8px] left-[-8px] w-2 h-2 border-b-2 border-l-2' : 'bottom-0 left-0 w-2 h-2 border-b-2 border-l-2'
            : isActive ? 'bottom-[-6px] left-[-6px] w-1.5 h-1.5 border-b-[1.5px] border-l-[1.5px]' : 'bottom-0 left-0 w-1.5 h-1.5 border-b-[1.5px] border-l-[1.5px]'
        }`} />
        {/* Bottom Right */}
        <div className={`absolute border-b border-r border-[#22C55E] transition-all duration-300 ${
          isMobile 
            ? isActive ? 'bottom-[-8px] right-[-8px] w-2 h-2 border-b-2 border-r-2' : 'bottom-0 right-0 w-2 h-2 border-b-2 border-r-2'
            : isActive ? 'bottom-[-6px] right-[-6px] w-1.5 h-1.5 border-b-[1.5px] border-r-[1.5px]' : 'bottom-0 right-0 w-1.5 h-1.5 border-b-[1.5px] border-r-[1.5px]'
        }`} />
      </div>
    </button>
  );
}

export default function Navbar({
  isAuthenticated,
  userData,
  currentTab,
  setCurrentTab,
  onOpenAuth,
  onLogout,
  activeSection
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'membership', label: 'Membership' },
    { id: 'contact', label: 'Contact' }
  ];

  // Handle sticky states on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  const handleNavClick = (id) => {
    setMobileOpen(false);
    
    if (id === 'profile') {
      setCurrentTab('profile');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentTab('home');
    
    // Smooth scroll to the target ID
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

  const isLinkActive = (id) => {
    if (currentTab === 'profile') return false;
    return activeSection === id;
  };

  return (
    <header className={`fixed top-0 left-0 z-40 w-full transition-all duration-700 ${
      isScrolled 
        ? 'bg-black/95 backdrop-blur-md border-b border-white/10 shadow-2xl' 
        : 'bg-transparent border-b border-transparent'
    }`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      {/* Absolute Left Slanted Brand Logo Block pinned to screen boundary */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-[170px] md:w-[230px] flex items-center pl-4 md:pl-8 select-none overflow-visible z-10 pointer-events-auto"
      >
        <div 
          className="absolute inset-y-0 left-0 right-0 bg-[#22C55E] clip-slant transition-all duration-700 z-0"
          style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          <div className="absolute inset-0 right-[2.5px] bg-black clip-slant overflow-hidden">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-50 filter brightness-95 saturate-150"
            >
              <source src="/redsmoke.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 via-transparent to-black/85" />
          </div>
        </div>
        
        <button 
          onClick={() => handleNavClick('home')} 
          className="relative z-10 flex items-center gap-1.5 md:gap-2 cursor-pointer group text-left outline-none py-2"
        >
          <Dumbbell className="w-4 h-4 md:w-5 md:h-5 text-[#22C55E] group-hover:rotate-45 transition-transform duration-300" />
          <span className="font-serif text-xs md:text-base tracking-[0.12em] font-black text-white">
            SAI FITNESS
          </span>
        </button>
      </div>

      <div 
        className={`max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-700 ${
          isScrolled ? 'h-16' : 'h-24'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Layout Spacer to reserve space for absolute left logo */}
        <div className="w-[145px] md:w-[210px] shrink-0 self-stretch pointer-events-none" />


        {/* Desktop Navigation links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              link={link}
              isActive={isLinkActive(link.id)}
              onClick={() => handleNavClick(link.id)}
            />
          ))}
        </nav>

        {/* Desktop CTA actions */}
        <div className="hidden lg:flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-6">
              {/* Profile Avatar / Name Button */}
              <button 
                onClick={() => handleNavClick('profile')}
                className={`flex items-center gap-2.5 py-1 px-3 border border-[#22C55E]/30 hover:border-[#22C55E] bg-[#22C55E]/10 rounded-lg transition-all cursor-pointer ${
                  currentTab === 'profile' ? 'border-[#22C55E] bg-[#22C55E]/20' : ''
                }`}
              >
                <div className="w-8 h-8 rounded-full border border-[#22C55E] bg-emerald-950 flex items-center justify-center font-bold text-[#22C55E] text-xs uppercase overflow-hidden">
                  {userData?.name?.substring(0, 1) || 'V'}
                </div>
                <span className="font-sans text-sm font-semibold tracking-wide text-white">{userData?.name}</span>
              </button>
              
              <button
                onClick={onLogout}
                className="px-4 py-2 text-xs uppercase tracking-widest font-sans rounded-lg border border-red-500/30 hover:border-red-500 text-red-400 flex items-center gap-1.5 cursor-pointer font-semibold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => onOpenAuth('login')}
                className="font-sans text-xs tracking-[0.2em] uppercase cursor-pointer text-white hover:text-[#22C55E] transition-colors px-3 py-2 font-semibold outline-none"
              >
                Login
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-black px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-sans rounded-xl font-bold cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white hover:text-[#22C55E] p-2 cursor-pointer outline-none transition-colors duration-300"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-x-0 bottom-0 z-50 lg:hidden bg-black/95 backdrop-blur-lg flex flex-col justify-between p-8 border-t border-white/10 shadow-2xl text-center"
            style={{ top: isScrolled ? '64px' : '96px' }}
          >
            <nav className="flex flex-col gap-6 items-center my-auto">
              {navLinks.map((link) => (
                <NavLink
                  key={link.id}
                  link={link}
                  isActive={isLinkActive(link.id)}
                  onClick={() => handleNavClick(link.id)}
                  isMobile={true}
                />
              ))}
              
              {isAuthenticated && (
                <button
                  onClick={() => handleNavClick('profile')}
                  className={`font-sans text-sm tracking-[0.2em] uppercase py-2 cursor-pointer transition-colors duration-300 font-bold border-t border-white/5 pt-4 w-full max-w-[200px] ${
                    currentTab === 'profile' ? 'text-[#22C55E]' : 'text-white/70 hover:text-[#22C55E]'
                  }`}
                >
                  Profile ({userData?.name})
                </button>
              )}
            </nav>

            {/* Action CTAs at bottom of mobile menu */}
            <div className="flex flex-col gap-4 w-full mt-auto pb-10">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  className="w-full border border-red-500/30 hover:border-red-500 text-red-400 py-3.5 tracking-[0.2em] uppercase text-xs font-bold rounded-xl cursor-pointer transition-all duration-300"
                >
                  Logout Account
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('login');
                    }}
                    className="w-full border border-white/15 hover:border-[#22C55E] text-white py-3.5 tracking-[0.2em] uppercase text-xs font-bold rounded-xl cursor-pointer transition-all duration-300"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('signup');
                    }}
                    className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-black py-3.5 tracking-[0.2em] uppercase text-xs font-bold rounded-xl cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
