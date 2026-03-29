import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustedBadges } from './components/TrustedBadges';
import { AboutUs } from './components/AboutUs';
import { Services } from './components/Services';
import { PriceEstimator } from './components/PriceEstimator';
import { PremiumTestimonials } from './components/ui/premium-testimonials';
import { SuccessMap } from './components/SuccessMap';
import { ContactSection } from './components/ContactSection';

import FAQWithSpiral from './components/ui/faq-section';

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal selection:bg-amber selection:text-charcoal">
      <Navbar />

      <main style={{ background: 'linear-gradient(180deg, #121212 0%, #121212 10%, #131916 20%, #121212 30%, #121212 40%, #131916 50%, #141a16 55%, #151d18 60%, #141a16 65%, #131916 70%, #121212 80%, #131916 90%, #121212 100%)' }}>
        <Hero />
        <TrustedBadges />
        <AboutUs />
        <Services />
        <div className="border-t border-white/5 w-full" />
        <PriceEstimator />
        <div className="border-t border-white/5 w-full" />
        <PremiumTestimonials />
        <div className="border-t border-white/5 w-full" />
        <SuccessMap />
        <div className="border-t border-white/5 w-full" />
        <FAQWithSpiral />
        <div className="border-t border-white/5 w-full" />
        <ContactSection />
      </main>


    </div>
  );
}
