import React from 'react';
import { X, Dumbbell } from 'lucide-react';

export default function MobileMenu({
  isOpen,
  onClose,
  currentTab,
  setCurrentTab,
  onOpenAuth
}) {
  if (!isOpen) return null;

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'membership', label: 'Membership' },
    { id: 'trainers', label: 'Trainers' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id) => {
    setCurrentTab(id);
    onClose();
    
    // Smooth scroll to section
    if (['about', 'trainers', 'gallery', 'contact'].includes(id)) {
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden bg-charcoal/95 backdrop-blur-md flex flex-col justify-between p-6 transition-all duration-300">
      {/* Top Header inside menu */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Dumbbell className="w-6 h-6 text-gold" />
          <span className="font-serif text-xl tracking-widest font-bold text-cream">
            SAI FITNESS
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-cream hover:text-gold p-2 cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-6.5 h-6.5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-6 items-center my-auto">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => handleNavClick(link.id)}
            className={`font-sans text-lg tracking-widest uppercase py-2 cursor-pointer hover:text-gold transition-colors ${
              currentTab === link.id ? 'text-gold font-medium' : 'text-cream/80'
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>

      {/* CTAs at Bottom */}
      <div className="flex flex-col gap-4 w-full">
        <button
          onClick={() => {
            onClose();
            onOpenAuth('login');
          }}
          className="w-full border border-gold/30 hover:border-gold text-cream py-3.5 tracking-widest uppercase text-xs font-medium cursor-pointer transition-colors"
        >
          Login
        </button>
        <button
          onClick={() => {
            onClose();
            onOpenAuth('signup');
          }}
          className="w-full gold-btn py-4 tracking-widest uppercase text-xs font-semibold cursor-pointer shadow-gold"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
