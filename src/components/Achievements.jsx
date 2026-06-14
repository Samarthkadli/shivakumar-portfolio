const awards = [
  {
    trophy: '🏆',
    title: 'National Award Winner (2 Times)',
    desc: 'Recognized for outstanding voiceover contributions in documentary projects.',
  },
  {
    trophy: '🏆',
    title: 'Award-Winning Short Film Artist',
    desc: 'Recognized for exceptional acting performance in short film projects.',
  },
];

export default function Achievements() {
  return (
    <section className="section" id="achievements" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="section-label">Recognition</span>
          <h2 className="section-title">Awards & Achievements</h2>
        </div>
        <div className="achievements-grid">
          {awards.map((a, i) => (
            <div key={i} className="achievement-card glass reveal">
              <span className="trophy">{a.trophy}</span>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
