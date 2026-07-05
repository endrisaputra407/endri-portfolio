import { motion } from 'framer-motion';
import {
  Clock, Building2, Factory, Truck, ClipboardList, Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const statIcons = [Clock, Building2, Factory, Truck, ClipboardList, Users];

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="profil" className="py-24 relative z-10">
      <div className="container max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-3">
            {t.about.title}
          </h2>
          <p className="text-sm text-foreground/55 font-medium mb-4">{t.about.subtitle}</p>
          <div className="w-20 h-1 bg-primary rounded-full glow-blue" />
        </motion.div>

        {/* Two-column */}
        <div className="grid md:grid-cols-5 gap-10 items-start">

          {/* Left: avatar + badge */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 flex flex-col items-center md:items-start gap-5"
          >
            {/* Profile image */}
            <div className="relative group">
              <div className="absolute inset-0 rounded-3xl bg-primary/15 blur-2xl group-hover:bg-primary/25 transition-all duration-500" />
              <div className="relative w-56 h-56 rounded-3xl p-[2px]"
                style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.55) 0%, rgba(96,165,250,0.2) 50%, rgba(59,130,246,0.55) 100%)' }}>
                <div className="w-full h-full rounded-3xl glass-panel flex items-center justify-center border-0 shadow-[0_0_40px_rgba(59,130,246,0.16)]">
                  <span className="text-6xl font-heading font-bold text-primary select-none">ES</span>
                </div>
              </div>
            </div>

            {/* Experience badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full glass-panel border border-primary/30 shadow-[0_0_18px_rgba(59,130,246,0.12)]">
              <Clock size={16} className="text-primary shrink-0" />
              <span className="text-sm font-semibold text-foreground whitespace-nowrap">
                {t.about.badge}
              </span>
            </div>
          </motion.div>

          {/* Right: bio + 6 stat cards */}
          <div className="md:col-span-3 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-panel p-7 rounded-3xl"
            >
              <p className="text-sm md:text-base leading-relaxed text-foreground/70">
                {t.about.text}
              </p>
            </motion.div>

            {/* 6 stat cards — 3×2 grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {t.about.stats.map((stat, i) => {
                const Icon = statIcons[i];
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="glass-panel rounded-2xl p-4 flex flex-col gap-2 group cursor-default
                      transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                  >
                    <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0
                      group-hover:bg-primary/20 group-hover:border-primary/45 transition-colors duration-300">
                      <Icon size={16} className="text-primary" />
                    </div>
                    <p className="text-xs font-bold text-foreground leading-snug">{stat.label}</p>
                    <p className="text-[11px] text-foreground/55 leading-snug">{stat.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
