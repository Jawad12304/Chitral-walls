import React, { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

import hotelImg from '../assets/project-hotel.png';
import restaurantImg from '../assets/project-restaurant.png';
import officeImg from '../assets/project-office.png';
import mosqueImg from '../assets/gallery-mosque.png';
import bedroomImg from '../assets/gallery-bedroom.png';
import schoolImg from '../assets/gallery-school.png';
import hospitalImg from '../assets/gallery-hospital.png';
import heroImg from '../assets/hero.png';

const galleryImages = [
  { src: hotelImg, alt: 'Luxury hotel lobby wall design' },
  { src: mosqueImg, alt: 'Mosque interior with Islamic calligraphy' },
  { src: restaurantImg, alt: 'Restaurant wall mural' },
  { src: bedroomImg, alt: 'Premium bedroom accent wall' },
  { src: officeImg, alt: 'Corporate office wall graphics' },
  { src: schoolImg, alt: 'School hallway educational murals' },
  { src: hospitalImg, alt: 'Hospital reception wall design' },
  { src: heroImg, alt: 'Living room wall transformation' },
];

const ExpandIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 3 21 3 21 9"></polyline>
    <polyline points="9 21 3 21 3 15"></polyline>
    <line x1="21" y1="3" x2="14" y2="10"></line>
    <line x1="3" y1="21" x2="10" y2="14"></line>
  </svg>
);

const PortfolioGallery: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const slides = galleryImages.map((img) => ({ src: img.src }));

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-header">
        <span className="section-label">Our Work</span>
        <h2 className="section-heading">Project Gallery</h2>
        <p className="section-subheading">
          A curated selection of wall transformations across homes, offices, mosques, and more.
        </p>
      </div>

      <div className="masonry-grid">
        {galleryImages.map((image, idx) => (
          <div
            className="masonry-item"
            key={idx}
            onClick={() => {
              setIndex(idx);
              setOpen(true);
            }}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
            />
            <div className="masonry-item-overlay">
              <ExpandIcon />
            </div>
          </div>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        index={index}
      />
    </section>
  );
};

export default PortfolioGallery;
