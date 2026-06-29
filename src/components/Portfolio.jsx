import { useState } from 'react';

const categories = ['All', 'Voiceover', 'Documentary', 'Video', 'Design', 'Social Media', 'Events', 'Yoga', 'Wellness'];

const projects = [
  { title: 'Documentary Narration', cat: 'Voiceover', icon: '🎙️', tag: 'National Award', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { title: 'Short Film Project', cat: 'Documentary', icon: '🎬', tag: 'Award Winner', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { title: 'Corporate Brand Film', cat: 'Video', icon: '📹', tag: 'Production', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { title: 'Brand Identity Design', cat: 'Design', icon: '🎨', tag: 'Branding' },
  { title: 'Social Media Campaign', cat: 'Social Media', icon: '📱', tag: 'Strategy' },
  { title: 'Cultural Event Hosting', cat: 'Events', icon: '🎤', tag: 'Live Event' },
  { title: 'School Yoga Program', cat: 'Yoga', icon: '🧘', tag: 'Education' },
  { title: 'Wellness Workshop', cat: 'Wellness', icon: '🌿', tag: 'SARVAM' },
  { title: 'Educational Voiceover', cat: 'Voiceover', icon: '🎙️', tag: 'E-Learning', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { title: 'Event Coverage Reel', cat: 'Video', icon: '📹', tag: 'Highlights', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { title: 'Social Media Graphics', cat: 'Design', icon: '🎨', tag: 'Creative' },
  { title: 'Private Yoga Sessions', cat: 'Yoga', icon: '🧘', tag: 'Personal' },
];

function VideoModal({ videoUrl, onClose }) {
  const isYouTube = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be');
  
  let embedUrl = videoUrl;
  if (isYouTube) {
    if (videoUrl.includes('watch?v=')) {
      const id = videoUrl.split('v=')[1]?.split('&')[0];
      embedUrl = `https://www.youtube.com/embed/${id}?autoplay=1`;
    } else if (videoUrl.includes('youtu.be/')) {
      const id = videoUrl.split('youtu.be/')[1]?.split('?')[0];
      embedUrl = `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
  }

  return (
    <div className="video-modal-overlay" onClick={onClose}>
      <div className="video-modal-content" onClick={e => e.stopPropagation()}>
        <button className="video-modal-close" onClick={onClose}>✕</button>
        <div className="video-modal-body">
          {isYouTube ? (
            <iframe
              src={embedUrl}
              title="Video Player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video src={videoUrl} controls autoPlay />
          )}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);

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
            <div
              key={`${p.title}-${i}`}
              className={`portfolio-card reveal${p.videoUrl ? ' has-video' : ''}`}
              onClick={() => p.videoUrl && setSelectedVideo(p.videoUrl)}
              style={{ cursor: p.videoUrl ? 'pointer' : 'default' }}
            >
              <div className="card-bg">{p.icon}</div>
              <div className="card-overlay">
                <h3>{p.title}</h3>
                <p>{p.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <VideoModal videoUrl={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </section>
  );
}
