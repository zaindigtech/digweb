import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-25" id="contact">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-navy-lighter via-purple/22 to-navy-lighter border border-purple/35 rounded-3xl p-12 md:p-18 text-center overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple via-pink to-transparent" />
          
          <p className="section-label mb-4">Get Started</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            Ready to see what's possible?
          </h2>
          <p className="text-base text-muted max-w-lg mx-auto mb-9 leading-relaxed">
            Talk to our geophysical experts about your project. We'll show you how DIG Technology can sharpen your subsurface understanding and reduce risk.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="mailto:info@digtechnology.com" className="btn btn-primary">
              Discuss your project
              <ArrowRight size={18} />
            </a>
            <a href="#publications" className="btn btn-outline">View Publications</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
