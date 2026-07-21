import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
      setMobileMenuOpen(false);
    } else {
      setHidden(false);
    }
    
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-150%" }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-4 left-4 right-4 lg:top-6 lg:left-12 lg:right-12 z-50 transition-all duration-300 rounded-2xl border ${
        isScrolled 
          ? 'bg-[#0f172a]/80 backdrop-blur-xl border-white/10 shadow-2xl' 
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative">
        {/* Left Nav */}
        <nav className="hidden md:flex gap-10 text-xs font-bold tracking-[0.2em] uppercase flex-1">
          <a href="#philosophie" className="text-white/70 hover:text-brand-primary transition-colors">Philosophie</a>
          <a href="#leistungen" className="text-white/70 hover:text-brand-primary transition-colors">Leistungen</a>
        </nav>

        {/* Logo Center */}
        <div className="flex-1 flex md:justify-center">
          <a href="#" className="flex items-center">
            {/* Keeping the logo, replacing filter with brightness text depending on dark theme */}
            <img src="/logo.png" alt="FESTUNG Familie Logo" className="h-[60px] md:h-[70px] w-auto object-contain brightness-0 invert" />
          </a>
        </div>

        {/* Right Nav */}
        <nav className="hidden md:flex gap-8 flex-1 justify-end items-center">
          <a href="#kontakt" className="bg-white text-[#0f172a] hover:bg-brand-primary hover:text-white px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300">Kontakt</a>
        </nav>

        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 mt-2 py-6 px-6 flex flex-col gap-6 rounded-2xl shadow-2xl border border-white/10 bg-[#0f172a]/95 backdrop-blur-xl text-white font-bold tracking-widest uppercase text-sm"
        >
          <a href="#philosophie" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">Philosophie</a>
          <a href="#leistungen" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">Leistungen</a>
          <a href="#kontakt" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">Kontakt</a>
        </motion.div>
      )}
    </motion.header>
  );
}
