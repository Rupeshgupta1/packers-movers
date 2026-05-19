import React from 'react';
import './Hero.css';
const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="badge">🚚 India's trusted moving partner</div>
          <h1>Safe, Swift & <span>Stress-free</span> Relocation</h1>
          <p>Experience seamless shifting with professional packing, moving, and storage solutions.</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn-primary">Get Free Quote →</a>
            <a href="#services" className="btn-secondary">Explore Services</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://placehold.co/550x400/1e3a8a/white?text=Moving+Experts" alt="Packers and movers team" /><img src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&h=400&fit=crop" alt="Professional moving team" />
        </div>
      </div>
    </section>
  );
};
export default Hero;