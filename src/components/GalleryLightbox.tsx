import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, ZoomIn, Compass } from 'lucide-react';
import { GALLERY_IMAGES } from '../types';

export default function GalleryLightbox() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'facilities' | 'training' | 'lifestyle'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter images based on state active tab
  const filteredImages = selectedCategory === 'all' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === selectedCategory);

  const openLightbox = (id: string) => {
    // Look up within the active filtered list to maintain carousel sequence
    const idx = filteredImages.findIndex(img => img.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev !== null && prev > 0) ? prev - 1 : filteredImages.length - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev !== null && prev < filteredImages.length - 1) ? prev + 1 : 0);
    }
  };

  return (
    <section 
      id="gallery" 
      ref={containerRef}
      className="relative py-24 md:py-32 bg-[#0E0E0E] overflow-hidden border-b border-white/5"
    >
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary-accent/5 rounded-full blur-[130px] pointer-events-none animate-glow" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 rounded-md mb-4">
            <ImageIcon className="w-3.5 h-3.5 text-primary-accent" />
            <span className="text-[10px] font-mono tracking-widest text-[#FF5A1F] uppercase font-semibold">
              VISUAL DECK
            </span>
          </div>
          
          <h2 className="font-bebas text-5xl md:text-7xl font-bold tracking-tight text-white mb-2 leading-none">
            IRON <span className="text-primary-accent">GALLERY</span>
          </h2>
          
          <p className="text-zinc-400 font-sans text-xs md:text-sm">
            Step inside Pushkar's primary fitness landscape. Look at our premium specialized equipment, heavy lifters, and training splits.
          </p>

          {/* Filter Navigation Category bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {(['all', 'facilities', 'training', 'lifestyle'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-xl text-[10px] font-mono uppercase tracking-widest transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary-accent text-white font-bold ring-1 ring-primary-accent/30'
                    : 'bg-zinc-950 border border-white/5 text-zinc-400 hover:text-white hover:bg-neutral-900'
                }`}
              >
                {cat === 'all' ? 'show work' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid Masonry-style layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                id={`gal-item-${item.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-zinc-950 border border-white/5 cursor-pointer"
                onClick={() => openLightbox(item.id)}
              >
                {/* Foreground visual image of the Gym */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  loading="lazy"
                  className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-500 filter brightness-[0.8] contrast-[1.05]"
                />

                {/* Overlying title panel reveal */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <div className="p-1 px-2.5 bg-primary-accent/90 rounded text-[8px] font-mono font-bold tracking-widest text-white w-max uppercase mb-2">
                    {item.category}
                  </div>
                  <h4 className="font-bebas text-2xl tracking-wide text-white leading-none">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 mt-2">
                    <span>LAUNCH LIGHTBOX</span> <ZoomIn className="w-3.5 h-3.5 text-primary-accent" />
                  </div>
                </div>

                {/* Micro zoom action trigger indicator always visible on desktop corners */}
                <div className="absolute top-4 right-4 p-2 bg-black/40 rounded-lg group-hover:bg-primary-accent transition-colors z-20">
                  <ZoomIn className="w-3.5 h-3.5 text-white" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Luxury Immersive Lightbox Screen Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close trigger indicator at the top corner */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-3 rounded-full bg-zinc-900 hover:bg-primary-accent text-zinc-400 hover:text-white transition-all z-50 cursor-pointer border border-white/5"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Slider container panel */}
            <div 
              className="relative max-w-5xl w-full aspect-square md:aspect-[4/3] max-h-[80vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image box frame */}
              <motion.img
                key={filteredImages[lightboxIndex].id}
                src={filteredImages[lightboxIndex].image}
                alt={filteredImages[lightboxIndex].title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-contain rounded-xl shadow-2xl filter contrast-[1.05]"
              />

              {/* Navigation Left Control */}
              <button
                onClick={handlePrev}
                aria-label="Previous gallery image"
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-zinc-900/80 hover:bg-primary-accent text-white rounded-full z-10 transition-colors cursor-pointer border border-white/5"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Navigation Right Control */}
              <button
                onClick={handleNext}
                aria-label="Next gallery image"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-zinc-900/80 hover:bg-primary-accent text-white rounded-full z-10 transition-colors cursor-pointer border border-white/5"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Subtext info under lightbox */}
            <div className="mt-6 text-center max-w-sm absolute bottom-12 z-10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-primary-accent font-bold">
                IMAGE {lightboxIndex + 1} OF {filteredImages.length}
              </span>
              <h4 className="font-bebas text-3xl tracking-wide text-white mt-1">
                {filteredImages[lightboxIndex].title}
              </h4>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
