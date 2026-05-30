import React from 'react';
import heroImage from '../assets/hero.png';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="hero">
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="hero-overlay" />

      <div className="hero-content">
        <h1>Transform Ordinary Walls<br />Into Extraordinary Spaces</h1>
        <p>
          Premium wall coverings, murals &amp; interior graphics across Chitral.
          We help homes, offices, hotels, and public spaces create stunning environments.
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn-primary">Get Free Quote</a>
          <a href="#gallery" className="btn-outline">View Portfolio</a>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
