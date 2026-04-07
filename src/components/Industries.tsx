import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const INDUSTRIES = [
  {
    id: 0,
    tab: 'Frontier Exploration',
    eyebrow: 'Frontier Exploration',
    desc: 'De-risking exploration in data-sparse and underexplored subsurface regions through advanced geophysical analysis.',
    img: '/brand_assets/frontier.png'
  },
  {
    id: 1,
    tab: 'Appraisal & Delineation',
    eyebrow: 'Appraisal & Delineation',
    desc: 'Quantify uncertainties in reservoir properties and extend geological models laterally away from sparse well control.',
    img: '/brand_assets/appraisel.png'
  },
  {
    id: 2,
    tab: '4D Production Monitoring',
    eyebrow: '4D Production Monitoring',
    desc: 'Time-lapse seismic analysis to track fluid movement and pressure changes in mature, producing fields.',
    img: '/brand_assets/4Dmonitoring.png'
  },
  {
    id: 3,
    tab: 'CO₂ Storage Monitoring',
    eyebrow: 'CO₂ Storage Monitoring',
    desc: 'Rock-physics workflows for detecting and tracking CO₂ injection plumes in subsurface storage formations.',
    img: '/brand_assets/co2storage.png'
  },
  {
    id: 4,
    tab: 'Geothermal',
    eyebrow: 'Geothermal',
    desc: 'Geothermal aquifer characterization using the same proven integrated methodology.',
    img: '/brand_assets/geothermal.png'
  }
];

export default function Industries() {
  const [activeId, setActiveId] = useState(0);

  return (
    <section className="py-25 bg-gradient-to-br from-navy via-purple-dark/20 to-navy" id="industries">
      <div className="container">
        <div className="mb-13">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Industry Applications
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Built for every stage<br />of the field lifecycle
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle max-w-2xl"
          >
            From frontier exploration to CO₂ storage monitoring and geothermal, we deliver rock physics–driven seismic insights to reduce uncertainty and guide decisions.
          </motion.p>
        </div>

        <div className="flex border-b border-purple/30 overflow-x-auto scrollbar-hide">
          {INDUSTRIES.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setActiveId(ind.id)}
              className={`relative shrink-0 px-7 py-3.5 text-[0.82rem] font-semibold tracking-wide cursor-pointer whitespace-nowrap transition-all duration-220 ${
                activeId === ind.id 
                  ? 'text-white bg-gradient-to-b from-purple-dark/22 to-purple/8' 
                  : 'text-muted hover:text-white'
              }`}
            >
              {ind.tab}
              {activeId === ind.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-gradient-to-r from-purple to-pink rounded-t-sm"
                />
              )}
            </button>
          ))}
        </div>

        <div className="relative h-[640px] md:h-[460px] border border-purple/30 border-t-0 rounded-b-2xl overflow-hidden bg-gradient-to-br from-navy-light/98 via-purple-dark/10 to-navy-light/98">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 grid grid-cols-1 md:grid-cols-[2fr_3fr]"
            >
              <div className="p-8 md:p-10 flex flex-col justify-center bg-gradient-to-b from-purple-dark/20 to-navy-light/60 border-r border-purple/18">
                <div className="flex items-center gap-2 text-[0.72rem] font-bold tracking-widest uppercase text-pink mb-5">
                  <div className="w-5 h-0.5 bg-pink rounded-full shrink-0" />
                  {INDUSTRIES[activeId].eyebrow}
                </div>
                <p className="text-lg md:text-xl text-off-white leading-relaxed max-w-md">
                  {INDUSTRIES[activeId].desc}
                </p>
              </div>
              <div className="relative overflow-hidden border-l border-white/10">
                <img 
                  src={INDUSTRIES[activeId].img} 
                  alt="" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
