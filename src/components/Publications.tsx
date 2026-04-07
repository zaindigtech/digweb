import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink } from 'lucide-react';

const PUB_DATA = [
  {
    group: "AVO Feasibility Modelling",
    sections: [
      {
        title: "Peer-reviewed",
        items: [
          { type: "Article", title: "3D Subsurface Modeling of Multi-Scenario Rock Property and AVO Feasibility Cubes — An Integrated Workflow", authors: "Per Avseth & Ivan Lehocki", source: "Frontiers in Earth Science", year: "2021", link: "https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2021.642363/full" },
          { type: "Article", title: "Seismic methods for fluid discrimination in areas with complex geologic history — A case example from the Barents Sea", authors: "Ivan Lehocki, Per Avseth & Nazmul Haque Mondol", source: "Interpretation", year: "2020", link: "https://doi.org/10.1190/INT-2019-0057.1" },
          { type: "Article", title: "From cradle to grave: how burial history controls the rock-physics properties of quartzose sandstones", authors: "Ivan Lehocki & Per Avseth", source: "Geophysical Prospecting", year: "2020", link: "https://onlinelibrary.wiley.com/doi/abs/10.1111/1365-2478.13039" }
        ]
      },
      {
        title: "Conference Papers & Magazine Articles",
        items: [
          { type: "Article", title: "Did you know that rocks have memory?", authors: "Åsmund Drottning, Per Avseth & Tore N. Hansen", source: "GeoExpro", year: "2023", link: "https://geoexpro.com/did-you-know-that-rocks-have-memory/" },
          { type: "Conference", title: "A New Integrated Workflow to Generate AVO Feasibility Maps for Prospect De-Risking", authors: "P. Avseth, I. Lehocki, K. Angard, T. Hansen, E. Shelavina, S. Schjelderup", source: "EAGE 82nd Conference", year: "2020", link: "https://www.earthdoc.org/content/papers/10.3997/2214-4609.202010498" },
          { type: "Article", title: "Exploration workflow for real-time modelling of rock property and AVO feasibilities — a Barents Sea demonstration", authors: "Per Avseth, Ivan Lehocki, Laurent Feuilleaubois, Tore N. Hansen, Kristian Angard & Cyrille Reiser", source: "First Break", year: "2020", link: "https://www.earthdoc.org/content/journals/10.3997/1365-2397.fb2020065" }
        ]
      }
    ]
  },
  {
    group: "Density Ratio Inversion",
    sections: [
      {
        title: "Peer-reviewed",
        items: [
          { type: "Article", title: "Algorithms for extraction of reliable density ratios from pre-stack seismic data — Part 1: Theory", authors: "Ivan Lehocki, Tapan Mukerji, Per Avseth & Erling Hugo Jensen", source: "Geophysical Prospecting", year: "2025", link: "#" },
          { type: "Article", title: "Algorithms for extraction of reliable density ratios from pre-stack seismic data — Part 2: Applications", authors: "Ivan Lehocki, Tapan Mukerji, Per Avseth & Erling Hugo Jensen", source: "Geophysical Prospecting", year: "2025", link: "#" }
        ]
      }
    ]
  },
  {
    group: "Inverse Rock Physics Modelling",
    sections: [
      {
        title: "Peer-reviewed",
        items: [
          { type: "Article", title: "Inverse rock physics modeling for reservoir quality prediction", authors: "Tor Arne Johansen, Erling Hugo Jensen, Gary Mavko & Jack Dvorkin", source: "Geophysics", year: "2013", link: "#" },
          { type: "Article", title: "Quantitative seismic interpretation using inverse rock physics modelling", authors: "Knut Bredesen, Erling Hugo Jensen, Tor Arne Johansen & Per Avseth", source: "Petroleum Geoscience", year: "2015", link: "#" }
        ]
      }
    ]
  }
];

export default function Publications() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-25 bg-gradient-to-br from-navy-light via-purple-dark/22 to-navy-light" id="publications">
      <div className="container">
        <div className="max-w-2xl mb-13">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Publications & Resources
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title"
          >
            Research & Technical Output
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Peer-reviewed papers, conference contributions, and technical presentations from the DIG Technology team — spanning AVO modelling, seismic inversion, and rock physics.
          </motion.p>
        </div>

        <div className="flex border-b border-purple/30 overflow-x-auto scrollbar-hide">
          {PUB_DATA.map((group, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`relative shrink-0 px-6 py-3.5 text-[0.82rem] font-semibold tracking-wide cursor-pointer whitespace-nowrap transition-all duration-220 ${
                activeTab === i 
                  ? 'text-white bg-gradient-to-b from-purple-dark/22 to-purple/8' 
                  : 'text-muted hover:text-white'
              }`}
            >
              {group.group}
              {activeTab === i && (
                <motion.div 
                  layoutId="pubTab"
                  className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-gradient-to-r from-purple to-pink rounded-t-sm"
                />
              )}
            </button>
          ))}
        </div>

        <div className="border border-purple/30 border-t-0 rounded-b-2xl bg-gradient-to-br from-navy-light/98 via-purple-dark/8 to-navy-light/98 p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {PUB_DATA[activeTab].sections.map((section, si) => (
                <div key={si} className="mb-10 last:mb-0">
                  <p className="flex items-center gap-4 text-[0.68rem] font-bold tracking-[0.18em] uppercase text-muted mb-4 after:content-[''] after:flex-1 after:h-px after:bg-gradient-to-r after:from-purple/35 after:to-transparent">
                    {section.title}
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {section.items.map((item, ii) => (
                      <div 
                        key={ii}
                        className="group relative bg-gradient-to-br from-navy-lighter/88 to-purple-dark/10 border border-purple/20 rounded-xl p-5 flex flex-wrap md:flex-nowrap items-start gap-4 overflow-hidden transition-all duration-280 hover:border-purple/45 hover:shadow-[0_8px_28px_rgba(0,0,0,0.35)] hover:-translate-y-0.5"
                      >
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple/55 via-pink/30 via-purple/55 to-transparent opacity-0 transition-opacity duration-280 group-hover:opacity-100" />
                        
                        <span className={`shrink-0 text-[0.58rem] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md mt-1 whitespace-nowrap border ${
                          item.type === 'Article' ? 'bg-pink/10 border-pink/28 text-pink' : 
                          item.type === 'Conference' ? 'bg-teal/8 border-teal/24 text-teal' : 
                          'bg-purple/22 border-purple/42 text-off-white'
                        }`}>
                          {item.type}
                        </span>
                        
                        <div className="flex-1 min-w-0">
                          <p className="text-[0.88rem] font-semibold text-white leading-relaxed mb-1.5">
                            {item.title}
                          </p>
                          <p className="text-[0.76rem] leading-relaxed">
                            <span className="text-off-white/70">{item.authors}</span>
                            <span className="text-white/20 mx-1">—</span>
                            <span className="text-muted">{item.source}</span>
                            <span className="text-white/20 mx-1">—</span>
                            <span className="text-pink/75 font-semibold">{item.year}</span>
                          </p>
                        </div>
                        
                        {item.link !== '#' ? (
                          <a 
                            href={item.link} 
                            target="_blank" 
                            rel="noopener" 
                            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-[0.73rem] font-bold text-muted border border-white/10 bg-transparent hover:text-white hover:border-purple/50 hover:bg-purple/15 transition-all duration-220"
                          >
                            Read article
                            <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-[0.73rem] font-bold text-muted/40 italic border border-white/10 bg-transparent cursor-default">
                            Coming Soon
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
