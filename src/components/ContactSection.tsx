import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Check, Copy, TreePine, Instagram, Facebook, Twitter } from 'lucide-react';

const APP_EMAIL = 'ops@arborprecision.com';
const APP_PHONE = '+1 (555) ARBOR-PRO';
const APP_PHONE_2 = '+1 (555) TREE-911';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors cursor-pointer"
      aria-label={copied ? 'Copied' : 'Copy to clipboard'}
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-emerald-400" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-white/40" />
      )}
    </button>
  );
}

function ContactBox({ icon: Icon, title, description, children, className = '' }: {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className={`flex flex-col justify-between border-b border-white/10 md:border-r md:border-b-0 ${className}`}
    >
      <div className="bg-white/[0.03] flex items-center gap-x-3 border-b border-white/10 p-4">
        <Icon className="text-amber/60 w-5 h-5" strokeWidth={1.5} />
        <h3 className="text-lg font-bold tracking-wider text-white uppercase">{title}</h3>
      </div>
      <div className="flex items-center gap-x-2 p-6 py-10 min-h-[120px]">{children}</div>
      <div className="border-t border-white/10 p-4">
        <p className="text-white/40 text-sm">{description}</p>
      </div>
    </motion.div>
  );
}

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram', color: 'from-[#833AB4] via-[#FD1D1D] to-[#F77737]' },
  { icon: Facebook, href: '#', label: 'Facebook', color: 'from-[#1877F2] to-[#0C5DC7]' },
  { icon: Twitter, href: '#', label: 'Twitter', color: 'from-[#1DA1F2] to-[#0C85D0]' },
];

export const ContactSection = () => {
  return (
    <footer id="contact" className="pt-24 pb-0 border-t border-white/5">
      <motion.div
        className="max-w-6xl mx-auto px-4"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {/* Header */}
        <motion.div className="mb-12" variants={fadeInUp}>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-3">
            <span className="text-white">Contact</span>{' '}
            <span className="text-amber">Us</span>
          </h2>
          <p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase">Get in touch with the ArborPrecision team.</p>
        </motion.div>

        {/* Contact Cards */}
        <div className="border border-white/10 rounded-2xl overflow-hidden mb-16">
          <div className="grid md:grid-cols-3">
            <ContactBox icon={Mail} title="Email" description="We respond to all emails within 24 hours.">
              <a href={`mailto:${APP_EMAIL}`} className="font-mono text-base font-medium tracking-wide hover:underline text-white/80 hover:text-amber transition-colors">
                {APP_EMAIL}
              </a>
              <CopyButton text={APP_EMAIL} />
            </ContactBox>

            <ContactBox icon={MapPin} title="Office" description="Drop by our office for a chat.">
              <span className="font-mono text-base font-medium tracking-wide text-white/80">
                1200 Forest Drive, Suite 400, Austin, TX 78701
              </span>
            </ContactBox>

            <ContactBox icon={Phone} title="Phone" description="We're available Mon-Fri, 7am-7pm." className="border-b-0 md:border-r-0">
              <div className="space-y-2">
                <div className="flex items-center gap-x-2">
                  <a href="tel:+15551234567" className="font-mono text-base font-medium tracking-wide hover:underline text-white/80 hover:text-amber transition-colors">
                    {APP_PHONE}
                  </a>
                  <CopyButton text="+15551234567" />
                </div>
                <div className="flex items-center gap-x-2">
                  <a href="tel:+15558739111" className="font-mono text-base font-medium tracking-wide hover:underline text-white/80 hover:text-amber transition-colors">
                    {APP_PHONE_2}
                  </a>
                  <CopyButton text="+15558739111" />
                </div>
              </div>
            </ContactBox>
          </div>
        </div>

        {/* Social Cards — inspired by social-card component */}
        <motion.div className="mb-16" variants={fadeInUp}>
          <h3 className="text-2xl md:text-3xl font-black uppercase text-center mb-8">
            Find us <span className="text-amber">online</span>
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/[0.15] flex flex-col items-center justify-center gap-2 overflow-hidden transition-all duration-300 hover:scale-105 hover:border-amber/30"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <link.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white/60 group-hover:text-white transition-colors duration-300 relative z-10" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-colors duration-300 relative z-10">{link.label}</span>
              </a>
            ))}
          </div>
        </motion.div>


        {/* Bottom bar */}
        <div className="pt-8 pb-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            © 2026 ARBORPRECISION MECHANICAL. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 justify-center md:justify-end">
            <a href="#" className="hover:text-white cursor-pointer transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white cursor-pointer transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
