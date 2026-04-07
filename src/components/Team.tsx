import { motion } from 'motion/react';

const TEAM = [
  { name: "Tore N. Hansen", role: "CEO & Co-founder", img: "/brand_assets/Tore grayscale.png" },
  { name: "Dr. Per Avseth", role: "CTO & Co-founder", img: "/brand_assets/Per.png" },
  { name: "Dr. Åsmund Drottning", role: "COO & Co-founder", img: "/brand_assets/Picture1.jpg" },
  { name: "Ivan Lehocki", role: "Lead Data Scientist & Co-founder", img: "/brand_assets/Ivan_profile_pic.jpeg" },
  { name: "Kristian Angard", role: "Lead Petroleum System Analyst & Co-founder", img: "/brand_assets/Kristian grayscale.png" },
  { name: "Dr. Erling Jensen", role: "Lead Software Architect & Co-founder", img: "/brand_assets/Erling.JPG" },
  { name: "Tor Arne Johansen", role: "Professor Emeritus, UiB & Co-founder", img: "/brand_assets/Tor Arne.JPG" },
  { name: "Zain UI Abideen", role: "Geophysicist", img: "/brand_assets/Zain2.png" }
];

export default function Team() {
  return (
    <section className="py-25 bg-gradient-to-br from-navy via-purple-dark/22 to-navy" id="team">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Our Team
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            The people behind the science
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle mx-auto"
          >
            A founding team of geophysicists, data scientists, and software engineers — united by a shared mission to make subsurface intelligence more reliable and accessible.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, i) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="group relative bg-gradient-to-br from-navy-lighter/95 to-purple-dark/18 border border-purple/28 rounded-2xl overflow-hidden flex flex-col transition-all duration-320 hover:border-purple/65 hover:-translate-y-1.5 hover:shadow-[0_24px_64px_rgba(0,0,0,0.5),0_0_0_1px_rgba(80,61,129,0.2)]"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple via-pink to-pink opacity-0 transition-opacity duration-320 group-hover:opacity-100 pointer-events-none z-20" />
              
              <div className="relative overflow-hidden aspect-square bg-navy-lighter">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale brightness-90 transition-all duration-520 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-navy/72 to-transparent pointer-events-none z-10" />
              </div>
              
              <div className="p-5 flex flex-col gap-1">
                <h4 className="text-[0.92rem] font-bold text-white leading-tight tracking-tight">
                  {member.name}
                </h4>
                <p className="text-[0.75rem] text-muted leading-relaxed transition-colors duration-300 group-hover:text-pink">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
