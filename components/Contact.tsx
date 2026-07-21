import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 md:py-32 bg-[#0f172a] text-white relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/3 pointer-events-none mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block border border-brand-primary/20 bg-brand-primary/10 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
              <span className="text-brand-primary font-bold tracking-widest uppercase text-xs">
                Kontakt
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold mb-8 leading-tight tracking-tight">
              Bereit für den <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-brand-primary">ersten Schritt?</span>
            </h2>
            <p className="text-blue-100/60 text-lg mb-12 leading-relaxed max-w-lg">
              Gerne stehen wir Jugendämtern, sozialen Einrichtungen und Familien für erste Informations- und Beratungsgespräche zur Verfügung.
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-6 group cursor-pointer bg-white/[0.02] border border-white/5 p-4 rounded-2xl hover:bg-white/[0.05] transition-all">
                <div className="p-4 bg-brand-primary/20 rounded-xl text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-1 font-bold">Telefon</p>
                  <p className="text-xl font-bold tracking-wide text-white group-hover:text-blue-200 transition-colors">+49 (0) 123 456789</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer bg-white/[0.02] border border-white/5 p-4 rounded-2xl hover:bg-white/[0.05] transition-all">
                <div className="p-4 bg-brand-primary/20 rounded-xl text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-1 font-bold">E-Mail</p>
                  <p className="text-xl font-bold tracking-wide text-white group-hover:text-blue-200 transition-colors">info@festung-familie.de</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer bg-white/[0.02] border border-white/5 p-4 rounded-2xl hover:bg-white/[0.05] transition-all">
                <div className="p-4 bg-brand-primary/20 rounded-xl text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-1 font-bold">Zentrale</p>
                  <p className="text-xl font-bold tracking-wide text-white group-hover:text-blue-200 transition-colors">Musterstraße 123<br/>12345 Rheine</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="bg-[#1e293b]/50 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative"
          >
            {/* Inner accent line */}
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
            
            <form className="flex flex-col gap-6 mt-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase text-white/50 mb-2">Vorname</label>
                  <input type="text" className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-primary/50 focus:bg-[#0f172a]/80 transition-all font-medium" placeholder="Max" />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase text-white/50 mb-2">Nachname</label>
                  <input type="text" className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-primary/50 focus:bg-[#0f172a]/80 transition-all font-medium" placeholder="Mustermann" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold tracking-widest uppercase text-white/50 mb-2">E-Mail Adresse</label>
                <input type="email" className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-primary/50 focus:bg-[#0f172a]/80 transition-all font-medium" placeholder="mail@beispiel.de" />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-widest uppercase text-white/50 mb-2">Anliegen</label>
                <textarea rows={4} className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-primary/50 focus:bg-[#0f172a]/80 transition-all resize-none font-medium" placeholder="Wie können wir helfen?"></textarea>
              </div>
              <button type="submit" className="flex items-center justify-center gap-2 bg-brand-primary text-white py-4 rounded-xl font-bold tracking-widest uppercase text-sm mt-4 hover:bg-blue-500 transition-all shadow-[0_0_30px_-5px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_-5px_rgba(37,99,235,0.6)]">
                Nachricht Senden <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
