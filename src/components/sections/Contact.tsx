import { motion } from 'framer-motion';
import { Mail, Download } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { useLanguage } from '@/context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  const cards = [
    {
      href: 'https://wa.me/6282111696673',
      target: '_blank' as const,
      icon: <SiWhatsapp size={30} className="text-emerald-400" />,
      label: t.contact.whatsapp,
      desc: t.contact.whatsappDesc,
      actionLabel: 'Chat on WhatsApp',
      accent: 'hover:border-emerald-500/45 hover:shadow-[0_0_32px_rgba(52,211,153,0.13)]',
      iconBg: 'group-hover:bg-emerald-500/10 group-hover:border-emerald-500/40',
    },
    {
      href: 'mailto:endrisaputra407@gmail.com',
      target: undefined,
      icon: <Mail size={30} className="text-primary" />,
      label: t.contact.email,
      desc: t.contact.emailDesc,
      actionLabel: 'Send Email',
      accent: 'hover:border-primary/45 hover:shadow-[0_0_32px_rgba(59,130,246,0.13)]',
      iconBg: 'group-hover:bg-primary/10 group-hover:border-primary/40',
    },
    {
      href: '/CV_Endri_Saputra.pdf',
      target: undefined,
      download: 'CV_Endri_Saputra.pdf',
      icon: <Download size={30} className="text-violet-400" />,
      label: t.contact.downloadCV,
      desc: t.contact.downloadCVDesc,
      actionLabel: 'Download CV',
      accent: 'hover:border-violet-500/45 hover:shadow-[0_0_32px_rgba(167,139,250,0.13)]',
      iconBg: 'group-hover:bg-violet-500/10 group-hover:border-violet-500/40',
    },
  ];

  return (
    <section id="kontak" className="py-24 relative z-10">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container max-w-4xl mx-auto px-6 text-center relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-4">
            {t.contact.title}
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full glow-blue mb-5" />
          <p className="text-base text-foreground/60 max-w-xl leading-relaxed">{t.contact.subtitle}</p>
        </motion.div>

        <div className="flex flex-col sm:flex-row justify-center gap-5">
          {cards.map((card, i) => (
            <motion.a
              key={card.label}
              href={card.href}
              target={card.target}
              rel={card.target ? 'noopener noreferrer' : undefined}
              {...(card.download ? { download: card.download } : {})}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`flex flex-col items-center gap-5 p-8 rounded-2xl glass-panel flex-1
                transition-all duration-300 group relative overflow-hidden ${card.accent}`}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px
                bg-gradient-to-r from-transparent via-primary/0 to-transparent
                group-hover:via-primary/40 transition-all duration-500" />

              <div className={`w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center
                group-hover:scale-110 transform transition-all duration-300 ${card.iconBg}`}>
                {card.icon}
              </div>

              <div className="flex flex-col gap-1">
                <p className="font-bold font-heading text-foreground text-base">{card.label}</p>
                <p className="text-sm text-foreground/60">{card.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
