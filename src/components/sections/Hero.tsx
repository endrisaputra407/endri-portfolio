import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Phone, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

type TypingPhase = 'typing' | 'pausing' | 'deleting';

function TypingAnimation({ phrases }: { phrases: string[] }) {
  const [display, setDisplay] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [phase, setPhase] = useState<TypingPhase>('typing');

  useEffect(() => {
    setDisplay('');
    setCharIdx(0);
    setPhase('typing');
    setPhraseIdx(0);
  }, [phrases]);

  useEffect(() => {
    const current = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (charIdx < current.length) {
        timeout = setTimeout(() => {
          setCharIdx((i) => i + 1);
          setDisplay(current.substring(0, charIdx + 1));
        }, 70);
      } else {
        timeout = setTimeout(() => setPhase('deleting'), 2000);
      }
    } else if (phase === 'deleting') {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          setCharIdx((i) => i - 1);
          setDisplay(current.substring(0, charIdx - 1));
        }, 38);
      } else {
        setPhraseIdx((i) => (i + 1) % phrases.length);
        setPhase('typing');
      }
    }

    return () => clearTimeout(timeout);
  }, [charIdx, phase, phraseIdx, phrases]);

  return (
    <span className="text-primary font-semibold">
      {display}
      <span className="animate-pulse ml-0.5 opacity-80">|</span>
    </span>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-500/6 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[250px] h-[250px] bg-indigo-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: text content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">

            {/* Name */}
            <motion.h1
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-foreground mb-5 tracking-tight leading-[1.05]"
            >
              Endri Saputra
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="h-9 mb-7 flex items-center"
            >
              <p className="text-xl md:text-2xl font-heading">
                <TypingAnimation phrases={t.hero.typingPhrases} />
              </p>
            </motion.div>

            {/* Summary */}
            <motion.p
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-sm md:text-base text-foreground/65 max-w-xl leading-relaxed mb-10"
            >
              {t.hero.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <a
                href="/CV_Endri_Saputra.pdf"
                download="CV_Endri_Saputra.pdf"
                className="px-8 py-3.5 rounded-full bg-primary text-white font-semibold text-sm flex items-center gap-2
                  hover:opacity-90 transition-all duration-300
                  shadow-[0_0_24px_rgba(59,130,246,0.45)] hover:shadow-[0_0_36px_rgba(59,130,246,0.65)]
                  hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                <Download size={16} />
                {t.hero.downloadCV}
              </a>
              <a
                href="#kontak"
                className="px-8 py-3.5 rounded-full glass-panel text-foreground font-semibold text-sm flex items-center gap-2
                  hover:-translate-y-1 transition-all duration-300
                  border border-border hover:border-primary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.12)]
                  w-full sm:w-auto justify-center"
              >
                <Phone size={16} />
                {t.hero.contactMe}
              </a>
            </motion.div>

            {/* Scroll indicator — desktop only, below buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 1 }}
              className="hidden lg:flex flex-col items-start gap-1.5 mt-14"
            >
              <span className="text-[10px] uppercase tracking-[0.22em] text-foreground/50">
                {t.hero.scrollDown}
              </span>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              >
                <ChevronDown size={16} className="text-foreground/45" />
              </motion.div>
            </motion.div>
          </div>

          {/* Right: profile photo */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="flex justify-center order-1 lg:order-2"
          >
            <div className="relative group">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl group-hover:bg-primary/30 transition-all duration-700 scale-110" />
              {/* Gradient ring */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full p-[3px]"
                style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.7) 0%, rgba(96,165,250,0.3) 50%, rgba(59,130,246,0.7) 100%)' }}>
                {/* Inner glass container */}
                <div className="w-full h-full rounded-full glass-panel flex items-center justify-center border-0 shadow-[0_0_48px_rgba(59,130,246,0.22)]">
                  <span className="text-6xl md:text-7xl font-heading font-bold text-primary select-none">ES</span>
                </div>
              </div>
              {/* Experience badge */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.5, type: 'spring' }}
                className="absolute -bottom-2 -right-2 md:bottom-2 md:right-2 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-primary/35 shadow-[0_0_20px_rgba(59,130,246,0.18)]"
              >
                <span className="text-lg">⭐</span>
                <span className="text-xs font-bold font-heading text-foreground whitespace-nowrap">3+ Tahun</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — mobile only, fixed bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="lg:hidden absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-[10px] uppercase tracking-[0.22em] text-foreground/50">
          {t.hero.scrollDown}
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-foreground/45" />
        </motion.div>
      </motion.div>
    </section>
  );
}
