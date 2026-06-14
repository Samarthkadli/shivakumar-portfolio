const services = [
  { icon: '🎙️', title: 'Voiceover Services', items: ['Documentaries', 'Advertisements', 'Corporate Videos', 'Educational Content', 'Narrations'] },
  { icon: '🎬', title: 'Video Production', items: ['Video Shooting', 'Editing', 'Documentary Production', 'Event Coverage', 'Social Media Reels'] },
  { icon: '🎨', title: 'Graphic Design', items: ['Posters', 'Flyers', 'Branding', 'Social Media Graphics', 'Brochures'] },
  { icon: '🎤', title: 'Anchoring & Hosting', items: ['Cultural Programs', 'Corporate Events', 'Educational Events'] },
  { icon: '📱', title: 'Social Media Management', items: ['Content Strategy', 'Content Creation', 'Community Engagement', 'Brand Growth'] },
  { icon: '✍️', title: 'Content Creation', items: ['Script Writing', 'Copywriting', 'Promotional Content', 'Educational Content'] },
];

export default function CreativeMedia() {
  return (
    <section className="section" id="media">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="section-label">Creative Media Professional</span>
          <h2 className="section-title">Transforming Ideas Into Powerful Stories</h2>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className="service-card glass reveal">
              <div className="card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
