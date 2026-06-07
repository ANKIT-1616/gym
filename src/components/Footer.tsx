import React from 'react';
import { ChevronUp, Flame, Instagram, Facebook, MapPin, Phone, MessageSquare } from 'lucide-react';
import { NAV_LINKS } from '../types';

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (href: string) => {
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer id="app-footer" className="relative bg-[#080808] border-t border-white/5 pt-16 pb-8 text-zinc-400 font-sans">
      
      {/* Top scroll back trigger button */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <button
          onClick={handleScrollToTop}
          aria-label="Scroll back to top"
          className="w-11 h-11 bg-primary-accent text-white flex items-center justify-center rounded-xl shadow-lg hover:scale-110 hover:shadow-primary-accent/30 transition-all cursor-pointer active:scale-95"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12">
          
          {/* Logo Brand Frame Col */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-primary-accent rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                <Flame className="w-5 h-5 fill-white/10" />
              </div>
              <div className="flex flex-col">
                <span className="font-bebas text-2xl tracking-widest leading-none text-white font-bold">
                  POWER HOUSE
                </span>
                <span className="text-[8px] font-mono tracking-widest text-[#FF5A1F] leading-none">
                  PUSHKAR • ORIGINAL PLATFORM
                </span>
              </div>
            </div>
            
            <p className="text-xs text-zinc-500 leading-relaxed mt-2">
              The premium ultimate fitness landmark in Pushkar, Ganaheda region, providing serious heavyweight options and customized guidance models under safe, motivated conditions.
            </p>

            {/* Social Icons row */}
            <div className="flex items-center gap-3.5 mt-3">
              <a 
                href="https://instagram.com/thepowerhousegympushkar" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Visit us on Instagram"
                className="w-9 h-9 bg-zinc-950 border border-white/5 rounded-xl flex items-center justify-center hover:bg-primary-accent hover:border-transparent text-zinc-400 hover:text-white transition-all hover:-translate-y-0.5"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com/thepowerhousegympushkar" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Visit us on Facebook"
                className="w-9 h-9 bg-zinc-950 border border-white/5 rounded-xl flex items-center justify-center hover:bg-primary-accent hover:border-transparent text-zinc-400 hover:text-white transition-all hover:-translate-y-0.5"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/919461151542" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Connect via WhatsApp"
                className="w-9 h-9 bg-zinc-950 border border-white/5 rounded-xl flex items-center justify-center hover:bg-emerald-600 hover:border-transparent text-zinc-400 hover:text-white transition-all hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Navigation Col */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-white font-bold border-b border-white/5 pb-2">
              QUICK LINK PATHWAYS
            </span>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                    className="text-xs text-zinc-500 hover:text-primary-accent font-mono uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Physical Address Details Col */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-white font-bold border-b border-white/5 pb-2">
              CONTACT DETAILS INDEX
            </span>
            <div className="flex flex-col gap-3 text-xs text-zinc-500">
              <div className="flex gap-2.5">
                <MapPin className="w-4 h-4 text-primary-accent shrink-0 mt-0.5" />
                <p className="leading-relaxed text-zinc-400">
                  Teli Mohalla, Ganaheda, Pushkar, Rajasthan 305022
                </p>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-primary-accent shrink-0" />
                <p className="font-mono text-zinc-300">094611 51542</p>
              </div>
              <p className="text-[10px] font-mono leading-relaxed mt-2 text-zinc-600 uppercase">
                *CALL FOR CASUAL DROP-IN SESSION DISCOUNTS AND SPECIALIST TRAINER CONTRACTS.
              </p>
            </div>
          </div>

        </div>

        {/* Separator base and copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
            © {new Date().getFullYear()} THE POWER HOUSE GYM PUSHKAR. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
            FORGING POWER SINCE 2016 • RAJASTHAN, INDIA
          </p>
        </div>

      </div>
    </footer>
  );
}
