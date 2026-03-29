import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Marcus Thorne",
    role: "Property Manager",
    text: "The precision they showed with the 80ft oak near our clubhouse was incredible. Not a single branch touched the roof.",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    role: "Homeowner",
    text: "Emergency response was on site in 35 minutes after the storm. They cleared the driveway and secured the roof immediately.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Developer",
    text: "Cleanest land clearing I've seen in 15 years. They don't just clear; they prep the soil for what's next.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Estate Owner",
    text: "Professional, mechanical, and surprisingly quiet for such heavy work. Highly recommend the stump grinding service.",
    rating: 5,
  },
];

export const SocialProof = () => {
  return (
    <section id="reviews" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-12 flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">Social Proof</h2>
          <p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase">Real feedback from high-stakes projects.</p>
        </div>
        <div className="hidden md:flex gap-2">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 text-amber fill-amber" />)}
        </div>
      </div>

      <div className="flex gap-6 px-4 overflow-x-auto pb-8 custom-scrollbar snap-x">
        {reviews.map((review, i) => (
          <div
            key={i}
            className="glass min-w-[320px] md:min-w-[400px] p-8 rounded-[2rem] space-y-6 snap-center relative"
          >
            <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5" />
            <div className="flex gap-1">
              {Array.from({ length: review.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 text-amber fill-amber" />
              ))}
            </div>
            <p className="text-lg font-medium leading-relaxed italic text-white/80">"{review.text}"</p>
            <div className="pt-4 border-t border-white/5">
              <p className="font-bold text-white uppercase tracking-tight">{review.name}</p>
              <p className="text-xs text-white/40 uppercase tracking-widest font-bold">{review.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
