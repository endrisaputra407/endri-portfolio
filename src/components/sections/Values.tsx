import { motion } from 'framer-motion';
import { Target, Shield, Users, BookOpen } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const icons = [Target, Shield, Users, BookOpen];

export default function Values() {
  const { t } = useLanguage();

  return (
    <section id="nilai" className="py-24 relative z-10 section-tint">
      <div className="container max-w-4xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-4">
            {t.values.title}
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full glow-blue mb-4" />
          <p className="text-sm text-foreground/50 text-center">{t.values.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {t.values.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group glass-panel rounded-2xl p-7 flex flex-col items-center text-center gap-4 cursor-default relative overflow-hidden
                  hover:border-primary/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.12)]
                  transition-colors duration-300"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px
                  bg-gradient-to-r from-transparent via-primary/0 to-transparent
                  group-hover:via-primary/55 transition-all duration-500" />

                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center
                  group-hover:bg-primary/20 group-hover:border-primary/50
                  group-hover:scale-110 transform transition-all duration-300">
                  <Icon size={24} className="text-primary" />
                </div>

                <div>
                  <h3 className="text-base font-bold font-heading text-foreground mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-foreground/50 group-hover:text-foreground/65 transition-colors duration-300">
                    {item.desc}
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
