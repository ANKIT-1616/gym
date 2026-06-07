import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Check, Flame, Trophy, Award, Shield } from 'lucide-react';
import { THE_EXPERIENCE } from '../types';

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Custom descriptions to pair with the requested bullet list
  const experienceDetails = [
    {
      title: 'Spacious Workout Area',
      desc: 'Over 4,500 sq ft loaded with highly structured power cages, premium rubber flooring, and high-velocity ventilation designed for massive lifts.',
    },
    {
      title: 'Quality Equipment',
      desc: 'Expertly sourced biomechanical machines, heavy calibrated plates, dumbbells spanning up to 50kg+, and custom deadlift stations.',
    },
    {
      title: 'Professional Guidance',
      desc: 'Learn proper compound mechanics, structural posture alignment, and nutritional guidelines from champion-level coaches.',
    },
    {
      title: 'Friendly Community',
      desc: 'Train beside focused powerlifters, local athletes, and travel lifters. An encouraging, friendly culture that pushes you to deliver.',
    },
    {
      title: 'Affordable Membership',
      desc: 'Premium tier offerings at accessible rates with zero hidden maintenance fees. Completely honest pricing models for Pushkar.',
    },
    {
      title: 'Goal-Oriented Training',
      desc: 'Whether pursuing pure strength levels, lean bodybuilding splits, or active competitive preparation, we map your physical trajectory.',
    },
  ];

  return (
    <section 
      id="experience" 
      ref={containerRef}
      className="relative py-24 md:py-32 bg-[#0E0E0E] overflow-hidden border-b border-white/5"
    >
      {/* Visual glowing meshes */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] bg-amber-500/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[550px] h-[550px] bg-primary-accent/5 rounded-full blur-[150px] pointer-events-none animate-glow" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Outer Split Wrapper Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Dramatic Athlete Image Plate */}
          <div className="lg:col-span-5 relative">
            
            {/* Ambient Back Glow */}
            <div className="absolute -inset-2 bg-gradient-to-r from-primary-accent to-amber-500 rounded-3xl blur-[20px] opacity-20 group-hover:opacity-30 transition-opacity" />

            <motion.div 
              className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-950 aspect-[3/4] md:aspect-square lg:aspect-[4/5]"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <img 
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop"
                alt="Elite Athlete lifting heavy plates at Power House"
                loading="lazy"
                className="w-full h-full object-cover object-center filter grayscale contrast-[1.1] hover:grayscale-0 hover:scale-[1.03] transition-all duration-700"
              />

              {/* Float badge overlapping block */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl glass-panel border-white/10 z-20 flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-primary-accent/20 border border-primary-accent/30 flex items-center justify-center text-primary-accent shrink-0">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bebas text-lg tracking-wide text-white leading-tight">THE LIFTING SUPREMACY</h4>
                  <p className="text-[10px] font-mono tracking-widest text-zinc-400">PUSHKAR'S NO.1 HEAVY GAIN HAVEN</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Features List Stack */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-md mb-4">
                <Shield className="w-3.5 h-3.5 text-primary-accent" />
                <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-semibold">
                  CHAMPIONSHIP CULTURE
                </span>
              </div>
              
              <h2 className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 leading-none">
                THE POWER HOUSE <span className="text-primary-accent">EXPERIENCE</span>
              </h2>
              
              <p className="text-zinc-400 font-sans text-xs md:text-sm">
                We design and maintain spaces that actively catalyze your mental focus. Push your limits alongside a dedicated community committing to raw excellence.
              </p>
            </div>

            {/* Checklist Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {experienceDetails.map((feat, i) => (
                <motion.div
                  key={feat.title}
                  id={`exp-item-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="w-7 h-7 rounded-lg bg-neutral-900 border border-white/5 group-hover:border-primary-accent/30 text-zinc-500 group-hover:text-primary-accent flex items-center justify-center shrink-0 transition-all duration-300">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bebas text-xl md:text-2xl text-white tracking-wide group-hover:text-primary-accent transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-zinc-500 font-sans text-xs mt-1 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
