import { useEffect, useRef, useState } from 'react';

const stats = [
  { num: 4, suffix: '+', label: 'Years Creative Experience' },
  { num: 15, suffix: '+', label: 'Years Yoga Practice' },
  { num: 2, suffix: '+', label: 'Years Teaching Yoga' },
  { num: 500, suffix: '', label: 'Hours YTT Certification' },
  { num: 2, suffix: '', label: 'National Awards Won' },
];

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref} className="stat-number">{count}{suffix}</span>;
}

export default function About() {
  return (
    <section className="section" id="about" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal">
            <span className="section-label">About</span>
            <h2 className="section-title">Voice. Vision. Wellness.</h2>
            <p>
              A <strong style={{ color: 'var(--text-primary)' }}>Freelance Media Expert</strong> and <strong style={{ color: 'var(--text-primary)' }}>Certified Yoga Teacher</strong> with over 4 years of professional creative experience, 15+ years of personal yoga practice, and 2+ years of yoga teaching experience.
            </p>
            <p>
              Combines storytelling, media production, visual communication, audience engagement, mindfulness, and holistic wellness to create meaningful impact.
            </p>
          </div>
          <div className="stats-grid reveal">
            {stats.map((s, i) => (
              <div key={i} className="stat-card glass">
                <Counter target={s.num} suffix={s.suffix} />
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
