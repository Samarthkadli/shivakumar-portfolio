export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-tagline">Voice. Vision. Wellness.</p>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#media">Media</a>
          <a href="#yoga">Yoga & Wellness</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Shivakumar. All rights reserved.</p>
      </div>
    </footer>
  );
}
