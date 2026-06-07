import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Star, MessageSquareQuote, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../types';

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-80px' });

  // Triple elements to make sure continuous marquee scroll has zero gaps regardless of screen widths
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section 
      id="testimonials" 
      ref={containerRef}
      className="relative py-24 md:py-32 bg-[#050505] overflow-hidden border-b border-white/5"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-md mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5 text-primary-accent" />
            <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-semibold">
              MEMBER VERDICTS
            </span>
          </div>
          
          <h2 className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white mb-2">
            WHAT THEY SAY <span className="text-primary-accent">ABOUT US</span>
          </h2>
          
          <p className="text-zinc-400 font-sans text-xs md:text-sm">
            Read real, unfiltered testimonials from our active lifters, power athletes, and visiting fitness global citizens.
          </p>
        </div>
      </div>

      {/* Extreme smooth continuous marquee slider track */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Soft left/right fade masks to blend marquee borders beautifully */}
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none" />

        <div className="animate-marquee gap-6 flex">
          {marqueeItems.map((test, index) => (
            <div
              key={`${test.id}-${index}`}
              id={`test-card-${test.id}-${index}`}
              className="w-[280px] md:w-[360px] shrink-0 p-6 md:p-8 rounded-2xl glass-panel border border-white/5 hover:border-primary-accent/30 hover:bg-zinc-950 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Card Header Profile & Verification */}
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/5">
                <img 
                  src={test.avatarUrl} 
                  alt={test.name} 
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover object-center border border-white/10 group-hover:border-primary-accent/30 transition-colors"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bebas text-lg tracking-wide text-white group-hover:text-[#FF5A1F] transition-colors leading-none">
                      {test.name}
                    </h4>
                    {test.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary-accent fill-primary-accent/10" title="Verified Member review" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-zinc-500 block mt-1">
                    {test.role}
                  </span>
                </div>
              </div>

              {/* Review Content Quote */}
              <p className="text-zinc-300 font-sans text-xs md:text-sm italic leading-relaxed mb-6 flex-1">
                "{test.content}"
              </p>

              {/* Stars Rating Row */}
              <div className="flex items-center gap-1">
                {[...Array(test.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" 
                  />
                ))}
                <span className="text-[10px] font-mono text-zinc-400 ml-2 font-bold">5.0 SCORE</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust signal indicator footer */}
      <div className="text-center mt-12 relative z-10">
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
          *ALL REVIEWS CORRESPOND TO GOOGLE BUSINESS MAPS FEEDBACK INDEX FOR PUSHKAR
        </p>
      </div>
    </section>
  );
}
