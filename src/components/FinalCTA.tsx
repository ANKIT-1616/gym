import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Flame, Shield, Sparkles } from 'lucide-react';

export default function FinalCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const offset = 85;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="final-cta" 
      ref={containerRef}
      className="relative py-28 md:py-40 bg-[#050505] overflow-hidden flex items-center justify-center text-center"
    >
      {/* Background imagery with dense black overlay and orange glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/85 to-[#050505] z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,90,31,0.12),transparent_60%)] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1500&auto=format&fit=crop"
          alt="Athlete focusing in the dynamic gym"
          loading="lazy"
          className="w-full h-full object-cover object-center filter sepia contrast-125 saturate-50 brightness-[0.25]"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        
        {/* Superior Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-900/80 border border-white/5 rounded-full mb-6"
        >
          <Flame className="w-3.5 h-3.5 text-primary-accent animate-pulse" />
          <span className="text-[9px] font-mono tracking-widest text-[#FF5A1F] uppercase font-bold">
            ZERO EXCUSES LAND
          </span>
        </motion.div>

        {/* Big Impact Core Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          className="font-bebas text-5xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-6"
        >
          YOUR STRONGEST SELF <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-accent via-orange-500 to-amber-500">STARTS TODAY.</span>
        </motion.h2>

        {/* Subhead Info */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-zinc-300 font-sans text-xs md:text-md tracking-wide max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Join Pushkar's most dedicated fitness community. Train with elite weights, customized guidance programs, and high momentum.
        </motion.p>

        {/* Main Spring CTAs Group */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <button
            onClick={() => handleScrollTo('pricing')}
            className="w-full sm:w-auto px-10 py-5 rounded-xl font-mono text-xs text-white bg-gradient-to-r from-primary-accent to-orange-600 font-bold uppercase tracking-widest hover:scale-[1.05] active:scale-[0.98] hover:shadow-2xl hover:shadow-primary-accent/35 shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            START YOUR JOURNEY <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Satisfactory footnote badges */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-[10px] font-mono tracking-widest text-zinc-500">
          <span className="flex items-center gap-1.5">✓ 1-ON-1 ONBOARDING</span>
          <span className="flex items-center gap-1.5">✓ NO ENROLLMENT INITIALL FEES</span>
          <span className="flex items-center gap-1.5">✓ FLEXIBLE TRAVEL DEALS</span>
        </div>
      </div>
    </section>
  );
}
