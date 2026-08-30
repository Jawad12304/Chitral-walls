import React from 'react';
import logo from '../assets/logo.svg';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 style={{ display: 'flex', alignItems: 'center' }}>
              <img src={logo} alt="Chitral Walls Logo" style={{ height: '32px', marginRight: '10px', filter: 'brightness(0) invert(1)' }} />
              CHITRAL WALLS
            </h3>
            <p>
              Premium wall coverings, murals &amp; interior graphics.
              Transforming spaces across Chitral and beyond.
            </p>
          </div>

          <div className="footer-nav">
            <div className="footer-nav-col">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#gallery">Gallery</a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4>Contact</h4>
              <ul>
                <li><a href="tel:+923400178565">+923400178565</a></li>
                <li><a href="mailto:chitralwalls1@gmail.com">chitralwalls1@gmail.com</a></li>
                <li><a href="#hero">Chitral, KPK, Pakistan</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Chitral Walls. All rights reserved.</p>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://wa.me/923400178565" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
