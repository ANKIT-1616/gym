import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Flame, ShieldAlert, Sparkles, Trophy } from 'lucide-react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Track cursor position for the dynamic spotlight glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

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
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-brand-dark bg-[radial-gradient(ellipse_at_top,rgba(255,90,31,0.08),transparent_50%)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cinematic Background Image with Dark Vignette Parallax overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-brand-dark/70 to-brand-dark z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-brand-dark/40 z-10" />
        <motion.img 
          src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1800&auto=format&fit=crop"
          alt="Cinematic Premium Gym Interior"
          className="w-full h-full object-cover object-center scale-[1.08] filter brightness-[0.4] saturate-[0.85]"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 0.8 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
      </div>

      {/* Mouse Responsive Radial Glow Overlays */}
      <div 
        className="hidden md:block absolute pointer-events-none z-10 transition-opacity duration-700"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(255,90,31,0.06) 0%, transparent 70%)',
          position: 'fixed',
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Floating Sparkles & Ash Embers Particle Loop */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary-accent rounded-full opacity-40 shadow-[0_0_8px_#FF5A1F]"
            initial={{
              x: Math.random() * window.innerWidth || 400,
              y: (Math.random() * 200) + 600,
              scale: Math.random() * 0.8 + 0.4,
              opacity: Math.random() * 0.5 + 0.2
            }}
            animate={{
              y: -50,
              opacity: [0, 0.6, 0.6, 0],
              x: `calc(${Math.random() * 100}px + ${Math.random() * 90}vw)`
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      {/* Core Center Contents */}
      <div id="hero-content" className="relative z-20 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-center items-center text-center mt-6">
        
        {/* Superior Badge Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-white/5 shadow-xl mb-6"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-primary-accent animate-ping" />
          <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-300 font-medium">
            PUSHKAR'S PREMIER INTENSITY DOMAIN
          </span>
        </motion.div>

        {/* Headline: BUILT DIFFERENT */}
        <div className="relative mb-6">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-bebas text-[15vw] sm:text-[10vw] md:text-[8.5vw] font-black tracking-tighter leading-[0.85] text-white select-none filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            BUILT <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-accent via-orange-500 to-amber-500">DIFFERENT.</span>
          </motion.h1>
          {/* Subtle line background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-2 bg-primary-accent/10 blur-xl rounded-full" />
        </div>

        {/* Subheadline description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="text-sm md:text-lg text-zinc-300 font-sans tracking-wide max-w-2xl leading-relaxed mb-10 filter drop-shadow-md"
        >
          Pushkar's destination for serious fitness, pure strength, and cinematic body transformation. Forge your physical potential on premium iron.
        </motion.p>

        {/* Responsive Dual Action Button Deck */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center px-4"
        >
          <button 
            onClick={() => handleScrollTo('pricing')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs uppercase font-mono tracking-widest bg-gradient-to-r from-primary-accent to-orange-600 text-white font-bold hover:scale-[1.04] active:scale-[0.98] hover:shadow-2xl hover:shadow-primary-accent/20 cursor-pointer shadow-lg transition-all flex items-center justify-center gap-2"
          >
            Claim Daily Access PASS <Trophy className="w-4 h-4 ml-1" />
          </button>
          
          <button 
            onClick={() => handleScrollTo('why-us')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs uppercase font-mono tracking-widest glass-panel border-white/10 text-white font-bold hover:bg-white/5 hover:border-white/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Explore Facilities <ArrowDown className="w-3.5 h-3.5 ml-1 animate-bounce" />
          </button>
        </motion.div>

        {/* Small detail info labels */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="mt-16 flex flex-wrap gap-x-8 gap-y-3 justify-center text-[10px] font-mono uppercase tracking-widest text-zinc-400"
        >
          <span className="flex items-center gap-1.5">✓ ADVANCED PLATFORMS</span>
          <span className="flex items-center gap-1.5">✓ AIR CONDITIONED SPACE</span>
          <span className="flex items-center gap-1.5">✓ HEAVY IRON TO 50KG+</span>
        </motion.div>
      </div>

      {/* Floating Bottom Scroll Indicator Grid overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer" onClick={() => handleScrollTo('stats')}>
        <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-500 mb-2">SCROLL DOWN</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border-2 border-zinc-700 rounded-full flex justify-center p-1.5"
        >
          <div className="w-1.5 h-1.5 bg-primary-accent rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
