import React, { useState } from 'react';
import beforeImg from '../assets/before.png';
import afterImg from '../assets/after.png';

const BeforeAfter: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <section className="before-after" id="transformations">
      <div className="before-after-header">
        <span className="section-label">Transformations</span>
        <h2 className="section-heading">See the Difference</h2>
        <p className="section-subheading">
          Drag the slider to reveal the transformation. Ordinary walls become extraordinary spaces.
        </p>
      </div>

      <div className="comparison-container">
        <div className="comparison-wrapper">
          {/* Before image (background layer) */}
          <img
            src={beforeImg}
            alt="Before transformation — plain wall"
            className="before-img"
          />

          {/* After image (clipped overlay) */}
          <img
            src={afterImg}
            alt="After transformation — premium wall covering"
            className="after-img"
            style={{
              clipPath: `inset(0 ${100 - sliderValue}% 0 0)`,
            }}
          />

          {/* Slider handle */}
          <div
            className="slider-handle"
            style={{ left: `${sliderValue}%` } as React.CSSProperties}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </div>

          {/* Labels */}
          <div className="slider-label before">Before</div>
          <div className="slider-label after">After</div>

          {/* Invisible range input for interaction */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="comparison-input"
            aria-label="Before and after comparison slider"
          />
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
