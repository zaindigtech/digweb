import { motion } from 'motion/react';

const CLIENTS = [
  { name: 'Aker BP', logo: '/brand_assets/AkerBP_logo.jpg' },
  { name: 'INPEX', logo: '/brand_assets/inpex_logo.png' },
  { name: 'OMV', logo: '/brand_assets/OMV_logo.jpg' },
  { name: 'Petronas', logo: '/brand_assets/Petronas_logo.png' },
];

const PARTNERS = [
  { name: 'PGS', logo: '/brand_assets/PGS_LOGO_RGB.gif' },
];

export default function Trust() {
  return (
    <section className="py-25 bg-gradient-to-br from-navy-light via-purple-dark/22 to-navy-light" id="trust">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Clients & Partners
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Trusted by industry leaders
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle mx-auto"
          >
            Leading exploration and production companies trust DIG Technology to reduce subsurface uncertainty and sharpen investment decisions.
          </motion.p>
        </div>

        <div className="mb-12">
          <p className="flex items-center gap-4 text-[0.7rem] font-bold tracking-[0.18em] uppercase text-muted mb-5 after:content-[''] after:flex-1 after:h-px after:bg-gradient-to-r after:from-purple/35 after:to-transparent">
            Clients
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {CLIENTS.map((client, i) => (
              <motion.div 
                key={client.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                className="group relative bg-gradient-to-br from-navy-lighter/88 to-purple-dark/12 border border-purple/20 rounded-xl h-22 flex items-center justify-center p-5 overflow-hidden transition-all duration-320 hover:border-purple/55 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.4),0_0_0_1px_rgba(80,61,129,0.14)]"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple via-pink to-pink opacity-0 transition-opacity duration-320 group-hover:opacity-100 pointer-events-none z-20" />
                <img 
                  src={client.logo} 
                  alt={client.name} 
                  className="max-w-full max-h-10 object-contain grayscale brightness-150 opacity-50 transition-all duration-380 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <p className="flex items-center gap-4 text-[0.7rem] font-bold tracking-[0.18em] uppercase text-muted mb-5 after:content-[''] after:flex-1 after:h-px after:bg-gradient-to-r after:from-purple/35 after:to-transparent">
            Partners
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {PARTNERS.map((partner, i) => (
              <motion.div 
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="group relative bg-gradient-to-br from-navy-lighter/88 to-purple-dark/12 border border-purple/20 rounded-xl h-22 flex items-center justify-center p-5 overflow-hidden transition-all duration-300 hover:border-purple/55 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple via-pink to-pink opacity-0 transition-opacity duration-320 group-hover:opacity-100 pointer-events-none z-20" />
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="max-w-full max-h-10 object-contain grayscale brightness-150 opacity-50 transition-all duration-400 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
