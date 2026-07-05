import { motion } from 'framer-motion';
import {
  FileSpreadsheet, Wrench, Package, ShieldCheck, Users, Lightbulb,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const icons = [FileSpreadsheet, Wrench, Package, ShieldCheck, Users, Lightbulb];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="keahlian" className="py-24 relative z-10">
      <div className="container max-w-4xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-4">
            {t.skills.title}
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full glow-blue mb-4" />
          <p className="text-sm text-foreground/50 text-center">{t.skills.subtitle}</p>
        </motion.div>

        {/* 3×2 card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {t.skills.items.map((skill, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group glass-panel rounded-2xl p-7 flex flex-col gap-4 cursor-default relative overflow-hidden
                  hover:border-primary/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.13)]
                  transition-colors duration-300"
              >
                {/* Top glow line */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px
                  bg-gradient-to-r from-transparent via-primary/0 to-transparent
                  group-hover:via-primary/60 transition-all duration-500" />

                {/* Corner radial */}
                <div className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full
                  bg-primary/0 group-hover:bg-primary/8 blur-2xl transition-all duration-500" />

                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center
                  group-hover:bg-primary/20 group-hover:border-primary/50
                  transition-colors duration-300 group-hover:scale-110 transform">
                  <Icon size={22} className="text-primary" />
                </div>

                <div>
                  <h4 className="text-base font-bold font-heading text-foreground mb-1.5">
                    {skill.name}
                  </h4>
                  <p className="text-sm text-foreground/50 leading-relaxed group-hover:text-foreground/65 transition-colors duration-300">
                    {skill.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
