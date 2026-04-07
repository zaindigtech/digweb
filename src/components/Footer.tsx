import { Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 bg-navy">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div className="flex flex-col gap-4">
            <div className="mb-1">
              <img 
                src="/brand_assets/Dig-logo-coral-transparent.png" 
                alt="DIG Technology" 
                className="h-8 w-auto"
              />
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Delivering world-class subsurface intelligence for the global energy industry. From pioneer exploration to CCS monitoring.
            </p>
          </div>
          
          <div>
            <h4 className="text-[0.8rem] font-bold tracking-widest uppercase text-white mb-5">Services</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#services" className="text-sm text-muted hover:text-pink transition-colors">AVO Feasibility Modelling</a></li>
              <li><a href="#services" className="text-sm text-muted hover:text-pink transition-colors">Seismic Reservoir Prediction</a></li>
              <li><a href="#services" className="text-sm text-muted hover:text-pink transition-colors">Density Ratio Inversion</a></li>
              <li><a href="#services" className="text-sm text-muted hover:text-pink transition-colors">IRPM Analysis</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[0.8rem] font-bold tracking-widest uppercase text-white mb-5">Company</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#about" className="text-sm text-muted hover:text-pink transition-colors">About DIG</a></li>
              <li><a href="#team" className="text-sm text-muted hover:text-pink transition-colors">Our Team</a></li>
              <li><a href="#trust" className="text-sm text-muted hover:text-pink transition-colors">Clients & Partners</a></li>
              <li><a href="#contact" className="text-sm text-muted hover:text-pink transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[0.8rem] font-bold tracking-widest uppercase text-white mb-5">Research</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#publications" className="text-sm text-muted hover:text-pink transition-colors">Publications & Resources</a></li>
              <li><a href="#technology" className="text-sm text-muted hover:text-pink transition-colors">Proprietary Technology</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center justify-between pt-6 border-t border-white/10 gap-4">
          <p className="text-[0.8rem] text-muted">
            © {new Date().getFullYear()} DIG Technology. All rights reserved.
          </p>
          <div className="flex gap-3">
            <a href="https://www.linkedin.com/company/dig-science" target="_blank" rel="noopener" className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-muted hover:border-purple hover:text-pink transition-all">
              <Linkedin size={18} />
            </a>
            <a href="https://www.youtube.com/@DigTechnology" target="_blank" rel="noopener" className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-muted hover:border-purple hover:text-pink transition-all">
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
