import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Flame, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../types';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Background glow trigger
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll progress tracking
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    NAV_LINKS.forEach((link) => {
      const section = document.getElementById(link.href.replace('#', ''));
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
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
    <>
      {/* Absolute top Scroll progress indicator */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-neutral-900 z-50">
        <div 
          className="h-full bg-gradient-to-r from-primary-accent to-amber-500 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <motion.header
        id="app-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className={`fixed top-1 left-0 right-0 z-40 mx-auto max-w-7xl px-4 transition-all duration-300 ${
          isScrolled ? 'top-3' : 'top-1 md:top-4'
        }`}
      >
        <div 
          className={`flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300 ${
            isScrolled 
              ? 'glass-panel-heavy shadow-2xl shadow-[#000000]/85 border-white/10 py-3' 
              : 'border-transparent bg-transparent'
          }`}
        >
          {/* Logo Brand Title */}
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); handleLinkClick('#home'); }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative w-9 h-9 bg-primary-accent rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
              <Flame className="w-5 h-5 text-white fill-white/10" />
              {/* Monogram absolute border pulse */}
              <div className="absolute -inset-1 border border-primary-accent/30 rounded-xl group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-bebas text-xl md:text-2xl tracking-widest leading-none text-white font-bold group-hover:text-primary-accent transition-colors">
                POWER HOUSE
              </span>
              <span className="text-[8px] font-mono tracking-widest text-zinc-400 leading-none">
                PUSHKAR • ROYAL LIFT
              </span>
            </div>
          </a>

          {/* Desktop Navigation Link rails */}
          <nav role="navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                className={`text-xs uppercase font-mono tracking-widest transition-all relative py-2 ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-primary-accent font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
                {activeSection === link.href.replace('#', '') && (
                  <motion.div 
                    layoutId="activeLinkGlow" 
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary-accent rounded-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* CTA Join Button and mobile menu trigger */}
          <div className="flex items-center gap-3">
            <a 
              href="#pricing"
              onClick={(e) => { e.preventDefault(); handleLinkClick('#pricing'); }}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs uppercase font-mono tracking-widest bg-gradient-to-r from-primary-accent to-orange-600 font-bold hover:scale-[1.03] active:scale-[0.98] transition-all hover:shadow-lg hover:shadow-primary-accent/20 cursor-pointer"
            >
              Join Now <ArrowRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Nav Button */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle navigation menu"
              className="p-2.5 bg-zinc-900 border border-white/5 rounded-xl hover:bg-zinc-800 text-white lg:hidden transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-35 bg-[#050505]/95 backdrop-blur-md lg:hidden flex flex-col justify-center px-8"
          >
            {/* Visual background atmospheric noise */}
            <div className="absolute top-1/4 right-10 w-64 h-64 bg-primary-accent/10 rounded-full blur-[80px]" />

            <div className="flex flex-col gap-6 max-w-md mx-auto w-full">
              <span className="font-mono text-[9px] uppercase tracking-widest text-primary-accent font-semibold border-b border-white/10 pb-2">
                NAVIGATION PATHS
              </span>
              
              <ul className="flex flex-col gap-4">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                      className={`font-bebas text-4xl tracking-wider hover:text-primary-accent transition-colors uppercase ${
                        activeSection === link.href.replace('#', '') ? 'text-primary-accent' : 'text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-col gap-4 pt-6 border-t border-white/10">
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Located in Teli Mohalla, Ganaheda, Pushkar, Rajasthan. Start your elite evolution today.
                </p>
                <div className="flex gap-2">
                  <a
                    href="#pricing"
                    onClick={(e) => { e.preventDefault(); handleLinkClick('#pricing'); }}
                    className="flex-1 text-center py-3 bg-gradient-to-r from-primary-accent to-orange-600 font-bold uppercase font-mono tracking-widest text-xs rounded-xl"
                  >
                    Secure Membership
                  </a>
                  <a
                    href="tel:09461151542"
                    className="flex-1 text-center py-3 bg-zinc-900 border border-white/5 font-semibold text-zinc-300 uppercase font-mono tracking-widest text-xs rounded-xl"
                  >
                    Call Gym
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
