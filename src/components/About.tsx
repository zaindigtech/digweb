import { motion } from 'motion/react';
import { Sun, Activity, Leaf, Database } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Sun className="text-pink" />,
      title: "Deep Exploration & R&D Expertise",
      text: "Our founders bring career experience from major oil companies, academia, and the seismic service industry — spanning rock physics, AVO analysis, quantitative inversion, reservoir prediction, petroleum systems, and software engineering."
    },
    {
      icon: <Activity className="text-pink" />,
      title: "Rock Physics & AVO-Driven Technology",
      text: "We develop and implement innovative geophysical workflows that extract maximum value from seismic and well data — grounded in rigorous rock physics theory rather than black-box processing."
    },
    {
      icon: <Leaf className="text-pink" />,
      title: "DIG DEEP — Subsurface Prediction",
      text: "Our proprietary DIG DEEP technology predicts rock properties away from well control, guided by rock physics. The same framework applies from frontier exploration through appraisal, resource mapping, and time-lapse analysis in mature fields."
    },
    {
      icon: <Database className="text-pink" />,
      title: "Full Field Lifecycle & Beyond",
      text: "From CO₂ storage monitoring and shallow geohazard mapping to geothermal aquifer characterisation — our methods are field-agnostic. Wherever the subsurface holds answers, we help you read them."
    }
  ];

  const stats = [
    { num: "20", suffix: "+", label: "Years of combined experience" },
    { num: "10", suffix: "+", label: "Peer-reviewed publications" },
    { num: "2021", suffix: "", label: "Founded in Oslo, Norway" }
  ];

  return (
    <section className="relative py-25 overflow-hidden bg-navy" id="about">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 mix-blend-overlay">
        <img 
          src="/brand_assets/contour.jpg" 
          alt="" 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute inset-0 z-1 bg-gradient-to-br from-navy/80 via-purple/20 to-navy/90 pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-3xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Who We Are
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Born from exploration.<br />Built on rock physics.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle max-w-none mt-5"
          >
            Founded in 2021 by a team with 20+ years of combined industry and R&D experience, DIG Technology bridges deep-domain geoscience with proprietary data science — delivering subsurface intelligence that major operators trust.
          </motion.p>

          <div className="mt-12 flex flex-col">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="flex gap-5 items-start py-5 border-b border-purple/18 last:border-none"
              >
                <div className="shrink-0 w-11 h-11 bg-gradient-to-br from-purple/25 to-navy-light/12 border border-purple/38 rounded-xl flex items-center justify-center">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-[0.92rem] font-bold text-white mb-1.5 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-[0.84rem] text-muted leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex gap-0 mt-12 pt-9 border-t border-purple/22">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex-1 pr-8 border-r border-purple/15 mr-8 last:border-none last:mr-0 last:pr-0"
              >
                <div className="text-3xl font-extrabold text-white tracking-tight leading-none mb-1.5">
                  {stat.num}<span className="text-pink">{stat.suffix}</span>
                </div>
                <div className="text-[0.78rem] text-muted leading-normal">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
