import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { Sparkles, ArrowRight, ArrowLeftRight, Flame, ShieldCheck } from 'lucide-react';

export default function Transformations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const sliderRef = useRef<HTMLDivElement>(null);

  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Success metrics list
  const metrics = [
    { label: 'Weight Ggain/Shred', value: '-12.4 kg', sub: 'Pure fat mass removed' },
    { label: 'Muscle Gained', value: '+4.8 kg', sub: 'Calibrated hypertrophy split' },
    { label: 'Body Fat Ratio', value: '24% → 10.5%', sub: 'Targeted metabolic blast' },
    { label: 'Transformation Time', value: '12 Weeks', sub: 'Consistent routine guidance' },
  ];

  const handleMove = (clientX: number) => {
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging || e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  return (
    <section 
      id="transformations" 
      ref={containerRef}
      className="relative py-24 md:py-32 bg-[#0E0E0E] overflow-hidden border-b border-white/5"
    >
      {/* Background radial effects */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary-accent/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[110px] pointer-events-none animate-glow" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-md mb-4">
            <Flame className="w-3.5 h-3.5 text-primary-accent animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-semibold">
              PHYSICAL EVOLUTION
            </span>
          </div>
          
          <h2 className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white mb-2 leading-none">
            TRANSFORMATION <span className="text-primary-accent">SHOWCASE</span>
          </h2>
          
          <p className="text-zinc-400 font-sans text-xs md:text-sm">
            Drag the middle slider cursor sideways to see the real impact of our customized training and dietary guidance programs.
          </p>
        </div>

        {/* Core Double Layout Grid: Left Metrics, Right Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Metrics Deck Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="mb-4">
              <span className="text-xs font-mono tracking-widest text-primary-accent uppercase font-bold">CASE STUDY • MEMBER L-09</span>
              <h3 className="font-bebas text-4xl text-white tracking-wide mt-1">VIJAY'S 90-DAY ELITE STRIP</h3>
              <p className="text-zinc-500 font-sans text-xs mt-2 leading-relaxed">
                Vijay combined our PRO ELITE programs with high intensity heavy compound lifts to completely recomposition his physique while increasing his squats baseline.
              </p>
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  id={`metric-key-${i}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-zinc-950 border border-white/5 hover:border-primary-accent/20 hover:bg-neutral-900/40 transition-all duration-300"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                    {m.label}
                  </span>
                  <span className="font-bebas text-3xl md:text-4xl text-white tracking-wide mt-1 block font-bold">
                    {m.value}
                  </span>
                  <span className="text-[10px] font-mono tracking-wider text-primary-accent block mt-1">
                    {m.sub}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="p-4 rounded-xl glass-panel border-white/5 flex gap-3 items-center">
              <ShieldCheck className="w-5 h-5 text-primary-accent shrink-0" />
              <span className="text-[10px] font-mono tracking-widest text-zinc-400 leading-relaxed uppercase">
                GUARANTEED RESULTS BASED ON DEDICATION AND PRIVATE PROGRAM STEERING.
              </span>
            </div>
          </div>

          {/* Right Interactive Comparison Slider Plate Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-zinc-950 select-none cursor-ew-resize aspect-square md:aspect-[4/3] w-full"
              ref={sliderRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={() => setIsDragging(true)}
            >
              
              {/* Foreground Image: After */}
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop"
                  alt="Vijay after fitness evolution"
                  draggable={false}
                  className="w-full h-full object-cover object-center pointer-events-none filter contrast-[1.05]"
                />
                <span className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded bg-primary-accent text-white font-bebas text-sm tracking-wider font-bold shadow-lg">
                  AFTER 90 DAYS
                </span>
              </div>

              {/* Background Image: Before (Clips based on Slider Position) */}
              <div 
                className="absolute inset-0 z-10 overflow-hidden pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop"
                  alt="Vijay before fitness evolution"
                  draggable={false}
                  className="w-full h-full object-cover object-center pointer-events-none filter brightness-50 contrast-[1.0]"
                />
                <span className="absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded bg-neutral-900 border border-white/10 text-zinc-300 font-bebas text-sm tracking-wider font-bold shadow-lg">
                  BEFORE PROGRAM
                </span>
              </div>

              {/* Slider Controller Line & Dragger Button Indicator */}
              <div 
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-primary-accent shadow-[0_0_15px_#FF5A1F] pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary-accent border-2 border-white text-white flex items-center justify-center shadow-xl shadow-black/80 hover:scale-110 active:scale-95 transition-all">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>

            {/* Instruction footnote helpful indicator */}
            <p className="text-center text-[10px] font-mono tracking-widest text-zinc-500 mt-4 uppercase">
              *DRAG DECK TO REVEAL PHYSICAL EVOLUTION
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
