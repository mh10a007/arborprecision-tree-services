import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Zap, HardHat, CheckCircle2, Star } from 'lucide-react';
import { InfiniteSlider } from './ui/infinite-slider';

const badges = [
  { icon: ShieldCheck, text: "Fully Insured" },
  { icon: Award, text: "ISA Certified" },
  { icon: Zap, text: "Emergency Ready" },
  { icon: HardHat, text: "Safety First" },
  { icon: CheckCircle2, text: "Clean Guarantee" },
  { icon: Star, text: "Top Rated" },
];

export const TrustedBadges = () => {
  return (
    <div className="w-full py-8 md:py-12 border-y border-white/5">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-5xl mx-auto px-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <InfiniteSlider gap={64} duration={30} durationOnHover={60}>
          {badges.map((badge, i) => (
            <div key={i} className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-default select-none">
              <badge.icon className="w-5 h-5 md:w-6 md:h-6 text-amber" aria-hidden="true" />
              <span className="text-xs md:text-sm font-bold uppercase tracking-widest whitespace-nowrap text-white/80">{badge.text}</span>
            </div>
          ))}
        </InfiniteSlider>
      </motion.div>
    </div>
  );
};
