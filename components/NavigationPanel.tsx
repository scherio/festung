import { motion } from 'motion/react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { useState, useEffect } from 'react';

const SECTIONS = ['hero', 'philosophie', 'leistungen', 'kontakt'];

export default function NavigationPanel() {
  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      let newSection = 0;
      SECTIONS.forEach((sectionId, index) => {
        const element = document.getElementById(sectionId);
        if (element && element.offsetTop <= scrollPosition) {
          newSection = index;
        }
      });
      
      setCurrentSection(newSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (dir: 'up' | 'down') => {
    let nextIdx = currentSection;
    if (dir === 'up' && currentSection > 0) nextIdx--;
    if (dir === 'down' && currentSection < SECTIONS.length - 1) nextIdx++;
    
    if (nextIdx !== currentSection) {
      const el = document.getElementById(SECTIONS[nextIdx]);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="fixed right-6 lg:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4 items-center bg-[#0f172a]/80 backdrop-blur-xl p-3 rounded-full border border-white/10 shadow-2xl">
      <motion.button
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => scrollTo('up')}
        className={`p-2 transition-colors ${currentSection === 0 ? 'text-white/20 cursor-not-allowed' : 'text-white/50 hover:text-brand-primary'}`}
        disabled={currentSection === 0}
      >
        <ArrowUp size={20} />
      </motion.button>
      
      <div className="flex flex-col gap-3 py-2 border-y border-white/10">
        {SECTIONS.map((_, idx) => (
          <div 
            key={idx} 
            className={`w-2.5 h-2.5 rounded-full transition-all duration-500 mx-auto ${
              idx === currentSection ? 'bg-brand-primary shadow-[0_0_10px_rgba(37,99,235,0.8)]' : 'bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => scrollTo('down')}
        className={`p-2 transition-colors ${currentSection === SECTIONS.length - 1 ? 'text-white/20 cursor-not-allowed' : 'text-white/50 hover:text-brand-primary'}`}
        disabled={currentSection === SECTIONS.length - 1}
      >
        <ArrowDown size={20} />
      </motion.button>
    </div>
  );
}
