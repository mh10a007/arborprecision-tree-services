import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TreePine, Zap, Home, ShieldAlert, Info, ImagePlus, Video, ChevronDown, Camera, MapPin, Calculator, Phone, Plus, Minus, MoveRight, HardHat, Upload, Loader2, X } from 'lucide-react';
import { cn } from '../lib/utils';
import DropdownComponent from './ui/dropdown-01';
import emailjs from '@emailjs/browser';
import { supabase } from '../lib/supabaseClient';

import SendButton from './ui/send-button';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

type TreeSize = 'S' | 'M' | 'L' | 'XL';

export const PriceEstimator = () => {
  const [size, setSize] = useState<TreeSize>('M');
  const [multipliers, setMultipliers] = useState({
    powerLines: false,
    nearHouse: false,
    limitedAccess: false,
    unstable: false,
  });
  const [selectedService, setSelectedService] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const basePrices: Record<TreeSize, number> = {
    S: 350,
    M: 800,
    L: 1200,
    XL: 2000,
  };

  const estimate = useMemo(() => {
    let total = basePrices[size];
    if (multipliers.powerLines) total *= 1.4;
    if (multipliers.nearHouse) total *= 1.2;
    if (multipliers.limitedAccess) total *= 1.2;
    if (multipliers.unstable) total *= 1.25;
    return Math.round(total);
  }, [size, multipliers]);

  const uploadFiles = async (files: File[]) => {
    if (!supabase) {
      console.warn("Supabase credentials not found. Skipping file upload layer.");
      return [];
    }

    const uploadedUrls: string[] = [];
    for (const file of files) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      // Upload to 'estimates' bucket
      const { error } = await supabase.storage.from('estimates').upload(filePath, file);

      if (error) {
        console.error("Supabase Upload Error:", error);
        continue;
      }

      const { data } = supabase.storage.from('estimates').getPublicUrl(filePath);
      if (data && data.publicUrl) {
        uploadedUrls.push(data.publicUrl);
      }
    }
    return uploadedUrls;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsUploading(true);

    try {
      const form = e.currentTarget;

      // 🚨 IMPORTANT: You must replace these 3 placeholder strings with your actual EmailJS credentials
      // 1. Create a free account at https://emailjs.com
      // 2. Add an Email Service (e.g. Gmail) -> That's your SERVICE_ID
      // 3. Create an Email Template -> That's your TEMPLATE_ID
      // 4. Go to Account -> General to get your PUBLIC_KEY

      const SERVICE_ID = 'service_h7hhz1n';
      const TEMPLATE_ID = 'template_7e9x9fs';
      const PUBLIC_KEY = 'I-UfyXi2K3eUaxg3r';

      // 1. Upload files to Supabase first if any exist
      const filesToUpload = [...attachedFiles];

      const uploadedUrls = await uploadFiles(filesToUpload);
      const attachmentText = uploadedUrls.length > 0
        ? uploadedUrls.join(' \n\n ')
        : 'No files attached';

      // 2. Build JSON params for EmailJS instead of trying to push physical files
      const templateParams = {
        name: (form.elements.namedItem('name') as HTMLInputElement).value,
        phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
        address: (form.elements.namedItem('address') as HTMLInputElement).value,
        service_type: selectedService,
        description: (form.elements.namedItem('description') as HTMLTextAreaElement).value,
        calculated_estimate: `$${estimate}`,
        tree_size: size,
        risk_multipliers: Object.entries(multipliers).filter(([_, v]) => v).map(([k]) => k).join(', ') || 'None',
        display_tree_removal: selectedService === 'tree-removal' ? 'table-row' : 'none',
        display_tree_removal_cell: selectedService === 'tree-removal' ? 'table-cell' : 'none',
        reply_to: 'ops@arborprecision.com',
        attachment_urls: attachmentText
      };

      // 3. Send securely
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        { publicKey: PUBLIC_KEY }
      );

      setSubmitted(true);
    } catch (err: any) {
      console.error('EmailJS Error:', err);
      if (err.status === 413 || (err.text && err.text.includes("too large"))) {
        alert("The files were still considered too large. Please remove attachments.");
      } else {
        alert('There was an error sending your message. Please try again or contact us directly.');
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachedFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
    // Clear input so selecting the same file twice triggers onChange
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (indexToRemove: number) => {
    setAttachedFiles(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  return (
    <section id="estimator" className="py-24 px-4 max-w-7xl mx-auto space-y-12">
      <motion.div
        className="text-center space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeInUp}
      >
        <motion.h2
          className="text-4xl md:text-6xl font-black uppercase"
          variants={fadeInUp}
        >
          <span className="text-white">Make a</span>{' '}
          <span className="text-amber">service request</span>
        </motion.h2>
        <motion.p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase mt-4" variants={fadeInUp}>
          Get an instant price estimate and securely upload your project details.
        </motion.p>
      </motion.div>

      <motion.div
        className="max-w-5xl mx-auto bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/[0.15] overflow-hidden flex flex-col md:flex-row"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeInUp}
      >
        <div className="flex-1 p-8 md:p-12 space-y-8">
          <div className="space-y-2">
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Project <span className="text-amber">Estimator</span>
            </h3>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-black">Professional assessment tool</p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col gap-5">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">Select Tree Size</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'S', label: 'Small', desc: 'Under 15ft', iconSize: 'w-4 h-4' },
                  { id: 'M', label: 'Medium', desc: '15ft - 30ft', iconSize: 'w-6 h-6' },
                  { id: 'L', label: 'Large', desc: '30ft - 60ft', iconSize: 'w-8 h-8' },
                  { id: 'XL', label: 'Massive', desc: 'Over 60ft', iconSize: 'w-10 h-10' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSize(s.id as TreeSize)}
                    className={cn(
                      "py-4 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-2 cursor-pointer",
                      size === s.id
                        ? "bg-amber border-amber text-charcoal shadow-lg shadow-amber/20"
                        : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10"
                    )}
                  >
                    <img
                      src={size === s.id ? "/img/tree_black.png" : "/img/tree_orange.png"}
                      alt="Tree Size"
                      className={cn(s.iconSize, "object-contain", size !== s.id && "opacity-80")}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-black uppercase tracking-tighter">{s.label}</span>
                      <span className={cn("text-[8px] font-bold opacity-60", size === s.id ? "text-charcoal" : "text-white/40")}>{s.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">Risk Multipliers</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'powerLines', label: 'Power Lines', icon: Zap, sub: '+40%' },
                  { id: 'nearHouse', label: 'Near House', icon: Home, sub: '+20%' },
                  { id: 'limitedAccess', label: 'Limited Access', icon: Info, sub: '+20%' },
                  { id: 'unstable', label: 'Dead/Unstable', icon: ShieldAlert, sub: '+25%' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMultipliers(prev => ({ ...prev, [m.id]: !prev[m.id as keyof typeof multipliers] }))}
                    className={cn(
                      "p-4 rounded-xl border flex items-center justify-between transition-all duration-200 cursor-pointer",
                      multipliers[m.id as keyof typeof multipliers]
                        ? "bg-amber border-amber text-charcoal shadow-lg shadow-amber/20"
                        : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10"
                    )}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <m.icon className={cn("w-5 h-5", multipliers[m.id as keyof typeof multipliers] ? "text-charcoal" : "text-[#69561f]")} aria-hidden="true" />
                      <div className="flex flex-col items-start flex-1 text-left">
                        <span className="text-[10px] font-black uppercase tracking-tighter">{m.label}</span>
                        <span className={cn("text-[8px] font-bold opacity-60", multipliers[m.id as keyof typeof multipliers] ? "text-charcoal" : "text-white/40")}>{m.sub}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated Cost Display (Moved to left panel) */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center md:text-left">
                  <p className="text-xs uppercase tracking-widest font-bold text-amber">Estimated Cost</p>
                  <p className="text-[10px] text-white/30 uppercase font-black">*Final quote requires site visit</p>
                </div>
                <div className="text-5xl md:text-6xl font-black tracking-tighter text-white">
                  ${estimate}
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="w-full md:w-96 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-8 md:p-12 flex flex-col justify-between border-l border-white/[0.1]">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="FULL NAME"
                  aria-label="Full name"
                  autoComplete="name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber focus:ring-2 focus:ring-amber/30 transition-all duration-200 text-white placeholder:text-white/30 font-medium"
                />
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="PHONE NUMBER"
                  aria-label="Phone number"
                  autoComplete="tel"
                  inputMode="tel"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber focus:ring-2 focus:ring-amber/30 transition-all duration-200 text-white placeholder:text-white/30 font-medium"
                />
                <input
                  required
                  name="address"
                  type="text"
                  placeholder="SERVICE ADDRESS"
                  aria-label="Service address"
                  autoComplete="street-address"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber focus:ring-2 focus:ring-amber/30 transition-all duration-200 text-white placeholder:text-white/30 font-medium"
                />

                <div className="relative">
                  <input type="hidden" name="service_type" value={selectedService} />
                  <DropdownComponent
                    value={selectedService}
                    onChange={setSelectedService}
                    placeholder="SELECT SERVICE"
                    options={[
                      { id: 'tree-removal', label: 'Tree Removal' },
                      { id: 'tree-pruning', label: 'Tree Pruning' },
                      { id: 'stump-grinding', label: 'Stump Grinding' },
                      { id: 'emergency-service', label: 'Emergency Service' },
                    ]}
                  />
                </div>

                <textarea
                  name="description"
                  required
                  placeholder="DESCRIPTION OF WORK"
                  aria-label="Description"
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber focus:ring-2 focus:ring-amber/30 transition-all duration-200 placeholder:text-white/30 resize-none"
                />

                {/* Unified File Upload */}
                <div className="space-y-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    aria-label="Upload photos and videos"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl px-4 py-4 flex flex-col items-center justify-center gap-2 text-white/40 hover:bg-white/10 hover:border-amber/30 transition-all duration-200 cursor-pointer group"
                  >
                    <div className="flex gap-3 mb-1 text-white/30 group-hover:text-amber/70 transition-colors">
                      <ImagePlus className="w-5 h-5" />
                      <Video className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-bold tracking-widest uppercase">Select Media</span>
                      <span className="text-[10px] text-white/30 tracking-widest mt-1">Photos or Videos</span>
                    </div>
                  </button>

                  <AnimatePresence>
                    {attachedFiles.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-2 pt-2"
                      >
                        <p className="text-[10px] font-bold uppercase tracking-widest text-amber ml-1 mb-2">Attached Files</p>
                        {attachedFiles.map((file, index) => (
                          <motion.div
                            key={`${file.name}-${index}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="flex items-center justify-between bg-black/40 border border-white/5 rounded-lg p-3 group/item hover:border-amber/20 transition-colors"
                          >
                            <div className="flex items-center gap-3 overflow-hidden flex-1">
                              {file.type.startsWith('video') ? (
                                <Video className="w-4 h-4 text-amber shrink-0" />
                              ) : (
                                <ImagePlus className="w-4 h-4 text-amber shrink-0" />
                              )}
                              <span className="text-xs text-white/80 font-medium truncate max-w-[180px] sm:max-w-full">{file.name}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="p-1.5 rounded-md text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 shrink-0"
                              aria-label="Remove file"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <SendButton isUploading={isUploading} />
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="w-20 h-20 rounded-full bg-amber flex items-center justify-center">
                <Zap className="text-charcoal w-10 h-10 fill-charcoal" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black uppercase">Request Sent</h3>
                <p className="text-white/60 text-sm">Our dispatcher is analyzing your request and will be back with a call as soon as possible.</p>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
};
