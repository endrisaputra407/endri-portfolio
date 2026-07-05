import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Languages, Download } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLang } = useLanguage();

  const links = [
    { key: 'home',       href: '#beranda',    label: t.nav.home },
    { key: 'profile',    href: '#profil',     label: t.nav.profile },
    { key: 'experience', href: '#pengalaman', label: t.nav.experience },
    { key: 'skills',     href: '#keahlian',   label: t.nav.skills },
    { key: 'values',     href: '#nilai',      label: t.nav.values },
    { key: 'contact',    href: '#kontak',     label: t.nav.contact },
  ];

  const sectionIds = ['beranda', 'profil', 'pengalaman', 'keahlian', 'nilai', 'kontak'];
  const sectionForLink: Record<string, string> = {
    '#beranda': 'beranda', '#profil': 'profil',
    '#pengalaman': 'pengalaman', '#keahlian': 'keahlian',
    '#nilai': 'nilai', '#kontak': 'kontak',
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`glass-panel rounded-full px-5 py-3 flex items-center justify-between transition-shadow duration-300 ${scrolled ? 'shadow-[0_8px_32px_rgba(0,0,0,0.2)]' : ''}`}>

          {/* Logo */}
          <a href="#beranda" className="flex items-center gap-2 group shrink-0">
            <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center border border-primary/40 text-[11px] font-bold text-primary group-hover:bg-primary/25 transition-colors duration-200">
              ES
            </div>
            <span className="hidden sm:block text-base font-bold font-heading tracking-tight text-foreground">
              Endri Saputra
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-5">
            {links.map((link) => {
              const isActive = activeSection === sectionForLink[link.href];
              return (
                <a
                  key={link.key}
                  href={link.href}
                  className={`text-[13px] font-medium transition-colors duration-200 relative whitespace-nowrap
                    ${isActive ? 'text-primary' : 'text-foreground/60 hover:text-foreground'}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-primary rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              aria-label={`Switch to ${lang === 'id' ? 'English' : 'Indonesian'}`}
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold
                border border-border text-foreground/60 hover:text-foreground hover:border-primary/40
                transition-all duration-200"
            >
              <Languages size={12} />
              {lang === 'id' ? 'EN' : 'ID'}
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-pressed={theme === 'light'}
              className="flex items-center justify-center w-8 h-8 rounded-full
                border border-border text-foreground/60 hover:text-foreground hover:border-primary/40
                transition-all duration-200"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Download CV */}
            <a
              href="/CV_Endri_Saputra.pdf"
              download="CV_Endri_Saputra.pdf"
              className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold
                bg-primary text-white hover:opacity-90
                shadow-[0_0_16px_rgba(59,130,246,0.35)] hover:shadow-[0_0_22px_rgba(59,130,246,0.55)]
                transition-all duration-200"
            >
              <Download size={13} />
              {t.nav.downloadCV}
            </a>

            {/* Mobile hamburger */}
            <button
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((p) => !p)}
              className="lg:hidden flex items-center justify-center w-8 h-8 rounded-full
                text-foreground/70 hover:text-foreground hover:bg-white/10
                transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="mt-2 glass-panel rounded-2xl px-5 py-4 flex flex-col gap-1 lg:hidden"
            >
              {links.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground border-b border-border last:border-0 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-3 mt-1">
                <button onClick={toggleLang}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-border text-foreground/70 hover:text-foreground transition-all duration-200">
                  <Languages size={12} /> {lang === 'id' ? 'EN' : 'ID'}
                </button>
                <button onClick={toggleTheme}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-border text-foreground/70 hover:text-foreground transition-all duration-200">
                  {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
                <a href="/CV_Endri_Saputra.pdf" download="CV_Endri_Saputra.pdf"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-white transition-all duration-200">
                  <Download size={12} /> CV
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
