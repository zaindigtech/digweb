import { motion } from 'motion/react';

const SERVICES = [
  {
    title: "DIG DEEP AVO Feasibility Modelling",
    desc: "Geologically constrained AVO feasibility maps and volumes — identify which AVO signatures to expect for different reservoir fluid and quality scenarios."
  },
  {
    title: "Seismic Reservoir Prediction & Classification",
    desc: "Seismic reservoir property prediction and classification constrained by burial history and multi-scenario AVO feasibility modelling."
  },
  {
    title: "Well Data AVO Feasibility & Classification",
    desc: "Geology-constrained AVO feasibility modelling, prediction and classification of well and pseudo-well data within a prospect outline."
  },
  {
    title: "Well Log QC, Screening & Exploratory Analysis",
    desc: "Exploratory well log data analysis including rock physics diagnostics of cement volume, sorting, clay content and elastic properties using in-house software."
  },
  {
    title: "Density Ratio Inversion",
    desc: "Acoustic impedance and density prediction from seismic AVO data — directly linkable to hydrocarbon saturation."
  },
  {
    title: "IRPM Analysis",
    desc: "Prediction of rock properties directly from seismic AVO data using stochastic and probabilistic Inverse Rock Physics Modelling."
  },
  {
    title: "Fast-track APA Application Support",
    desc: "G&G team with experience in technical work and APA preparation — including fast-track AVO feasibility as basis for APA prospects."
  },
  {
    title: "Exploration G&G Screening",
    desc: "Screening for near-infrastructure and frontier exploration opportunities across basins of interest."
  },
  {
    title: "Training Courses",
    desc: "In-house and on-site training in Rock Physics and Quantitative Seismic Interpretation — typically 3–5 days, tailored to your team."
  }
];

export default function Services() {
  return (
    <section className="py-25 bg-gradient-to-br from-navy-light via-purple-dark/28 to-navy-light" id="services">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Our Services
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Specialist geophysical services,<br />built around your project
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle mx-auto"
          >
            From AVO feasibility through to full reservoir characterisation — our rock physics–driven services cover every stage of the subsurface workflow.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              className="group relative overflow-hidden bg-gradient-to-br from-navy-lighter/92 to-purple-dark/15 border border-purple/25 rounded-2xl p-8 min-h-[220px] flex flex-col transition-all duration-300 hover:border-purple/55 hover:shadow-[0_16px_48px_rgba(0,0,0,0.4),0_0_0_1px_rgba(80,61,129,0.14)] hover:-translate-y-1"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple via-pink to-pink opacity-0 transition-opacity duration-320 group-hover:opacity-100 pointer-events-none z-20" />
              
              <div className="min-h-[56px] flex items-start mb-4">
                <h3 className="text-[0.95rem] font-bold text-pink leading-tight relative z-10">
                  {svc.title}
                </h3>
              </div>
              
              <div className="w-full h-[2px] bg-gradient-to-r from-pink/80 via-pink/60 to-pink/40 mb-6" />

              <p className="text-[0.84rem] text-off-white/80 leading-relaxed relative z-10">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
