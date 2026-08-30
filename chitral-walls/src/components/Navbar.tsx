import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.svg';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="/" className="navbar-brand" style={{ display: 'flex', alignItems: 'center' }}>
            <img src={logo} alt="Chitral Walls Logo" style={{ height: '32px', marginRight: '10px' }} />
            CHITRAL WALLS
          </a>

          <ul className="navbar-links">
            <li><a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a></li>
            <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Services</a></li>
            <li><a href="#process" onClick={(e) => handleNavClick(e, 'process')}>Process</a></li>
            <li><a href="#gallery" onClick={(e) => handleNavClick(e, 'gallery')}>Gallery</a></li>
            <li><a href="#testimonials" onClick={(e) => handleNavClick(e, 'testimonials')}>Testimonials</a></li>
          </ul>

          <a
            href="#contact"
            className="navbar-cta"
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            Get a Quote
          </a>

          <button
            className={`mobile-menu-btn ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`}>
        <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a>
        <a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Services</a>
        <a href="#process" onClick={(e) => handleNavClick(e, 'process')}>Process</a>
        <a href="#gallery" onClick={(e) => handleNavClick(e, 'gallery')}>Gallery</a>
        <a href="#testimonials" onClick={(e) => handleNavClick(e, 'testimonials')}>Testimonials</a>
        <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Get a Quote</a>
      </div>
    </>
  );
};

export default Navbar;
