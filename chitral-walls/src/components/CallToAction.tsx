import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-inner">
        <span className="section-label">Let&apos;s Begin</span>
        <h2 className="section-heading">
          Ready to Transform<br />Your Space?
        </h2>
        <p>
          Get a free consultation today. Let us bring your vision to life
          with premium wall coverings, murals, and interior graphics.
        </p>
        <div className="cta-buttons">
          <a
            href="https://wa.me/923001234567?text=Hello!%20I'm%20interested%20in%20your%20wall%20transformation%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Get Free Consultation
          </a>
          <a href="#gallery" className="btn-outline">View Our Work</a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
