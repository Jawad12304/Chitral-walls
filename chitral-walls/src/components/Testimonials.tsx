import React from 'react';

const StarIcon = () => (
  <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const testimonials = [
  {
    quote: 'Chitral Walls completely transformed our hotel lobby. The quality and attention to detail were outstanding. Our guests constantly compliment the design.',
    name: 'Ahmed Khan',
    location: 'Chitral',
    stars: 5,
  },
  {
    quote: 'The mural in our living room is truly a work of art. The team was professional from start to finish, and the result exceeded our expectations.',
    name: 'Fatima Ali',
    location: 'Peshawar',
    stars: 5,
  },
  {
    quote: 'Fast, reliable, and incredibly talented. They understood our brand vision and delivered a flawless result for our new office space.',
    name: 'Bilal Chaudhry',
    location: 'Islamabad',
    stars: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-header">
        <span className="section-label">Client Stories</span>
        <h2 className="section-heading">What Our Clients Say</h2>
        <p className="section-subheading">
          Real experiences from homeowners, businesses, and institutions we've served.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, idx) => (
          <div className="testimonial-card" key={idx}>
            <div className="quote-mark">&ldquo;</div>
            <div className="testimonial-stars">
              {Array.from({ length: testimonial.stars }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <blockquote>{testimonial.quote}</blockquote>
            <div className="testimonial-author">{testimonial.name}</div>
            <div className="testimonial-location">{testimonial.location}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
