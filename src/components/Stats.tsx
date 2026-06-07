import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Users, Flame, Star, Award } from 'lucide-react';

interface CountUpProps {
  value: number;
  suffix: string;
  duration?: number;
}

function CountUp({ value, suffix, duration = 1.5 }: CountUpProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const endValue = value;

    // Check if the number is decimal (like 4.5)
    const isDecimal = value % 1 !== 0;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      const currentCount = progress * endValue;
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  const displayValue = value % 1 !== 0 
    ? count.toFixed(1) 
    : Math.floor(count).toLocaleString();

  return (
    <span ref={elementRef} className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white">
      {displayValue}
      <span className="text-primary-accent ml-0.5">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  const statsList = [
    { value: 500, suffix: '+', label: 'Active Members', icon: Users, desc: 'Committed local & global residents' },
    { value: 1000, suffix: '+', label: 'Transformations', icon: Flame, desc: 'Bodies evolved and refined' },
    { value: 4.5, suffix: '★', label: 'Google Rating', icon: Star, desc: 'Highest rated Gym in Pushkar' },
    { value: 10, suffix: '+ Years', label: 'Excellence', icon: Award, desc: 'Decade of building real power' },
  ];

  return (
    <section 
      id="stats" 
      ref={containerRef}
      className="relative py-12 md:py-20 bg-brand-dark overflow-hidden border-y border-white/5"
    >
      {/* Structural background details */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-accent/30 to-transparent" />
      <div className="absolute inset-0 bg-[#0E0E0E]/30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {statsList.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                id={`stat-card-${i}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
                className="group relative flex flex-col p-6 rounded-2xl glass-panel hover:bg-neutral-900/50 transition-all duration-300 border border-white/5 hover:border-primary-accent/25"
              >
                {/* Floating mini glow corner */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-primary-accent/5 rounded-tr-2xl rounded-bl-full group-hover:bg-primary-accent/10 transition-colors" />

                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-neutral-900 border border-white/5 rounded-xl text-zinc-400 group-hover:text-primary-accent group-hover:border-primary-accent/20 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#FF5A1F] font-semibold">
                    STATUS KEY
                  </span>
                </div>

                <div className="flex items-baseline mb-1">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>

                <h3 className="text-sm md:text-md font-bebas tracking-wide text-zinc-300 font-medium uppercase">
                  {stat.label}
                </h3>
                <p className="text-xs text-zinc-500 font-sans mt-1">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800/50 to-transparent" />
    </section>
  );
}
