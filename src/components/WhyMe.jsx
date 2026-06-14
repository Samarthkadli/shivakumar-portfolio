const features = [
  { icon: '✦', title: 'Creative & Professional Approach' },
  { icon: '🏆', title: 'National Award Winning Expertise' },
  { icon: '📖', title: 'Strong Storytelling Skills' },
  { icon: '⚡', title: 'Multi-Skilled Professional' },
  { icon: '🧘', title: 'Wellness-Oriented Perspective' },
  { icon: '🤝', title: 'Client-Centric Communication' },
  { icon: '⏱️', title: 'Timely Delivery' },
  { icon: '💎', title: 'High Quality Execution' },
];

export default function WhyMe() {
  return (
    <section className="section" id="whyme">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="section-label">Why Choose Me</span>
          <h2 className="section-title">Why Work With Me</h2>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card glass reveal">
              <span className="check">{f.icon}</span>
              <h3>{f.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
