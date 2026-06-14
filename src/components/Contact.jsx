import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(`Hi Shivakumar, I'm ${form.name}. ${form.message}`);
    window.open(`https://wa.me/917259862141?text=${msg}`, '_blank');
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let's Create Something Meaningful Together</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Whether you need professional media services, impactful storytelling, engaging visuals, voiceovers, or personalized yoga guidance — I am here to help bring your vision to life.
          </p>
        </div>
        <div className="contact-grid">
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email" required />
            </div>
            <div className="form-group">
              <label htmlFor="service">Service Interested In</label>
              <select id="service" name="service" value={form.service} onChange={handleChange}>
                <option value="">Select a service</option>
                <option>Voiceover Services</option>
                <option>Video Production</option>
                <option>Graphic Design</option>
                <option>Anchoring & Hosting</option>
                <option>Social Media Management</option>
                <option>Content Creation</option>
                <option>Yoga Classes</option>
                <option>Wellness Programs</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project or requirements" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Send via WhatsApp
            </button>
          </form>
          <div className="contact-info reveal">
            <div className="contact-card glass">
              <div className="icon">📞</div>
              <div>
                <h4>Phone</h4>
                <a href="tel:+917259862141">+91 72598 62141</a>
              </div>
            </div>
            <div className="contact-card glass">
              <div className="icon">💬</div>
              <div>
                <h4>WhatsApp</h4>
                <a href="https://wa.me/917259862141" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </div>
            </div>
            <div className="contact-card glass">
              <div className="icon">🔗</div>
              <div>
                <h4>LinkedIn</h4>
                <a href="https://www.linkedin.com/in/shivakumar270" target="_blank" rel="noopener noreferrer">linkedin.com/in/shivakumar270</a>
              </div>
            </div>
            <div className="contact-buttons">
              <a href="https://wa.me/917259862141" className="btn btn-primary" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
              <a href="tel:+917259862141" className="btn btn-outline">📞 Call Now</a>
              <a href="https://www.linkedin.com/in/shivakumar270" className="btn btn-outline" target="_blank" rel="noopener noreferrer">🔗 LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
