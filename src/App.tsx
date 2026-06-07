import { useState } from 'react';
import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WhyChooseUs from './components/WhyChooseUs';
import Programs from './components/Programs';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Transformations from './components/Transformations';
import Pricing from './components/Pricing';
import GalleryLightbox from './components/GalleryLightbox';
import Location from './components/Location';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        <Loader onComplete={() => setIsLoading(false)} />
      ) : (
        <div id="application-wrapper" className="min-h-screen bg-[#050505] text-white">
          {/* Main Floating Header */}
          <Header />

          {/* Sequential Page Modules */}
          <main id="main-content" role="main">
            <Hero />
            <Stats />
            <WhyChooseUs />
            <Programs />
            <Experience />
            <Testimonials />
            <Transformations />
            <Pricing />
            <GalleryLightbox />
            <Location />
            <FinalCTA />
          </main>

          {/* Core Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
