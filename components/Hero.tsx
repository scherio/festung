import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center pt-24">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 bg-[#0f172a] overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-brand-primary/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=2832&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay grayscale" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 flex flex-col items-start xl:items-center xl:text-center mt-12 md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-brand-primary/30 bg-brand-primary/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            <span className="text-brand-light text-xs font-semibold tracking-widest uppercase">Systemische Jugend- & Familienhilfe</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-[6rem] font-heading font-extrabold text-white mb-8 leading-[1.05] tracking-tight"
        >
          Fundamente <br className="hidden xl:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-blue-400">
            Stärken.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-blue-100/70 text-lg md:text-xl lg:text-2xl max-w-2xl xl:mx-auto mb-12 font-medium leading-relaxed"
        >
          Wir bieten professionelle, ressourcenorientierte Unterstützung nach SGB VIII für Familien, Jugendliche und Kinder in herausfordernden Lebenslagen.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto"
        >
          <a
            href="#leistungen"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-full font-bold tracking-wide shadow-[0_0_40px_-10px_rgba(37,99,235,0.8)] hover:shadow-[0_0_60px_-10px_rgba(37,99,235,1)] hover:bg-blue-500 transition-all duration-300"
          >
            Unsere Ansätze <ArrowRight size={20} />
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
      >
        <a href="#philosophie" className="text-white/50 hover:text-brand-primary transition-colors p-4 block">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
}
