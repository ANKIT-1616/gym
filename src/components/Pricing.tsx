import { useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Check, Flame, Trophy, Percent, Sparkles, Star } from 'lucide-react';
import { MEMBERSHIPS } from '../types';

export default function Pricing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-95px' });
  const [isAnnual, setIsAnnual] = useState(false);

  // Math calculation for pricing
  const calculatePrice = (priceStr: string) => {
    const rawNum = parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
    if (isAnnual) {
      // 20% discount on 12 months billing
      const monthlyAnnual = Math.floor(rawNum * 0.8 * 12);
      return `₹${monthlyAnnual.toLocaleString()}`;
    }
    return priceStr;
  };

  const calculatePeriod = () => {
    return isAnnual ? 'year' : 'month';
  };

  return (
    <section 
      id="pricing" 
      ref={containerRef}
      className="relative py-24 md:py-32 bg-[#050505] overflow-hidden border-b border-white/5"
    >
      {/* Background radial effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-primary-accent/5 rounded-full blur-[150px] pointer-events-none animate-glow" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-md mb-4">
            <Trophy className="w-3.5 h-3.5 text-primary-accent" />
            <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-semibold">
              TRANSPARENT VALUE
            </span>
          </div>
          
          <h2 className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white mb-2 leading-none">
            MEMBERSHIP <span className="text-primary-accent">PLANS</span>
          </h2>
          
          <p className="text-zinc-400 font-sans text-xs md:text-sm">
            Invest in your physical supremacy. Select from three levels of iron mastery, customized trainers, and nutritional guidance.
          </p>

          {/* Monthly / Annual Billing Toggle Deck */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className={`text-xs font-mono uppercase tracking-widest transition-colors ${!isAnnual ? 'text-white font-bold' : 'text-zinc-500'}`}>
              MONTHLY LIFT
            </span>
            <button
              onClick={() => setIsAnnual(prev => !prev)}
              aria-label="Toggle annual pricing"
              className="w-14 h-8 rounded-full bg-neutral-900 border border-white/10 p-1 flex items-center transition-colors relative cursor-pointer group"
            >
              <div 
                className={`w-6 h-6 rounded-full bg-primary-accent shadow-md transition-all ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-1.5 ${isAnnual ? 'text-[#FFD700] font-bold' : 'text-zinc-500'}`}>
              ANNUAL SAVINGS <span className="bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded text-[8px] border border-amber-500/20 font-bold animate-pulse">-20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid Deck */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIPS.map((plan, i) => {
            // Note: The prompt asks to highlight the "ELITE" plan. Let's make sure the Elite pricing card stands out with an ultra premium design context.
            const isElite = plan.id === 'elite';
            const isPro = plan.id === 'pro';

            return (
              <motion.div
                key={plan.id}
                id={`price-card-${plan.id}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative rounded-3xl border p-8 flex flex-col justify-between transition-all duration-500 ${
                  isElite 
                    ? 'border-amber-500 bg-gradient-to-b from-[#151206]/55 via-[#0E0E0E]/90 to-[#0A0A0A]/95 shadow-2xl shadow-amber-950/20 ring-1 ring-amber-500/15' 
                    : isPro 
                      ? 'border-primary-accent bg-zinc-950/60' 
                      : 'border-zinc-800 bg-zinc-950/20 hover:border-zinc-700'
                } hover:-translate-y-2`}
              >
                {/* Floating tags */}
                {isElite && (
                  <span className="absolute -top-3.5 right-6 px-3 py-1 bg-amber-500 font-bebas text-xs text-black uppercase tracking-wider rounded-md font-bold flex items-center gap-1 select-none animate-bounce">
                    <Star className="w-3 h-3 fill-black" /> HIGHLIGHT VIP CHOICE
                  </span>
                )}
                {isPro && !isElite && (
                  <span className="absolute -top-3 right-6 px-3 py-1 bg-primary-accent font-bebas text-xs text-white uppercase tracking-wider rounded-md font-bold select-none">
                    MOST POPULAR
                  </span>
                )}

                <div>
                  {/* Category Name title */}
                  <span className={`text-[10px] font-mono tracking-widest uppercase font-bold ${isElite ? 'text-[#FFD700]' : 'text-zinc-400'}`}>
                    {plan.name}
                  </span>

                  {/* Core Price tags */}
                  <div className="flex items-baseline mt-4 mb-2">
                    <span className="font-bebas text-5xl md:text-6xl font-black text-white tracking-tight leading-none">
                      {calculatePrice(plan.price)}
                    </span>
                    <span className="text-zinc-500 font-mono text-xs ml-2 uppercase">
                      / {calculatePeriod()}
                    </span>
                  </div>

                  {/* Short Description */}
                  <p className="text-zinc-400 font-sans text-xs mb-8 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="w-full h-[1px] bg-white/5 mb-8" />

                  {/* Feature lists bullet points */}
                  <ul className="flex flex-col gap-4 mb-8">
                    {plan.features.map((feature, iIndex) => (
                      <li key={iIndex} className="flex gap-3 text-xs leading-relaxed text-zinc-300">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isElite ? 'text-[#FFD700]' : 'text-primary-accent'}`} />
                        <span className="font-sans text-zinc-300 group-hover:text-zinc-200 transition-colors">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Animated Call-to-action Action Button */}
                <button
                  onClick={() => window.open(`https://wa.me/919461151542?text=Hi!%20I%20would%20like%20to%20register%20for%20the%20${plan.name}%20at%20Power%2520House%2520Gym%2520Pushkar.`, '_blank')}
                  className={`w-full py-4 rounded-xl text-xs uppercase font-mono tracking-widest font-bold transition-all relative overflow-hidden flex items-center justify-center gap-1 cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${
                    isElite 
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-extrabold shadow-lg hover:shadow-amber-500/20' 
                      : 'bg-zinc-900 hover:bg-primary-accent hover:text-white border border-white/5 hover:border-transparent text-zinc-300 shadow-md'
                  }`}
                >
                  SELECT LIFT TIER <Sparkles className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
