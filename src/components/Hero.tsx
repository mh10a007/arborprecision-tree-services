import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowDown } from 'lucide-react';
import { MovingBorderButton } from './ui/moving-border';

export const Hero = () => {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <video
          src="/vid/video_2026-02-26_19-46-32.mp4"
          poster="/img/frame-1 (1).png"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        />
        {/* Bottom transition gradient to smoothly pass into the next section */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#121212] to-transparent" aria-hidden="true" />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10 w-full mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black uppercase leading-[0.9] drop-shadow-2xl">
            Precision <br />
            <span className="text-amber">Tree Removal</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-xl mx-auto font-light tracking-wide drop-shadow-md">
            Safe. Fast. Precise.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <MovingBorderButton
            as="a"
            href="tel:+1555TREE"
            borderRadius="1.75rem"
            containerClassName="h-12 w-fit inline-flex"
            className="bg-charcoal/80 backdrop-blur-md border-white/20 font-bold uppercase tracking-widest text-sm px-6"
            borderClassName="bg-[radial-gradient(var(--color-amber)_40%,transparent_60%)]"
            duration={3000}
          >
            <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
            Emergency Call
          </MovingBorderButton>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 cursor-pointer hover:text-white transition-colors duration-200 z-20"
        onClick={scrollToAbout}
        aria-label="Scroll to About Us section"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
};
