import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ChevronLeft, ChevronRight, Dumbbell, Flame, Activity, Zap, Heart, Compass, Dumbbell as Sparkles } from 'lucide-react';
import { PROGRAMS } from '../types';

export default function Programs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const scrollRef = useRef<HTMLDivElement>(null);

  // Return matching lucide icon for card badge
  const getProgramIcon = (iconName: string) => {
    const cls = "w-4 h-4 text-primary-accent";
    switch (iconName) {
      case 'Dumbbell': return <Dumbbell className={cls} />;
      case 'Activity': return <Activity className={cls} />;
      case 'Flame': return <Flame className={cls} />;
      case 'Zap': return <Zap className={cls} />;
      case 'Heart': return <Heart className={cls} />;
      case 'Compass': return <Compass className={cls} />;
      default: return <Sparkles className={cls} />;
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="programs" 
      ref={containerRef}
      className="relative py-24 md:py-32 bg-[#050505] overflow-hidden border-b border-white/5"
    >
      {/* Background neon lights */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/2 left-0 w-[400px] h-[400px] bg-primary-accent/5 rounded-full blur-[110px] pointer-events-none animate-glow" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Top Header & Buttons Deck */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-md mb-4 animate-pulse">
              <Dumbbell className="w-3.5 h-3.5 text-primary-accent" />
              <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-semibold">
                TRAINING RANGE
              </span>
            </div>
            
            <h2 className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white mb-2">
              ELITE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-accent to-amber-500">PROGRAMS</span>
            </h2>
            
            <p className="text-zinc-400 font-sans text-xs md:text-sm">
              Explore dynamic, results-driven classes led by certified physical experts designed to challenge your biomechanics and push your thresholds.
            </p>
          </div>

          {/* Slider Handlers */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              aria-label="Scroll left"
              className="w-12 h-12 rounded-xl bg-zinc-950 border border-white/5 hover:border-primary-accent/30 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer active:scale-95 shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              aria-label="Scroll right"
              className="w-12 h-12 rounded-xl bg-zinc-950 border border-white/5 hover:border-primary-accent/30 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer active:scale-95 shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Swipeable Large Card Track */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory touch-pan-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {PROGRAMS.map((program, i) => (
            <motion.div
              key={program.id}
              className="w-[290px] sm:w-[380px] shrink-0 snap-start rounded-2xl border border-white/5 bg-zinc-950/40 p-5 group relative overflow-hidden transition-all duration-300 hover:border-white/10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              {/* Card Image Container */}
              <div className="h-56 rounded-xl overflow-hidden relative mb-5 bg-[#0A0A0A] border border-white/5 shadow-inner">
                <div className="absolute inset-0 bg-neutral-950/30 z-10 transition-opacity duration-300 group-hover:opacity-10 opacity-40" />
                <img 
                  src={program.image}
                  alt={program.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center scale-100 group-hover:scale-108 transition-transform duration-700 select-none filter contrast-[1.05]"
                />
                
                {/* Floating Category Badge */}
                <span className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-md glass-panel border-white/10 text-[9px] font-mono uppercase tracking-widest text-zinc-100 font-bold">
                  {getProgramIcon(program.iconName)}
                  {program.tag}
                </span>
              </div>

              {/* Card Body Info */}
              <h3 className="font-bebas text-2xl md:text-3xl tracking-wide text-white group-hover:text-primary-accent transition-colors">
                {program.title}
              </h3>
              
              <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-bold block mb-3">
                {program.subtitle}
              </span>
              
              <p className="text-zinc-400 font-sans text-xs leading-relaxed">
                {program.description}
              </p>

              {/* Bottom detail action tag indicator */}
              <div className="mt-6 flex items-center gap-2 pt-4 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[9px] font-mono uppercase tracking-widest text-primary-accent font-bold">
                  EXPLORE SCHEDULE DETAILS
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-primary-accent animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
