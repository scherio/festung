import { motion } from 'motion/react';
import { Target, Lightbulb, Anchor } from 'lucide-react';

const values = [
  {
    icon: <Target className="text-white" size={24} />,
    title: "Systemischer Ansatz",
    desc: "Wir betrachten nicht isolierte Probleme, sondern familiäre Strukturen und Wechselwirkungen in ihrem Kontext."
  },
  {
    icon: <Lightbulb className="text-white" size={24} />,
    title: "Ressourcenorientierung",
    desc: "Jedes System verfügt über eigene Lösungsstrategien. Diese gilt es zu identifizieren und zu aktivieren."
  },
  {
    icon: <Anchor className="text-white" size={24} />,
    title: "Hilfe zur Selbsthilfe",
    desc: "Unser primäres Ziel ist es, unsere Klienten in die Selbstwirksamkeit und Autonomie zu begleiten."
  }
];

export default function Philosophy() {
  return (
    <section id="philosophie" className="py-24 md:py-32 relative bg-[#0f172a] text-white">
      <div className="absolute top-0 right-10 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2"
          >
            <div className="inline-block border border-white/10 bg-white/5 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
              <span className="text-brand-primary font-bold tracking-widest uppercase text-xs">
                Unsere Philosophie
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-heading font-extrabold text-white mb-8 leading-[1.05] tracking-tight">
              Verstehen.<br/>Entwickeln.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-blue-400">Begleiten.</span>
            </h2>
            
            <p className="text-blue-100/80 text-lg mb-6 leading-relaxed font-medium">
              Die FESTUNG Familie ist keine festgefahrene Institution, sondern bietet einen sicheren Schutzraum und eine Basis zur Neustrukturierung. Wir begreifen Familien als hochkomplexe Systeme, die gelegentlich in Schieflage geraten können.
            </p>
            <p className="text-white/50 text-lg leading-relaxed">
              Mit professioneller Wertschätzung, fachlicher Expertise und einem unerschütterlichen Glauben an die Veränderungsfähigkeit von Menschen begegnen wir unseren Klienten konsequent auf Augenhöhe.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:w-1/2 flex flex-col gap-6"
          >
            {values.map((value, idx) => (
              <div key={idx} className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-brand-primary/50 transition-all p-8 rounded-3xl flex gap-6 items-start group shadow-lg hover:shadow-brand-primary/20">
                <div className="p-4 bg-brand-primary rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)]">
                  {value.icon}
                </div>
                <div>
                  <h4 className="font-bold font-heading text-xl text-white mb-2">{value.title}</h4>
                  <p className="text-blue-100/60 leading-relaxed text-sm md:text-base">{value.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
