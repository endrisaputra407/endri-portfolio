import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import CareerSnapshot from '@/components/sections/CareerSnapshot';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Values from '@/components/sections/Values';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <CareerSnapshot />
        <About />
        <Experience />
        <Skills />
        <Values />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
