import Navbar from '@/components/layout/Navbar';
import ScrollProgressBar from '@/components/layout/ScrollProgressBar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';
import ScrollToTop from '@/components/ui/ScrollToTop';

export default function Home() {
  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="py-8 border-t border-[var(--border)] bg-[var(--bg-primary)]">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-[var(--text-secondary)]">
            © 2025 Kim Junho. Built with Next.js & Tailwind CSS.
          </p>
          <p className="text-xs text-[var(--text-secondary)] opacity-60">
            Designed & Developed with ♥
          </p>
        </div>
      </footer>
      <ScrollToTop />
    </>
  );
}
