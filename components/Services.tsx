import { motion } from 'motion/react';
import { Users, HeartHandshake, Shield, Compass, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: <Users size={32} />,
    title: "Sozialpädagogische Familienhilfe",
    code: "§ 31 SGB VIII",
    description: "Intensive und nachhaltige Betreuung und Begleitung von Familien in ihren Erziehungsaufgaben, bei der Bewältigung von Alltagsproblemen und der Lösung von strukturellen Konflikten."
  },
  {
    icon: <HeartHandshake size={32} />,
    title: "Erziehungsbeistandschaft",
    code: "§ 30 SGB VIII",
    description: "Individuelle Unterstützung von Kindern und Jugendlichen bei der Bewältigung von Entwicklungsproblemen unter Einbeziehung des sozialen Umfelds zur Förderung der Verselbstständigung."
  },
  {
    icon: <Shield size={32} />,
    title: "Aufsuchende Familientherapie",
    code: "§ 27 Abs. 3 SGB VIII",
    description: "Systemische Beratung und therapeutische Interventionen direkt im familiären Umfeld, um festgefahrene Beziehungs-, Kommunikations- und Verhaltensmuster aufzulösen."
  },
  {
    icon: <Compass size={32} />,
    title: "Clearing",
    code: "Diagnostik & Klärung",
    description: "Kurzfristige, intensive Maßnahme zur systemischen Einschätzung einer familiären Krisensituation und zur fundierten Erarbeitung passgenauer Hilfeempfehlungen."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

export default function Services() {
  return (
    <section id="leistungen" className="py-24 md:py-32 relative overflow-hidden bg-[#0a0f1d]">
      <div className="absolute inset-0 bg-pattern opacity-50 z-0 mix-blend-screen" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block border border-brand-primary/20 bg-brand-primary/10 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md"
          >
            <span className="text-brand-primary font-bold tracking-widest uppercase text-xs">
              Portfolio
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-[4rem] font-heading font-extrabold text-white mb-6 tracking-tight"
          >
            Unsere <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-brand-primary">Leistungen</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-blue-100/60 max-w-2xl mx-auto text-lg leading-relaxed font-medium"
          >
            Wir arbeiten methodenübergreifend, ressourcenorientiert und mit einer systemischen Grundhaltung. Interventionen nach den Richtlinien des SGB VIII.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6"
        >
          {services.map((service, index) => {
            const isFeatured = index === 1;
            
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                className={`p-8 lg:p-10 transition-all duration-300 group cursor-pointer flex flex-col min-h-[360px] overflow-hidden relative rounded-3xl ${
                  isFeatured 
                    ? 'md:col-span-1 bg-brand-primary border border-blue-400/30' 
                    : index === 0 || index === 3 
                      ? 'md:col-span-2 bg-white/[0.02] border border-white/5 hover:border-white/10 backdrop-blur-lg hover:bg-white/[0.04]'
                      : 'md:col-span-1 bg-[#0f172a] border border-white/5 hover:border-brand-primary/30'
                }`}
              >
                <div className="flex items-start justify-between mb-8 z-10 relative">
                  <div className={`p-4 rounded-2xl transition-all duration-300 ${isFeatured ? 'bg-white/20 text-white' : 'bg-brand-primary/20 text-brand-primary group-hover:bg-brand-primary group-hover:text-white'}`}>
                    {service.icon}
                  </div>
                  <span className={`text-[10px] md:text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full border ${isFeatured ? 'border-white/30 text-white bg-white/10' : 'border-white/10 text-white/50 bg-white/5 group-hover:border-brand-primary/30'}`}>
                    {service.code}
                  </span>
                </div>
                <div className="flex-1 flex flex-col justify-end z-10 relative">
                  <h3 className={`text-2xl md:text-3xl font-extrabold font-heading mb-4 leading-tight ${isFeatured ? 'text-white' : 'text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-blue-200'} transition-all`}>
                    {service.title}
                  </h3>
                  <p className={`leading-relaxed font-medium md:max-w-[90%] text-sm md:text-base ${isFeatured ? 'text-white/80' : 'text-blue-100/50 group-hover:text-blue-100/70'}`}>
                    {service.description}
                  </p>
                </div>
                
                {/* Hover Reveal Icon */}
                <div className={`absolute bottom-8 right-8 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ${isFeatured ? 'text-white' : 'text-brand-primary'}`}>
                  <ArrowUpRight size={24} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
