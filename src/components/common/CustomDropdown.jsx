import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomDropdown({
  options = [],
  value,
  onChange,
  placeholder = 'Select an option',
  label,
  className = '',
  buttonClassName = '',
  dropdownClassName = '',
  disabled = false
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Normalize options array to { label, value } format
  const normalizedOptions = options.map(opt => {
    if (typeof opt === 'object' && opt !== null) {
      return { label: opt.label ?? opt.value, value: opt.value ?? opt.label };
    }
    return { label: String(opt), value: String(opt) };
  });

  const selectedOption = normalizedOptions.find(opt => opt.value === value);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleSelect = (optValue) => {
    onChange(optValue);
    setIsOpen(false);
  };

  return (
    <div className={`relative flex flex-col gap-1.5 text-left w-full ${className}`} ref={dropdownRef}>
      {label && (
        <label className="font-sans text-[10px] uppercase tracking-wider text-white/40 font-bold block">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-3 bg-[#161616] border transition-all duration-200 text-left flex items-center justify-between text-xs text-white rounded-xl outline-none cursor-pointer select-none ${
          isOpen
            ? 'border-[#22C55E] shadow-[0_0_15px_rgba(34,197,94,0.15)]'
            : 'border-white/10 hover:border-white/20'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${buttonClassName}`}
      >
        <span className={selectedOption ? 'text-white font-medium truncate' : 'text-white/30 truncate'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-white/50 shrink-0 ml-2 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#22C55E]' : ''
          }`}
        />
      </button>

      {/* Animated Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className={`absolute top-full left-0 right-0 z-50 bg-[#141414] border border-white/10 rounded-xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto py-1 backdrop-blur-xl ${dropdownClassName}`}
          >
            {normalizedOptions.map((opt, idx) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full px-4 py-2.5 text-xs text-left flex items-center justify-between transition-colors cursor-pointer select-none ${
                    isSelected
                      ? 'bg-[#22C55E]/15 text-[#22C55E] font-semibold'
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="truncate mr-2">{opt.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />}
                </button>
              );
            })}
            {normalizedOptions.length === 0 && (
              <div className="px-4 py-3 text-xs text-white/30 text-center">No options available</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
