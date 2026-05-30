import React from 'react';
import hotelImg from '../assets/project-hotel.png';
import restaurantImg from '../assets/project-restaurant.png';
import officeImg from '../assets/project-office.png';

const projects = [
  {
    image: hotelImg,
    category: 'Hospitality',
    title: 'Luxury Hotel Lobby',
  },
  {
    image: restaurantImg,
    category: 'Restaurant',
    title: 'Fine Dining Interior',
  },
  {
    image: officeImg,
    category: 'Corporate',
    title: 'Modern Office Reception',
  },
];

const FeaturedProjects: React.FC = () => {
  return (
    <section className="featured-projects" id="projects">
      <div className="featured-projects-header">
        <span className="section-label">Portfolio</span>
        <h2 className="section-heading">Featured Projects</h2>
      </div>

      <div className="featured-projects-grid">
        {projects.map((project, idx) => (
          <div className="project-card" key={idx}>
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
            />
            <div className="project-card-overlay">
              <span>{project.category}</span>
              <h3>{project.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
