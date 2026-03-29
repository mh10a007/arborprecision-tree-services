import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../components/Services';
import { Navbar } from '../components/Navbar';
import ElegantCarousel from '../components/ui/elegant-carousel';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

export const ServiceDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find(s => s.slug === slug);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-black text-white">Service Not Found</h1>
          <Link to="/" className="text-amber hover:text-white transition-colors">← Back to Home</Link>
        </div>
      </div>
    );
  }

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % service.processImages.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + service.processImages.length) % service.processImages.length);

  const currentStep = service.processImages[currentImage];

  return (
    <div className="min-h-screen bg-charcoal selection:bg-amber selection:text-charcoal" style={{ background: 'linear-gradient(180deg, #121212 0%, #131916 30%, #151d18 50%, #131916 70%, #121212 100%)' }}>
      <Navbar />

      <main className="pt-28 pb-12 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-amber transition-colors duration-200 text-sm font-medium">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            className="space-y-4 mb-12 flex flex-col items-center text-center"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="text-4xl md:text-7xl font-black uppercase"
              variants={fadeInUp}
            >
              <span className="text-white">{service.title.split(' ')[0]}</span>{' '}
              <span className="text-amber">{service.title.split(' ').slice(1).join(' ') || ''}</span>
            </motion.h1>
            <motion.p
              className="text-white/50 text-lg md:text-xl max-w-3xl leading-relaxed mx-auto"
              variants={fadeInUp}
            >
              {service.fullDescription}
            </motion.p>
          </motion.div>

          {/* Image Carousel */}
          <motion.div
            className="mb-12 bg-white/[0.02] border border-white/5 rounded-3xl p-4 md:p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <ElegantCarousel
              slides={service.processImages.map((step, i) => ({
                title: `Step ${i + 1}`,
                subtitle: `${service.title} Process`,
                description: step.caption,
                accent: '#f59e0b',
                imageUrl: step.src,
              }))}
            />
          </motion.div>

          {/* Highlights grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {service.highlights.map((h, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/[0.15] p-6 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-amber" />
                </div>
                <span className="text-white font-bold text-lg">{h}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA — only for tree-removal */}
          {slug === 'tree-removal' && (
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <Link
                to="/"
                onClick={() => setTimeout(() => document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' }), 100)}
                className="inline-block bg-amber text-charcoal px-8 py-4 rounded-full font-black uppercase tracking-widest hover:brightness-110 transition-all duration-200"
              >
                Get a Free Estimate
              </Link>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};
