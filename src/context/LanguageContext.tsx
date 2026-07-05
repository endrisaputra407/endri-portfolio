import { createContext, useContext, useState } from 'react';

export type Lang = 'id' | 'en';

export interface Translations {
  nav: {
    home: string;
    profile: string;
    experience: string;
    skills: string;
    values: string;
    contact: string;
    downloadCV: string;
  };
  hero: {
    typingPhrases: string[];
    summary: string;
    downloadCV: string;
    contactMe: string;
    scrollDown: string;
  };
  careerSnapshot: {
    items: Array<{
      icon: string;
      title: string;
      value: string;
      desc: string;
    }>;
  };
  about: {
    title: string;
    subtitle: string;
    badge: string;
    text: string;
    stats: Array<{ label: string; desc: string }>;
  };
  experience: {
    title: string;
    subtitle: string;
    jobs: Array<{ company: string; role: string; period: string; desc: string }>;
  };
  skills: {
    title: string;
    subtitle: string;
    items: Array<{ name: string; desc: string }>;
  };
  values: {
    title: string;
    subtitle: string;
    items: Array<{ name: string; desc: string }>;
  };
  contact: {
    title: string;
    subtitle: string;
    whatsapp: string;
    whatsappDesc: string;
    email: string;
    emailDesc: string;
    downloadCV: string;
    downloadCVDesc: string;
  };
  footer: {
    tagline: string;
    thankYou: string;
    rights: string;
  };
}

const id: Translations = {
  nav: {
    home: 'Beranda',
    profile: 'Profil',
    experience: 'Pengalaman',
    skills: 'Keahlian',
    values: 'Nilai Profesional',
    contact: 'Kontak',
    downloadCV: 'Unduh CV',
  },
  hero: {
    typingPhrases: [
      'Operator Produksi',
      'Profesional Operasional',
      'Profesional Logistik',
    ],
    summary:
      'Saya adalah profesional yang berdedikasi dan bertanggung jawab dengan pengalaman lebih dari tiga tahun di bidang manufaktur, logistik, dan operasional. Saya secara konsisten bekerja dengan disiplin, mengikuti Standar Operasional Prosedur (SOP), menjaga standar kualitas, dan terus meningkatkan kemampuan untuk berkontribusi secara efektif bagi setiap organisasi.',
    downloadCV: 'Unduh CV',
    contactMe: 'Hubungi Saya',
    scrollDown: 'Gulir ke bawah',
  },
  careerSnapshot: {
    items: [
      {
        icon: '🏭',
        title: 'Pengalaman',
        value: '3+ Tahun',
        desc: 'Lebih dari tiga tahun pengalaman di bidang manufaktur, logistik, dan operasional.',
      },
      {
        icon: '🏢',
        title: 'Perusahaan',
        value: '3 Perusahaan',
        desc: 'Pengalaman profesional di tiga perusahaan yang berbeda.',
      },
      {
        icon: '📋',
        title: 'Fokus Profesional',
        value: 'SOP · Kualitas · Tim',
        desc: 'Berkomitmen pada disiplin, kualitas, dan keunggulan operasional.',
      },
    ],
  },
  about: {
    title: 'Profil Profesional',
    subtitle: 'Manufaktur • Operasional • Logistik',
    badge: '3+ Tahun Pengalaman',
    text: 'Saya adalah seorang profesional dengan pengalaman lebih dari tiga tahun di lingkungan manufaktur, logistik, dan operasional. Sepanjang karier saya, saya telah mengembangkan kedisiplinan, perhatian terhadap detail, kemampuan kerja sama tim, dan adaptabilitas sambil secara konsisten mengikuti Standar Operasional Prosedur (SOP) dan menjaga standar kualitas. Saya percaya bahwa profesionalisme, tanggung jawab, dan pembelajaran berkelanjutan sangat penting untuk memberikan kontribusi yang bermakna di setiap tempat kerja.',
    stats: [
      { label: '3+ Tahun Pengalaman', desc: 'Rekam jejak profesional yang solid' },
      { label: '3 Perusahaan', desc: 'Berbagai lingkungan industri' },
      { label: 'Manufaktur', desc: 'Produksi otomotif dan industri' },
      { label: 'Logistik', desc: 'Pengiriman dan rantai pasok' },
      { label: 'SOP Compliance', desc: 'Konsisten mengikuti prosedur' },
      { label: 'Teamwork', desc: 'Kolaborasi tim yang efektif' },
    ],
  },
  experience: {
    title: 'Pengalaman Kerja',
    subtitle: 'Rekam jejak profesional yang telah saya bangun',
    jobs: [
      {
        company: 'PT Mitsubishi Motors Kramayudha Indonesia',
        role: 'Operator Assembly',
        period: 'Desember 2021 – Juni 2024',
        desc: 'Bekerja di lini produksi dengan merakit komponen otomotif sambil mengikuti Standar Operasional Prosedur (SOP), menjaga kualitas produk, berkolaborasi dengan anggota tim, dan mencapai target produksi harian.',
      },
      {
        company: 'Allofresh Indonesia',
        role: 'Rider',
        period: 'November 2024 – April 2025',
        desc: 'Mengantar pesanan pelanggan secara akurat dan tepat waktu sambil menjaga kualitas layanan, komunikasi, dan efisiensi operasional.',
      },
      {
        company: 'PT Saitec Prima Mandiri',
        role: 'Staff Operasional Packer',
        period: 'Juni 2025 – Oktober 2025',
        desc: 'Menangani operasi pengemasan sesuai standar perusahaan sambil menjaga akurasi, produktivitas, dan kualitas produk.',
      },
    ],
  },
  skills: {
    title: 'Keahlian Utama',
    subtitle: 'Kompetensi profesional yang saya kuasai',
    items: [
      { name: 'Microsoft Excel', desc: 'Mampu mengatur, memproses, dan mengelola data pekerjaan secara efisien.' },
      { name: 'Assembly', desc: 'Berpengalaman dalam proses produksi sesuai SOP perusahaan.' },
      { name: 'Packing', desc: 'Pengemasan produk yang akurat dan efisien sesuai standar.' },
      { name: 'Quality Control', desc: 'Menjaga standar kualitas di seluruh proses operasional.' },
      { name: 'Teamwork', desc: 'Berkolaborasi secara efektif untuk mencapai tujuan tim.' },
      { name: 'Problem Solving', desc: 'Mampu mengidentifikasi masalah dan memberikan solusi praktis.' },
    ],
  },
  values: {
    title: 'Nilai Profesional',
    subtitle: 'Prinsip yang saya pegang dalam setiap pekerjaan',
    items: [
      { name: 'Disiplin', desc: 'Selalu mengikuti Standar Operasional Prosedur (SOP), menyelesaikan pekerjaan dengan penuh tanggung jawab, dan menjaga ketepatan waktu.' },
      { name: 'Integritas', desc: 'Bekerja dengan jujur, bertanggung jawab, dan profesional dalam setiap tugas.' },
      { name: 'Kerja Sama Tim', desc: 'Berkomunikasi secara efektif dan berkontribusi positif bagi keberhasilan tim.' },
      { name: 'Semangat Belajar', desc: 'Selalu bersedia meningkatkan pengetahuan, mengembangkan keterampilan baru, dan beradaptasi dengan perubahan.' },
    ],
  },
  contact: {
    title: 'Mari Terhubung',
    subtitle: 'Jangan ragu untuk menghubungi saya terkait peluang profesional, kolaborasi, atau diskusi lebih lanjut.',
    whatsapp: 'Hubungi via WhatsApp',
    whatsappDesc: 'Mari kita berdiskusi.',
    email: 'Kirim Email',
    emailDesc: 'Kirimkan email profesional kepada saya.',
    downloadCV: 'Unduh CV',
    downloadCVDesc: 'Unduh resume terbaru saya dalam format PDF.',
  },
  footer: {
    tagline: 'Produksi · Operasional · Logistik',
    thankYou: 'Terima kasih telah mengunjungi portofolio saya. Saya menghargai waktu Anda dan berharap kita dapat bekerja sama.',
    rights: 'Semua Hak Dilindungi.',
  },
};

const en: Translations = {
  nav: {
    home: 'Home',
    profile: 'Profile',
    experience: 'Experience',
    skills: 'Skills',
    values: 'Professional Values',
    contact: 'Contact',
    downloadCV: 'Download CV',
  },
  hero: {
    typingPhrases: [
      'Production Operator',
      'Operations Professional',
      'Logistics Professional',
    ],
    summary:
      'I am a dedicated and responsible professional with more than three years of experience in manufacturing, logistics, and operations. I consistently work with discipline, follow Standard Operating Procedures (SOP), maintain quality standards, and continuously improve my skills to contribute effectively to every organization I join.',
    downloadCV: 'Download CV',
    contactMe: 'Contact Me',
    scrollDown: 'Scroll down',
  },
  careerSnapshot: {
    items: [
      {
        icon: '🏭',
        title: 'Experience',
        value: '3+ Years',
        desc: 'More than three years of experience in manufacturing, logistics, and operations.',
      },
      {
        icon: '🏢',
        title: 'Companies',
        value: '3 Companies',
        desc: 'Professional experience across three different organizations.',
      },
      {
        icon: '📋',
        title: 'Professional Focus',
        value: 'SOP · Quality · Teamwork',
        desc: 'Committed to discipline, quality, and operational excellence.',
      },
    ],
  },
  about: {
    title: 'Professional Profile',
    subtitle: 'Manufacturing • Operations • Logistics',
    badge: '3+ Years Experience',
    text: 'I am a professional with more than three years of experience in manufacturing, logistics, and operational environments. Throughout my career, I have developed discipline, attention to detail, teamwork, and adaptability while consistently following Standard Operating Procedures (SOP) and maintaining quality standards. I believe that professionalism, responsibility, and continuous learning are essential to delivering meaningful contributions within every workplace.',
    stats: [
      { label: '3+ Years Experience', desc: 'Solid professional track record' },
      { label: '3 Companies', desc: 'Diverse industry environments' },
      { label: 'Manufacturing', desc: 'Automotive production and industry' },
      { label: 'Logistics', desc: 'Delivery and supply chain' },
      { label: 'SOP Compliance', desc: 'Consistently following procedures' },
      { label: 'Teamwork', desc: 'Effective team collaboration' },
    ],
  },
  experience: {
    title: 'Work Experience',
    subtitle: 'The professional track record I have built over the years',
    jobs: [
      {
        company: 'PT Mitsubishi Motors Kramayudha Indonesia',
        role: 'Assembly Operator',
        period: 'December 2021 – June 2024',
        desc: 'Worked in the production line by assembling automotive components while following Standard Operating Procedures (SOP), maintaining product quality, collaborating with team members, and achieving daily production targets.',
      },
      {
        company: 'Allofresh Indonesia',
        role: 'Rider',
        period: 'November 2024 – April 2025',
        desc: 'Delivered customer orders accurately and on time while maintaining service quality, communication, and operational efficiency.',
      },
      {
        company: 'PT Saitec Prima Mandiri',
        role: 'Operational Packer',
        period: 'June 2025 – October 2025',
        desc: 'Handled packaging operations according to company standards while maintaining accuracy, productivity, and product quality.',
      },
    ],
  },
  skills: {
    title: 'Core Skills',
    subtitle: 'Professional competencies I have mastered',
    items: [
      { name: 'Microsoft Excel', desc: 'Able to organize, process, and manage work-related data efficiently.' },
      { name: 'Assembly', desc: 'Experienced in production processes while following company SOP.' },
      { name: 'Packing', desc: 'Accurate and efficient product packaging according to company standards.' },
      { name: 'Quality Control', desc: 'Maintaining quality standards throughout operational processes.' },
      { name: 'Teamwork', desc: 'Collaborating effectively to achieve team objectives.' },
      { name: 'Problem Solving', desc: 'Able to identify issues and provide practical solutions.' },
    ],
  },
  values: {
    title: 'Professional Values',
    subtitle: 'Principles I uphold in every job',
    items: [
      { name: 'Discipline', desc: 'Always follows Standard Operating Procedures (SOP), completes work responsibly, and maintains punctuality.' },
      { name: 'Integrity', desc: 'Works honestly, responsibly, and professionally in every task.' },
      { name: 'Team Collaboration', desc: 'Communicates effectively and contributes positively to team success.' },
      { name: 'Continuous Learning', desc: 'Always willing to improve knowledge, develop new skills, and adapt to change.' },
    ],
  },
  contact: {
    title: "Let's Connect",
    subtitle: 'Feel free to reach out for professional opportunities, collaborations, or further discussions.',
    whatsapp: 'Contact via WhatsApp',
    whatsappDesc: "Let's have a conversation.",
    email: 'Send Email',
    emailDesc: 'Send me a professional email.',
    downloadCV: 'Download CV',
    downloadCVDesc: 'Download my latest resume in PDF format.',
  },
  footer: {
    tagline: 'Production · Operations · Logistics',
    thankYou: 'Thank you for visiting my portfolio. I appreciate your time and hope we have the opportunity to work together.',
    rights: 'All Rights Reserved.',
  },
};

interface LanguageContextValue {
  lang: Lang;
  t: Translations;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'id',
  t: id,
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang');
      return saved === 'en' ? 'en' : 'id';
    } catch {
      return 'id';
    }
  });

  const toggleLang = () => {
    setLang((l) => {
      const next = l === 'id' ? 'en' : 'id';
      try { localStorage.setItem('portfolio-lang', next); } catch { /* ignore */ }
      return next;
    });
  };

  return (
    <LanguageContext.Provider value={{ lang, t: lang === 'id' ? id : en, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
