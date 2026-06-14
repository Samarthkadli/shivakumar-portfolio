import { useState } from 'react';

const categories = ['All', 'Voiceover', 'Documentary', 'Video', 'Design', 'Social Media', 'Events', 'Yoga', 'Wellness'];

const projects = [
  { title: 'Documentary Narration', cat: 'Voiceover', icon: '🎙️', tag: 'National Award' },
  { title: 'Short Film Project', cat: 'Documentary', icon: '🎬', tag: 'Award Winner' },
  { title: 'Corporate Brand Film', cat: 'Video', icon: '📹', tag: 'Production' },
  { title: 'Brand Identity Design', cat: 'Design', icon: '🎨', tag: 'Branding' },
  { title: 'Social Media Campaign', cat: 'Social Media', icon: '📱', tag: 'Strategy' },
  { title: 'Cultural Event Hosting', cat: 'Events', icon: '🎤', tag: 'Live Event' },
  { title: 'School Yoga Program', cat: 'Yoga', icon: '🧘', tag: 'Education' },
  { title: 'Wellness Workshop', cat: 'Wellness', icon: '🌿', tag: 'SARVAM' },
  { title: 'Educational Voiceover', cat: 'Voiceover', icon: '🎙️', tag: 'E-Learning' },
  { title: 'Event Coverage Reel', cat: 'Video', icon: '📹', tag: 'Highlights' },
  { title: 'Social Media Graphics', cat: 'Design', icon: '🎨', tag: 'Creative' },
  { title: 'Private Yoga Sessions', cat: 'Yoga', icon: '🧘', tag: 'Personal' },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.cat === active);

  return (
    <section className="section" id="portfolio" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Featured Work</h2>
        </div>
        <div className="portfolio-filters reveal">
          {categories.map(c => (
            <button key={c} className={`filter-btn${active === c ? ' active' : ''}`} onClick={() => setActive(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {filtered.map((p, i) => (
            <div key={`${p.title}-${i}`} className="portfolio-card reveal">
              <div className="card-bg">{p.icon}</div>
              <div className="card-overlay">
                <h3>{p.title}</h3>
                <p>{p.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
