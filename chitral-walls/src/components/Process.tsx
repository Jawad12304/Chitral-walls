import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'We discuss your vision, space, and requirements.',
  },
  {
    number: '02',
    title: 'Measurement',
    description: 'Precise on-site measurements of your walls.',
  },
  {
    number: '03',
    title: 'Design Preview',
    description: 'Custom mockups so you see the result before we begin.',
  },
  {
    number: '04',
    title: 'Printing',
    description: 'State-of-the-art printing on premium materials.',
  },
  {
    number: '05',
    title: 'Installation',
    description: 'Expert installation for a seamless, flawless finish.',
  },
];

const Process: React.FC = () => {
  return (
    <section className="process" id="process">
      <div className="process-header">
        <span className="section-label">How It Works</span>
        <h2 className="section-heading">Our Process</h2>
        <p className="section-subheading">
          Five simple steps from consultation to a beautifully transformed space.
        </p>
      </div>

      <div className="process-timeline">
        {steps.map((step, idx) => (
          <div className="timeline-step" key={idx}>
            <div className="step-number">{step.number}</div>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
