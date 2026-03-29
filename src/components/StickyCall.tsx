import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export const StickyCall = () => {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  // On non-home pages: always visible. On home page: only after scrolling past hero.
  const isVisible = isHomePage ? scrolledPastHero : true;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.5, x: -20 }}
          className="fixed bottom-8 left-8 z-50 flex flex-col gap-4"
        >
          <a
            href="tel:+1555TREE"
            className="w-16 h-16 bg-amber rounded-full flex items-center justify-center shadow-2xl shadow-amber/40 group relative cursor-pointer"
            aria-label="Call emergency line"
          >
            <div className="absolute inset-0 bg-amber rounded-full animate-ping opacity-20" aria-hidden="true" />
            <img src="/img/phone.png" alt="Phone" className="w-8 h-8 group-hover:brightness-110 transition-all duration-200" aria-hidden="true" />

            <div className="absolute left-full ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none" aria-hidden="true">
              <div className="glass px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">
                Call Emergency Line
              </div>
            </div>
          </a>

          <button className="w-16 h-16 glass rounded-full flex items-center justify-center group relative cursor-pointer" aria-label="Start AI chat">
            <img src="/img/msg.png" alt="Message" className="w-8 h-8 group-hover:brightness-110 transition-all duration-200" aria-hidden="true" />
            <div className="absolute left-full ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none" aria-hidden="true">
              <div className="glass px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">
                Chat with AI
              </div>
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
