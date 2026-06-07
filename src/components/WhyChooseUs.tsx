import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Dumbbell, Award, TrendingUp, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US } from '../types';

export default function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-105px' });

  // Map icon strings to Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Dumbbell': return <Dumbbell className="w-8 h-8 text-white scale-100 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />;
      case 'Award': return <Award className="w-8 h-8 text-white scale-100 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />;
      case 'TrendingUp': return <TrendingUp className="w-8 h-8 text-white scale-100 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />;
      default: return <Sparkles className="w-8 h-8 text-white" />;
    }
  };

  return (
    <section 
      id="why-us" 
      ref={containerRef}
      className="relative py-24 md:py-32 bg-[#0E0E0E] overflow-hidden"
    >
      {/* Background ambient red-orange lights */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary-accent/5 rounded-full blur-[140px] pointer-events-none animate-glow" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-md mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary-accent animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-semibold">
              ELITE STANDARD
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white mb-4"
          >
            WHY GO <span className="text-primary-accent">POWER HOUSE?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-md text-zinc-400 font-sans tracking-wide leading-relaxed"
          >
            Pushkar's benchmark gym is engineered on zero compromises. We merge elite physical load platforms with custom biometric coaching systems.
          </motion.p>
        </div>

        {/* 3 Large Bulletproof Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((card, i) => (
            <motion.div
              key={card.title}
              id={`why-card-${i}`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl border border-white/5 bg-zinc-950/40 p-10 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:bg-zinc-950 hover:border-zinc-800/80"
            >
              {/* Radial gradient background hover reveal */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              {/* Icon Container wrapper */}
              <div className="relative mb-8 w-16 h-16 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center shadow-lg shadow-black group-hover:border-primary-accent/30 group-hover:shadow-primary-accent/5 transition-all duration-300">
                <div className="absolute inset-0 bg-primary-accent/10 rounded-2xl scale-0 group-hover:scale-100 transition-transform duration-300" />
                <div className="relative z-10 text-primary-accent">
                  {getIcon(card.iconName)}
                </div>
              </div>

              {/* Heading Text */}
              <h3 className="font-bebas text-3xl tracking-wide text-white mb-4 group-hover:text-primary-accent transition-colors">
                {card.title}
              </h3>

              {/* Description Body */}
              <p className="text-zinc-400 font-sans text-xs md:text-sm leading-relaxed group-hover:text-zinc-300 transition-colors">
                {card.description}
              </p>

              {/* Bottom Glow Indicator Line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-accent/25 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
