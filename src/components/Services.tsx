import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MoveHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

export const servicesData = [
  {
    slug: "tree-removal",
    title: "Tree Removal",
    description: "Surgical removal of hazardous or unwanted trees using advanced rigging and crane systems.",
    highlights: ["Crane-assisted precision", "Zero property damage", "Same-day cleanup"],
    image: "https://images.unsplash.com/photo-1598902108854-d6f02e9f3e95?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before1/800/600",
    after: "https://picsum.photos/seed/after1/800/600",
    fullDescription: "Our tree removal service uses state-of-the-art rigging systems and crane-assisted techniques to safely remove trees of any size, even in the tightest residential spaces. Every job is engineered for zero property damage with full same-day cleanup included.",
    processImages: [
      { src: "https://images.unsplash.com/photo-1598902108854-d6f02e9f3e95?w=800&h=500&fit=crop", caption: "Site assessment and safety perimeter setup" },
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=500&fit=crop", caption: "Crane-assisted limb removal from top down" },
      { src: "https://images.unsplash.com/photo-1516214104703-d870798883c5?w=800&h=500&fit=crop", caption: "Controlled trunk sectioning and lowering" },
      { src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop", caption: "Complete cleanup and debris hauling" },
    ],
  },
  {
    slug: "emergency-storm-response",
    title: "Emergency Storm Response",
    description: "24/7 rapid deployment for storm-damaged trees blocking access or threatening structures.",
    highlights: ["24/7 availability", "45-min response time", "Insurance coordination"],
    image: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before2/800/600",
    after: "https://picsum.photos/seed/after2/800/600",
    fullDescription: "When storms strike, our emergency response team deploys within 45 minutes. We handle everything from fallen trees blocking driveways to hazardous limbs threatening your home. Our team coordinates directly with your insurance company for seamless claims processing.",
    processImages: [
      { src: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=500&fit=crop", caption: "Emergency dispatch and rapid mobilization" },
      { src: "https://images.unsplash.com/photo-1509803874385-db7c23652552?w=800&h=500&fit=crop", caption: "Hazard assessment and area securing" },
      { src: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=500&fit=crop", caption: "Debris clearing and access restoration" },
      { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=500&fit=crop", caption: "Final inspection and insurance documentation" },
    ],
  },
  {
    slug: "stump-grinding",
    title: "Stump Grinding",
    description: "Deep-soil grinding that eliminates roots and prepares the ground for immediate replanting.",
    highlights: ["Below-grade grinding", "Root elimination", "Soil-ready finish"],
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before3/800/600",
    after: "https://picsum.photos/seed/after3/800/600",
    fullDescription: "Our stump grinding service goes beyond surface removal. We grind below grade and eliminate root systems, leaving your soil prepped and ready for replanting, paving, or landscaping. Clean, fast, and thorough.",
    processImages: [
      { src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop", caption: "Stump and root system evaluation" },
      { src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=500&fit=crop", caption: "Below-grade grinding with industrial equipment" },
      { src: "https://images.unsplash.com/photo-1501004318855-fce734db73ab?w=800&h=500&fit=crop", caption: "Root removal and soil leveling" },
      { src: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&h=500&fit=crop", caption: "Final grading and replant preparation" },
    ],
  },
  {
    slug: "land-clearing",
    title: "Land Clearing",
    description: "High-volume vegetation removal for new construction or fire safety buffers.",
    highlights: ["Heavy machinery fleet", "Eco-friendly disposal", "Permit assistance"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before4/800/600",
    after: "https://picsum.photos/seed/after4/800/600",
    fullDescription: "From residential lots to multi-acre commercial parcels, our land clearing service handles high-volume vegetation removal with precision. We maintain eco-friendly disposal practices and assist with local permit requirements.",
    processImages: [
      { src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=500&fit=crop", caption: "Land survey and vegetation mapping" },
      { src: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&h=500&fit=crop", caption: "Heavy machinery deployment and clearing" },
      { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=500&fit=crop", caption: "Eco-friendly debris processing" },
      { src: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&h=500&fit=crop", caption: "Final grading and site handoff" },
    ],
  },
];

const ComparisonSlider = ({ before, after }: { before: string; after: string }) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pos)));
  };

  return (
    <div
      className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover" style={{ minWidth: `${100 / (sliderPos / 100)}%` }} referrerPolicy="no-referrer" loading="lazy" />
      </div>
      <div className="absolute top-0 bottom-0" style={{ left: `${sliderPos}%` }}>
        <div className="absolute top-0 bottom-0 w-0.5 bg-amber -translate-x-1/2" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-amber flex items-center justify-center shadow-lg shadow-amber/30">
          <MoveHorizontal className="w-5 h-5 text-charcoal" />
        </div>
      </div>
      <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">Before</div>
      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">After</div>
    </div>
  );
};

export const Services = () => {
  return (
    <section id="services" className="py-24 px-4 max-w-7xl mx-auto space-y-12">
      <motion.div
        className="text-center space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
      >
        <motion.h2
          className="text-4xl md:text-6xl font-black uppercase tracking-tight"
          variants={fadeInUp}
        >
          <span className="text-white">Our</span>{' '}
          <span className="text-amber">Services</span>
        </motion.h2>
        <motion.p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase" variants={fadeInUp}>
          Proven results across every vertical of arboreal management.
        </motion.p>
      </motion.div>

      <div className="space-y-6">
        {servicesData.map((service, i) => (
          <motion.div
            key={i}
            id={service.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 0.86, 0.39, 0.96] }}
            className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/[0.15] p-6 md:p-10 flex flex-col md:flex-row gap-10 items-center"
          >
            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold uppercase tracking-tight">{service.title}</h3>
                <p className="text-white/60 leading-relaxed">{service.description}</p>
              </div>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {service.highlights.map((h, j) => (
                  <div key={j} className="flex items-center gap-1.5 bg-white/[0.05] border border-white/[0.1] rounded-full px-3 py-1">
                    <CheckCircle2 className="w-3 h-3 text-amber" aria-hidden="true" />
                    <span className="text-[11px] font-medium text-white/70">{h}</span>
                  </div>
                ))}
              </div>

              <Link
                to={`/services/${service.slug}`}
                className="text-amber font-bold uppercase text-sm tracking-widest flex items-center gap-2 group cursor-pointer hover:text-white transition-colors duration-200"
              >
                View Service Details
                <div className="w-8 h-[1px] bg-amber group-hover:w-12 transition-all duration-200" aria-hidden="true" />
              </Link>
            </div>

            <div className="w-full md:w-1/2">
              <ComparisonSlider before={service.before} after={service.after} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
