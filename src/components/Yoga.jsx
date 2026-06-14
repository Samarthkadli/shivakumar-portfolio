import yogaBg from '/assets/yoga-bg.png';

const areas = [
  'Traditional Yoga Practices', 'Asana Practice', 'Pranayama', 'Meditation',
  'Mindfulness', 'Stress Management', 'Physical Fitness', 'Lifestyle Management', 'Holistic Wellness',
];

const programs = [
  { icon: '🧘', title: 'Private Sessions', desc: 'One-on-one personalized yoga guidance' },
  { icon: '👥', title: 'Group Classes', desc: 'Community yoga sessions for all levels' },
  { icon: '🏫', title: 'School Programs', desc: 'Yoga education for young minds' },
  { icon: '🌿', title: 'Wellness Workshops', desc: 'Holistic health & mindfulness workshops' },
  { icon: '✨', title: 'Lifestyle Guidance', desc: 'Complete lifestyle transformation support' },
];

export default function Yoga() {
  return (
    <section className="section yoga-section" id="yoga">
      <div className="yoga-bg" style={{ backgroundImage: `url(${yogaBg})` }} />
      <div className="yoga-overlay" />
      <div className="container yoga-content">
        {/* Intro */}
        <div className="reveal">
          <span className="section-label">Yoga Teacher & Wellness Guide</span>
          <h2 className="section-title">Guiding People Toward Health, Balance & Conscious Living</h2>
        </div>

        <div className="reveal">
          <div className="yoga-badge">🧘 500 Hours TTC Certified</div>
          <p style={{ maxWidth: 700, marginBottom: 12 }}>
            Certified Yoga Teacher with <strong style={{ color: 'var(--text-primary)' }}>15+ years</strong> of dedicated personal yoga practice and <strong style={{ color: 'var(--text-primary)' }}>2+ years</strong> teaching yoga through structured classes and personalized guidance.
          </p>
          <p style={{ maxWidth: 700 }}>
            Conducting yoga sessions in schools, wellness communities, and private classes through <strong style={{ color: 'var(--accent)' }}>SARVAM</strong>.
          </p>
        </div>

        {/* Teaching Areas */}
        <div className="teaching-areas reveal">
          {areas.map((a, i) => <span key={i} className="teaching-tag">{a}</span>)}
        </div>

        {/* SARVAM Brand */}
        <div className="sarvam-brand reveal">
          <div className="sarvam-divider" />
          <h3 className="sarvam-inline-title">SARVAM</h3>
          <p className="sarvam-inline-sub">Personalized Yoga Guidance & Wellness Programs</p>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 650, margin: '0 auto 40px', textAlign: 'center', fontSize: '0.95rem' }}>
            Helping individuals achieve healthier, happier, and more mindful lives through customized yoga practices and holistic wellness programs.
          </p>
        </div>

        {/* Program Cards */}
        <div className="sarvam-grid">
          {programs.map((p, i) => (
            <div key={i} className="sarvam-card glass reveal">
              <span className="card-icon">{p.icon}</span>
              <h3>{p.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Philosophy */}
        <div className="philosophy-block glass reveal">
          <p>Yoga is not merely exercise.</p>
          <p>It is a complete system for living a balanced, healthy, meaningful, and conscious life.</p>
          <p>Through movement, breath awareness, mindfulness, and discipline, individuals can achieve harmony of body, mind, and spirit.</p>
        </div>
      </div>
    </section>
  );
}
