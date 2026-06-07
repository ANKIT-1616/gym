import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, ShieldCheck, Compass } from 'lucide-react';

export default function Location() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section 
      id="location" 
      ref={containerRef}
      className="relative py-24 md:py-32 bg-[#050505] overflow-hidden border-b border-white/5"
    >
      {/* Background ambient gold-amber mesh lights */}
      <div className="absolute top-1/4 right-10 w-[450px] h-[450px] bg-primary-accent/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[450px] h-[450px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none animate-glow" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Main Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column Address Info Deck */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            <div className="mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-md mb-4">
                <Compass className="w-3.5 h-3.5 text-primary-accent" />
                <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-semibold">
                  OUR LOCATION
                </span>
              </div>
              
              <h2 className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white mb-2 leading-none">
                VISIT THE <span className="text-primary-accent">GRID</span>
              </h2>
              
              <p className="text-zinc-400 font-sans text-xs md:text-sm">
                Our premium training space is situated right in the center of Pushkar's athletic pulse. Drop in for a high-intensity session or register below.
              </p>
            </div>

            {/* Address Core Cards Stack */}
            <div className="flex flex-col gap-5">
              
              {/* Card 1: Address Details */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/5 flex gap-4 hover:border-primary-accent/25 transition-all">
                <div className="w-10 h-10 rounded-xl bg-primary-accent/15 border border-primary-accent/30 text-primary-accent flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bebas text-lg md:text-xl text-white tracking-wide">THE POWER HOUSE GYM</h3>
                  <p className="text-zinc-400 font-sans text-xs mt-1 leading-relaxed">
                    Teli Mohalla, Ganaheda,<br />
                    Pushkar, Rajasthan 305022
                  </p>
                </div>
              </div>

              {/* Card 2: Contact Numbers */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/5 flex gap-4 hover:border-primary-accent/25 transition-all">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-500 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bebas text-lg md:text-xl text-white tracking-wide">PHONE DIRECTORY</h3>
                  <p className="text-zinc-400 font-mono text-xs mt-1">
                    094611 51542
                  </p>
                  <p className="text-zinc-500 font-sans text-[10px] uppercase tracking-wider mt-1">
                    Direct access to the owner Ankit & coaches
                  </p>
                </div>
              </div>

              {/* Card 3: Gym Timings */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/5 flex gap-4 hover:border-primary-accent/25 transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bebas text-lg md:text-xl text-white tracking-wide">OPERATING HOURS</h3>
                  <p className="text-zinc-400 font-sans text-xs mt-1">
                    Monday – Saturday: 6:00 AM – 10:00 PM
                  </p>
                  <p className="text-primary-accent font-sans text-[10px] uppercase font-bold tracking-widest mt-1">
                    *SUNDAYS CLOSED FOR RECOUPING LIFT ENERGY
                  </p>
                </div>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a 
                href="tel:09461151542"
                className="flex-1 py-4.5 rounded-xl bg-zinc-900 border border-white/5 font-mono text-xs text-white uppercase tracking-widest font-bold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-primary-accent" /> CALL RECEPTION
              </a>
              <a 
                href="https://wa.me/919461151542?text=Hi!%20I%20am%20interested%20in%20joining%20The%20Power%20House%20Gym%20Pushkar.%20Can%20you%20share%20more%20details?"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-4.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 font-mono text-xs text-white uppercase tracking-widest font-bold hover:scale-[1.02] shadow-lg transition-transform flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-white" /> WHATSAPP CONNECT
              </a>
            </div>
          </div>

          {/* Right Column Embedded Premium Interactive Map Box */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl h-[330px] sm:h-[450px] w-full overflow-hidden border border-white/10 shadow-2xl bg-zinc-950"
            >
              <iframe
                title="The Power House Gym Pushkar Live Map Grid Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1m1s0x396be23b890ab6cb%3A0xe54e99f6fb8b0305!2sThe%20power%20house%20gym!5e0!3m2!1sen!2sin!4v1704533929424!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(1.1) brightness(0.95)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              {/* Overlay shadow borders to fit seamlessly into dark layout */}
              <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-3xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
