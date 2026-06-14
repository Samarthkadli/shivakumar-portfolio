const items = [
  { title: 'Voiceover Production', period: 'Professional', icon: '🎙️' },
  { title: 'Documentary Creation', period: 'Award-Winning', icon: '🎬' },
  { title: 'Video Production', period: 'Multi-Format', icon: '📹' },
  { title: 'Graphic Design', period: 'Visual Communication', icon: '🎨' },
  { title: 'Social Media Marketing', period: 'Strategy & Growth', icon: '📱' },
  { title: 'Content Development', period: 'Writing & Scripts', icon: '✍️' },
  { title: 'Yoga Teaching', period: '2+ Years', icon: '🧘' },
  { title: 'Wellness Coaching', period: 'Holistic Approach', icon: '🌿' },
];

export default function Timeline() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="section-label">Experience</span>
          <h2 className="section-title">Professional Journey</h2>
        </div>
        <div className="timeline">
          {items.map((item, i) => (
            <div key={i} className="timeline-item reveal">
              <div className="timeline-dot" />
              <div className="timeline-card glass">
                <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{item.icon}</div>
                <h3>{item.title}</h3>
                <span className="period">{item.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
