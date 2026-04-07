import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    eyebrow: 'Subsurface Intelligence Platform',
    headingHtml: <>Navigate <span className="text-pink">complexity</span><br />and reduce risk</>,
    description: 'DIG Technology delivers world-class seismic data processing, imaging, and geophysical analysis — built for every stage of the field lifecycle, from pioneer exploration to CO₂ monitoring.',
    type: 'portrait',
    src: '/brand_assets/Per.png',
    alt: 'Dr. Per Avseth, CTO of DIG Technology',
    quote: 'The rock remembers, We support you read it',
    name: 'Dr. Per Avseth',
    role: 'DIG CTO & Co-Founder'
  },
  {
    eyebrow: 'Rock Physics Technology',
    headingHtml: <><span className="text-pink">IRPM</span><br />– Inverse Rock Physics Modelling</>,
    description: 'Prediction of rock properties directly from seismic AVO data using stochastic and probabilistic Inverse Rock Physics Modelling.',
    type: 'product',
    src: '/brand_assets/IRPM.png',
    alt: 'IRPM subsurface property prediction model',
    label: 'IRPM Technology',
    blend: true
  },
  {
    eyebrow: 'Reservoir Characterization',
    headingHtml: <>DIG DEEP <span className="text-pink">3D</span></>,
    description: 'Predict rock properties away from well control guided by rock physics.',
    type: 'product',
    src: '/brand_assets/DIG Deep3D.png',
    alt: 'DIG DEEP 3D reservoir property prediction volume',
    label: 'DIG DEEP 3D',
    blend: false
  }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5200);
    return () => clearInterval(interval);
  }, [isPaused]);

  const currentSlide = SLIDES[currentIndex];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video 
          className="absolute inset-0 w-full h-full object-cover opacity-30" 
          autoPlay 
          muted 
          loop 
          playsInline
        >
          <source src="/brand_assets/background video for Header.mp4" type="video/mp4" />
        </video>
        
        {/* Subsurface Contour Map Overlay */}
        <div className="absolute inset-0 opacity-[0.06] mix-blend-screen pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,200 Q250,150 500,200 T1000,200" fill="none" stroke="white" strokeWidth="1" />
            <path d="M0,300 Q250,250 500,300 T1000,300" fill="none" stroke="white" strokeWidth="1" />
            <path d="M0,400 Q250,350 500,400 T1000,400" fill="none" stroke="white" strokeWidth="1" />
            <path d="M0,500 Q250,450 500,500 T1000,500" fill="none" stroke="white" strokeWidth="1" />
            <path d="M0,600 Q250,550 500,600 T1000,600" fill="none" stroke="white" strokeWidth="1" />
            <path d="M0,700 Q250,650 500,700 T1000,700" fill="none" stroke="white" strokeWidth="1" />
          </svg>
        </div>

        <div className="absolute inset-0 bg-gradient-to-br from-navy/80 via-navy/55 to-navy/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_50%,rgba(80,61,129,0.22)_0%,transparent_65%)]" />
      </div>

      <div className="container relative z-10 pt-30 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-y-12 lg:gap-x-15 items-start">
          {/* Text Column */}
          <div className="order-1 relative h-[380px] md:h-[420px] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex flex-col justify-start"
              >
                <div className="flex items-center gap-2 text-[0.78rem] font-semibold tracking-widest uppercase text-pink mb-5">
                  <div className="w-6 h-0.5 bg-pink rounded-full" />
                  {currentSlide.eyebrow}
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4">
                  {currentSlide.headingHtml}
                </h1>
                <p className="text-base md:text-lg text-muted leading-relaxed max-w-lg">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Visual Column */}
          <div className="order-2 relative w-full lg:w-[420px] h-[460px] flex items-start justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex flex-col items-center"
              >
                {currentSlide.type === 'portrait' ? (
                  <div className="flex flex-col items-center text-center w-[380px] pt-5">
                    <div className="relative w-58 h-58 mb-6 rounded-full overflow-hidden border-2 border-white/10 bg-navy-lighter">
                      <img 
                        src={currentSlide.src} 
                        alt={currentSlide.alt} 
                        className="relative z-10 w-full h-full object-cover brightness-110 contrast-105" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="relative bg-navy-lighter/85 border border-purple/35 rounded-xl p-4 backdrop-blur-md w-full overflow-hidden shadow-2xl">
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple to-pink" />
                      <p className="text-[0.88rem] font-medium italic text-white leading-relaxed mb-0">
                        "{currentSlide.quote}"
                      </p>
                      <div className="w-7 h-0.5 bg-gradient-to-r from-purple to-pink rounded-full mx-auto my-2" />
                      <p className="text-[0.75rem] font-extrabold tracking-widest uppercase text-white mb-1">
                        {currentSlide.name}
                      </p>
                      <p className="text-[0.63rem] font-semibold tracking-widest uppercase text-pink">
                        {currentSlide.role}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex flex-col items-center gap-5 w-full pt-5">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-85 h-85 rounded-full bg-radial-gradient from-purple/55 to-transparent blur-3xl pointer-events-none" />
                    <img 
                      src={currentSlide.src} 
                      alt={currentSlide.alt} 
                      className={`relative z-10 w-90 h-90 object-contain ${currentSlide.blend ? 'mix-blend-multiply' : 'mix-blend-screen'}`}
                      referrerPolicy="no-referrer"
                    />
                    <span className="relative z-10 text-[0.68rem] font-bold tracking-widest uppercase text-pink bg-pink/10 border border-pink/22 px-4 py-1.5 rounded-full">
                      {currentSlide.label}
                    </span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Buttons Column */}
          <div className="order-3 lg:col-start-1 flex flex-nowrap gap-4">
            <a href="#contact" className="btn btn-primary whitespace-nowrap">
              Discuss your project
              <ArrowRight size={18} />
            </a>
            <a href="#technology" className="btn btn-outline whitespace-nowrap">Explore Technology</a>
          </div>
        </div>

        <div className="flex items-center gap-2.5 mt-3 pb-12">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-350 ${
                currentIndex === i ? 'w-8 bg-pink shadow-[0_0_12px_rgba(245,108,129,0.55)]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
