import { motion } from 'motion/react';

const TECH_CARDS = [
  {
    title: <>DIG DEEP AVO<br />Feasibility Modelling</>,
    desc: "Geologically constrained AVO feasibility maps and volumes that predict which seismic signatures to expect for different reservoir fluid and lithology scenarios.",
    img: "/brand_assets/DIG Deep3D.png"
  },
  {
    title: <>Density Ratio<br />Inversion</>,
    desc: "A proprietary inversion method extracting acoustic impedance and density ratios directly from seismic AVO data without conventional approximations.",
    img: "/brand_assets/Desnsityratio.png"
  },
  {
    title: <><span>IRPM</span> — Inverse Rock<br />Physics Modelling</>,
    desc: "Stochastic and probabilistic rock physics modelling predicting reservoir properties such as porosity, saturation, and lithology directly from seismic data.",
    img: "/brand_assets/IRPMtech.png"
  }
];

export default function Technology() {
  return (
    <section className="py-25 bg-gradient-to-br from-navy-light via-purple-dark/28 to-navy-light" id="technology">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label">Proprietary Technology</p>
          <h2 className="section-title">Core methods, built in-house</h2>
          <p className="section-subtitle mx-auto">Three proprietary rock physics frameworks — developed over decades of research — that differentiate DIG Technology from conventional seismic service providers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TECH_CARDS.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="group relative bg-gradient-to-br from-navy-lighter/95 to-purple-dark/18 border border-purple/28 rounded-2xl overflow-hidden flex flex-col transition-all duration-320 hover:border-purple/60 hover:-translate-y-[5px] hover:shadow-[0_24px_64px_rgba(0,0,0,0.5),0_0_0_1px_rgba(80,61,129,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple/18 to-transparent opacity-100 transition-opacity duration-320 group-hover:opacity-200 pointer-events-none z-0" />
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple via-pink to-pink opacity-0 transition-opacity duration-320 group-hover:opacity-100 pointer-events-none z-20" />
              
              <div className="p-7 flex flex-col relative z-10">
                <span className="text-[0.6rem] font-bold tracking-[0.22em] uppercase text-pink mb-3.5">
                  Proprietary
                </span>
                <h3 className="text-base font-extrabold leading-tight text-white mb-3.5 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-[0.84rem] text-off-white/85 leading-relaxed">
                  {card.desc}
                </p>
              </div>
              
              <div className="p-5 pt-0 relative z-10 mt-auto">
                <div className="bg-navy/40 rounded-lg border border-purple/15 overflow-hidden h-52 flex items-center justify-center p-2">
                  <img 
                    src={card.img} 
                    alt="" 
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
