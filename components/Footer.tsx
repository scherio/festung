export default function Footer() {
  return (
    <footer className="bg-[#0a0f1d] text-white/50 py-12 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center">
          <img src="/logo.png" alt="FESTUNG Familie Logo" className="h-16 w-auto object-contain brightness-0 invert opacity-50 hover:opacity-100 transition-opacity" />
        </div>
        
        <div className="flex gap-8 text-[10px] font-bold tracking-widest uppercase">
          <a href="#" className="hover:text-white transition-colors">Impressum</a>
          <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
        </div>
        
        <div className="text-[10px] uppercase font-bold tracking-widest">
          &copy; {new Date().getFullYear()} FESTUNG Familie. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
