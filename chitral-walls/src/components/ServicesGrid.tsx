import React from 'react';
import wallpaperImg from '../assets/service-wallpaper.png';
import muralImg from '../assets/service-mural.png';
import brandingImg from '../assets/service-branding.png';
import panelsImg from '../assets/service-3dpanels.png';

const services = [
  {
    image: wallpaperImg,
    title: 'Custom Wallpapers',
    description: 'Bespoke wallpaper designs printed on premium materials, tailored to your unique style.',
  },
  {
    image: muralImg,
    title: 'Wall Murals',
    description: 'Large-scale artistic murals that transform spaces into immersive visual experiences.',
  },
  {
    image: brandingImg,
    title: 'Corporate Branding',
    description: 'Professional wall graphics, logos, and branded environments for offices and retail.',
  },
  {
    image: panelsImg,
    title: '3D Wall Panels',
    description: 'Modern textured panels that add depth, dimension, and architectural elegance.',
  },
];

const ServicesGrid: React.FC = () => {
  return (
    <section className="services" id="services">
      <div className="services-header">
        <span className="section-label">What We Do</span>
        <h2 className="section-heading">Our Services</h2>
        <p className="section-subheading">
          From concept to installation, we deliver premium wall solutions for every space.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, idx) => (
          <div className="service-card" key={idx}>
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
            />
            <div className="service-card-content">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesGrid;
