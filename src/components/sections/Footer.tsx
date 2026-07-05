import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-16 border-t border-border/30 relative z-10">
      <div className="container max-w-4xl mx-auto px-6 flex flex-col items-center gap-4 text-center">

        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-12 h-12 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mb-1
            shadow-[0_0_20px_rgba(59,130,246,0.12)]"
        >
          <span className="text-sm font-bold font-heading text-primary">ES</span>
        </motion.div>

        {/* Name */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="text-base font-bold font-heading text-foreground"
        >
          Endri Saputra
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="text-sm font-medium text-primary"
        >
          {t.footer.tagline}
        </motion.p>

        {/* Thank you message */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm text-foreground/60 max-w-md leading-relaxed mt-1"
        >
          {t.footer.thankYou}
        </motion.p>

        {/* Divider */}
        <div className="w-20 h-px bg-border/50 my-2" />

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="text-xs text-foreground/50"
        >
          © 2026 Endri Saputra. {t.footer.rights}
        </motion.p>
      </div>
    </footer>
  );
}
