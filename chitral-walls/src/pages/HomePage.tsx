import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturedProjects from '../components/FeaturedProjects';
import BeforeAfter from '../components/BeforeAfter';
import ServicesGrid from '../components/ServicesGrid';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import PortfolioGallery from '../components/PortfolioGallery';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  useEffect(() => {
    // Intersection Observer for scroll-triggered reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="reveal">
          <FeaturedProjects />
        </div>
        <div className="reveal">
          <BeforeAfter />
        </div>
        <div className="reveal">
          <ServicesGrid />
        </div>
        <WhyChooseUs />
        <div className="reveal">
          <Process />
        </div>
        <div className="reveal">
          <Testimonials />
        </div>
        <div className="reveal">
          <PortfolioGallery />
        </div>
        <CallToAction />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
