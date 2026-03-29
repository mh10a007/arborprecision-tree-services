import React from 'react';
import { motion } from 'framer-motion';
import { InfiniteSlider } from './ui/infinite-slider';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const crewImages = [
  "https://picsum.photos/seed/crew1/400/300",
  "https://picsum.photos/seed/crew2/400/300",
  "https://picsum.photos/seed/crew3/400/300",
  "https://picsum.photos/seed/crew4/400/300",
];

const clientImages = [
  "https://picsum.photos/seed/yard1/400/300",
  "https://picsum.photos/seed/yard2/400/300",
  "https://picsum.photos/seed/yard3/400/300",
  "https://picsum.photos/seed/yard4/400/300",
];

export const AboutUs = () => {
  return (
    <section id="about" className="relative py-20 overflow-hidden">
      {/* Text content */}
      <motion.div
        className="max-w-7xl mx-auto px-4 text-center relative z-10 mb-10 shrink-0"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.h2
          className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4"
          variants={fadeInUp}
        >
          <span className="text-white">About</span>{' '}
          <span className="text-amber">Us</span>
        </motion.h2>
        <motion.p
          className="text-white/50 max-w-2xl mx-auto leading-relaxed"
          variants={fadeInUp}
        >
          ArborPrecision is a premier arboreal management firm dedicated to the intersection of heavy machinery and surgical precision. Founded on the principles of safety, speed, and environmental stewardship, we provide high-performance tree removal and emergency response services for residential and commercial estates.
        </motion.p>
      </motion.div>

      {/* Ticker rows — styled like TrustedBadges using InfiniteSlider */}
      <div className="space-y-4 overflow-hidden">
        {/* Row 1: Crew Action (reverse direction, slide in from left) */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-5xl mx-auto px-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <InfiniteSlider gap={16} duration={35} durationOnHover={70} reverse>
            {crewImages.map((src, i) => (
              <div key={i} className="w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10 opacity-60 hover:opacity-100 transition-opacity duration-300">
                <img src={src} alt={`ArborPrecision crew ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
              </div>
            ))}
          </InfiniteSlider>
        </motion.div>

        {/* Row 2: Happy Clients (normal direction, slide in from right) */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-5xl mx-auto px-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <InfiniteSlider gap={16} duration={35} durationOnHover={70}>
            {clientImages.map((src, i) => (
              <div key={i} className="w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10 opacity-60 hover:opacity-100 transition-opacity duration-300">
                <img src={src} alt={`Client yard ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
              </div>
            ))}
          </InfiniteSlider>
        </motion.div>
      </div>
    </section>
  );
};
