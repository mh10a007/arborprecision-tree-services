import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownOption {
  id: string;
  label: string;
  description?: string;
  action?: () => void;
}

export interface DropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export default function DropdownComponent({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  className = ""
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.id === value);

  const handleSelect = (option: DropdownOption) => {
    onChange(option.id);
    if (option.action) {
      option.action();
    }
    setIsOpen(false);
  };

  return (
    <div className={`relative w-full ${className}`} ref={dropdownRef}>
      {/* Dropdown Button */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.99 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber focus:ring-2 focus:ring-amber/30 transition-all duration-300 text-white flex items-center justify-between group hover:bg-white/10 hover:border-amber/50 cursor-pointer"
      >
        <span className={selectedOption ? "text-white font-bold uppercase text-xs tracking-wider" : "text-white/50 font-bold uppercase text-xs tracking-wider"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 text-amber/40 group-hover:text-amber transition-colors duration-300" />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 w-full mt-2 rounded-xl border border-white/[0.15] overflow-hidden shadow-2xl bg-gradient-to-br from-[#1a221d] to-[#131916] backdrop-blur-2xl"
          >
            {options.map((option, index) => (
              <motion.button
                type="button"
                key={option.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                onClick={() => handleSelect(option)}
                className={`w-full px-6 py-4 text-left transition-all duration-200 text-white/80 hover:text-amber flex items-center justify-between group cursor-pointer ${index !== options.length - 1 ? 'border-b border-white/[0.05]' : ''
                  }`}
              >
                <div>
                  <div className="font-bold text-xs uppercase tracking-wider">{option.label}</div>
                  {option.description && (
                    <div className="text-[10px] uppercase tracking-widest text-white/40 group-hover:text-amber/60 mt-1 transition-colors">
                      {option.description}
                    </div>
                  )}
                </div>
                {value === option.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <Check className="w-5 h-5 text-amber" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
