import { motion } from 'framer-motion';
import { Factory, Bike, Package } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const jobIcons = [Factory, Bike, Package];
const jobAccents = [
  { icon: 'text-blue-400',    ring: 'border-blue-500/30',    bg: 'bg-blue-500/10',    glow: 'rgba(59,130,246,0.18)' },
  { icon: 'text-emerald-400', ring: 'border-emerald-500/30', bg: 'bg-emerald-500/10', glow: 'rgba(52,211,153,0.18)' },
  { icon: 'text-violet-400',  ring: 'border-violet-500/30',  bg: 'bg-violet-500/10',  glow: 'rgba(167,139,250,0.18)' },
];

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="pengalaman" className="py-24 relative z-10 section-tint">
      <div className="container max-w-5xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-4">
            {t.experience.title}
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full glow-blue mb-4" />
          <p className="text-sm text-foreground/55 text-center">{t.experience.subtitle}</p>
        </motion.div>

        {/* ── Desktop: alternating left/right timeline ───────────────────── */}
        <div className="hidden md:block relative">
          {/* Center vertical line */}
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px
            bg-gradient-to-b from-primary/60 via-primary/25 to-transparent" />

          <div className="space-y-12">
            {t.experience.jobs.map((job, i) => {
              const Icon = jobIcons[i];
              const accent = jobAccents[i];
              const isLeft = i % 2 === 0; // even → card on left, odd → card on right

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-0"
                >
                  {/* Left slot */}
                  {isLeft ? (
                    <div className="pr-8">
                      <ExperienceCard job={job} accent={accent} Icon={Icon} align="right" />
                    </div>
                  ) : (
                    <div />
                  )}

                  {/* Center dot */}
                  <div className="flex justify-center z-10">
                    <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center
                      ${accent.bg} ${accent.ring} ${accent.icon}
                      shadow-[0_0_20px_var(--glow)]`}
                      style={{ '--glow': accent.glow } as React.CSSProperties}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  {/* Right slot */}
                  {!isLeft ? (
                    <div className="pl-8">
                      <ExperienceCard job={job} accent={accent} Icon={Icon} align="left" />
                    </div>
                  ) : (
                    <div />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Mobile: left-rail timeline ─────────────────────────────────── */}
        <div className="md:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/25 to-transparent" />

          <div className="space-y-7">
            {t.experience.jobs.map((job, i) => {
              const Icon = jobIcons[i];
              const accent = jobAccents[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  className="relative pl-16"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-0 top-5 w-12 h-12 rounded-full border flex items-center justify-center z-10 ${accent.bg} ${accent.ring} ${accent.icon}`}>
                    <Icon size={20} />
                  </div>

                  <ExperienceCard job={job} accent={accent} Icon={Icon} align="left" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sub-component: experience card ──────────────────────────────────── */
function ExperienceCard({
  job,
  align,
}: {
  job: { company: string; role: string; period: string; desc: string };
  accent: typeof jobAccents[number];
  Icon: React.ElementType;
  align: 'left' | 'right';
}) {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.18 } }}
      className={`glass-panel p-6 rounded-2xl group relative overflow-hidden cursor-default
        transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.12)]
        ${align === 'right' ? 'text-right' : 'text-left'}`}
    >
      {/* Top accent line on hover */}
      <div className="absolute inset-x-0 top-0 h-px
        bg-gradient-to-r from-transparent via-primary/0 to-transparent
        group-hover:via-primary/50 transition-all duration-500" />

      <div className="relative z-10">
        <span className="inline-block px-3 py-1 rounded-full bg-primary/12 text-primary text-xs font-semibold mb-3 border border-primary/20">
          {job.period}
        </span>
        <h3 className="text-lg font-bold font-heading text-foreground mb-1">
          {job.role}
        </h3>
        <h4 className="text-sm font-medium text-foreground/60 mb-3">
          {job.company}
        </h4>
        <p className="text-sm leading-relaxed text-foreground/60">
          {job.desc}
        </p>
      </div>
    </motion.div>
  );
}
