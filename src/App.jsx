import { useEffect, useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CreativeMedia from './components/CreativeMedia';
import Yoga from './components/Yoga';
import Achievements from './components/Achievements';
import Timeline from './components/Timeline';
import Portfolio from './components/Portfolio';
import WhyMe from './components/WhyMe';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Preloader({ onDone }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 1800);
    const t2 = setTimeout(onDone, 2300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div className={`preloader${fade ? ' fade-out' : ''}`}>
      <div className="preloader-content">
        <h1 className="preloader-name">SHIVAKUMAR</h1>
        <p className="preloader-tagline">Voice. Vision. Wellness.</p>
        <div className="preloader-bar"><div className="preloader-fill" /></div>
      </div>
    </div>
  );
}

function BackToTop() {
  useEffect(() => {
    const btn = document.getElementById('backToTop');
    const onScroll = () => {
      if (window.scrollY > 600) btn?.classList.add('visible');
      else btn?.classList.remove('visible');
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      id="backToTop"
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      ↑
    </button>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/917259862141"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  const setupReveal = useCallback(() => {
    const reveals = document.querySelectorAll('.reveal:not(.observed)');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, idx * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => {
      el.classList.add('observed');
      observer.observe(el);
    });
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const timer = setTimeout(setupReveal, 100);
    const mutationObserver = new MutationObserver(() => setupReveal());
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => { clearTimeout(timer); mutationObserver.disconnect(); };
  }, [loaded, setupReveal]);

  if (!loaded) {
    return <Preloader onDone={() => setLoaded(true)} />;
  }

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <CreativeMedia />
      <Yoga />
      <Achievements />
      <Timeline />
      <Portfolio />
      <WhyMe />
      <Testimonials />
      <Contact />
      <Footer />
      <BackToTop />
      <WhatsAppFloat />
    </>
  );
}
