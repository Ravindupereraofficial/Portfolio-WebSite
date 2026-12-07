import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';

function App() {
  useEffect(() => {
    // Add js class to document element for progressive enhancement
    document.documentElement.classList.add('js');

    const sections = document.querySelectorAll('section');
    const hiddenElements = document.querySelectorAll('.scroll-hidden');

    // Add section-fade class only to sections that aren't the hero
    sections.forEach((section, index) => {
      if (index > 0) {
        section.classList.add('section-fade');
      }
    });

    // Scroll reveal animation with staggered timing
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const childElements = entry.target.querySelectorAll('.animate-on-scroll');
            childElements.forEach((child, childIndex) => {
              setTimeout(() => {
                child.classList.add('visible');
              }, childIndex * 100);
            });

            entry.target.classList.add('visible');
          }
        });
      },
      { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));
    hiddenElements.forEach((el) => observer.observe(el));

    // Smooth scroll for in-page anchor links, offset for the fixed header
    const handleSmoothScroll = (e: Event) => {
      const target = (e.target as HTMLElement).closest('a');
      const href = target?.getAttribute('href');
      if (!target || !href?.startsWith('#') || href.length < 2) return;
      const el = document.getElementById(href.substring(1));
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    };

    document.addEventListener('click', handleSmoothScroll);

    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleSmoothScroll);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="min-h-screen smooth-scroll"
    >
      <Header />

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </motion.div>
  );
}

export default App;
