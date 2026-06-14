import { useState, useEffect } from 'react';

const mediaTestimonials = [
  { text: '"Shivakumar\'s voiceover brought our documentary to life. His ability to convey emotion through his voice is truly exceptional."', author: 'Media Client', role: 'Documentary Producer' },
  { text: '"Professional, creative, and always delivers beyond expectations. A true storytelling expert."', author: 'Corporate Client', role: 'Brand Manager' },
  { text: '"The video production quality was outstanding. Shivakumar understands visual storytelling like few others."', author: 'Event Organizer', role: 'Cultural Festival Director' },
];

const yogaTestimonials = [
  { text: '"Shivakumar\'s yoga classes have transformed my daily routine. His mindful approach to teaching makes every session meaningful."', author: 'Yoga Student', role: 'Regular Practitioner' },
  { text: '"The SARVAM wellness program helped me find balance in my hectic life. Highly recommended."', author: 'Wellness Client', role: 'Working Professional' },
  { text: '"A truly dedicated teacher who brings ancient wisdom into modern practice. My stress levels have reduced dramatically."', author: 'Student', role: 'School Program Participant' },
];

export default function Testimonials() {
  const [tab, setTab] = useState('media');
  const [slide, setSlide] = useState(0);
  const data = tab === 'media' ? mediaTestimonials : yogaTestimonials;

  useEffect(() => { setSlide(0); }, [tab]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide(s => (s + 1) % data.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [tab, data.length]);

  return (
    <section className="section" id="testimonials" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What People Say</h2>
        </div>
        <div className="testimonial-tabs reveal">
          <button className={`tab-btn${tab === 'media' ? ' active' : ''}`} onClick={() => setTab('media')}>Media Clients</button>
          <button className={`tab-btn${tab === 'yoga' ? ' active' : ''}`} onClick={() => setTab('yoga')}>Yoga Students</button>
        </div>
        <div className="testimonial-carousel glass reveal">
          <div className="testimonial-slide">
            <p className="testimonial-text">{data[slide].text}</p>
            <p className="testimonial-author">{data[slide].author}</p>
            <p className="testimonial-role">{data[slide].role}</p>
          </div>
          <div className="carousel-dots">
            {data.map((_, i) => (
              <button key={i} className={`carousel-dot${i === slide ? ' active' : ''}`} onClick={() => setSlide(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
