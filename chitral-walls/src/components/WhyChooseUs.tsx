import React from 'react';

const stats = [
  { number: '200+', label: 'Projects Completed' },
  { number: '5+', label: 'Years Experience' },
  { number: '100%', label: 'Client Satisfaction' },
  { number: '50+', label: 'Cities Served' },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="why-choose" id="why-us">
      <div className="why-choose-inner">
        <div className="why-choose-text">
          <span className="section-label">Why Chitral Walls</span>
          <h2 className="section-heading">Craftsmanship You Can Trust</h2>
          <p>
            We combine premium materials with expert installation to deliver flawless results every time.
            From initial consultation to final reveal, your vision is our mission.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div className="stat-item" key={idx}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
