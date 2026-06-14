import { useState, useEffect } from 'react';
import heroBg from '/assets/hero-bg.png';

const headlines = [
  'Voice. Vision. Wellness.',
  'Creating Impact Through Media & Mindfulness',
  'Transforming Ideas Into Impactful Stories',
  'Helping People Connect Through Creativity & Conscious Living',
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(true);
      setTimeout(() => {
        setIndex(i => (i + 1) % headlines.length);
        setFade(false);
      }, 500);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-badge">Creative Media · Yoga · Wellness</div>
        <h1 className="hero-name">Shivakumar</h1>
        <div className="hero-titles">
          <span>Creative Media Professional</span>
          <span>Freelance Media Expert</span>
          <span>Certified Yoga Teacher</span>
        </div>
        <div className={`hero-rotating${fade ? ' fade' : ''}`}>
          {headlines[index]}
        </div>
        <div className="hero-buttons">
          <a href="#portfolio" className="btn btn-primary">Explore Portfolio</a>
          <a href="#contact" className="btn btn-outline">Book a Consultation</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>
      </div>
    </section>
  );
}
