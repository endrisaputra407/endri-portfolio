import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export default function CareerSnapshot() {
  const { t } = useLanguage();

  return (
    <section className="py-16 relative z-10 section-tint">
      <div className="container max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {t.careerSnapshot.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-panel rounded-2xl p-7 flex flex-col gap-4 cursor-default group
                transition-all duration-300
                hover:border-primary/40 hover:shadow-[0_0_32px_rgba(59,130,246,0.13)]
                relative overflow-hidden"
            >
              {/* Top accent line on hover */}
              <div className="absolute inset-x-0 top-0 h-px
                bg-gradient-to-r from-transparent via-primary/0 to-transparent
                group-hover:via-primary/50 transition-all duration-500" />

              {/* Icon */}
              <div className="text-4xl leading-none">{item.icon}</div>

              {/* Title */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground/55 mb-1.5">
                  {item.title}
                </p>
                <p className="text-2xl font-bold font-heading text-primary leading-tight">
                  {item.value}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-foreground/60 leading-relaxed border-t border-border/60 pt-4">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
