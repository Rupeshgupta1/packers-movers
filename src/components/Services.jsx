import React from 'react';
import './Services.css';
const servicesData = [
  { icon: 'fas fa-home', title: 'Residential Moving', desc: 'Careful handling of household goods, furniture, and fragile items. Door-to-door shifting with insurance.' },
  { icon: 'fas fa-building', title: 'Commercial Relocation', desc: 'Minimal downtime office shifting, IT equipment moving, and workspace setup for businesses.' },
  { icon: 'fas fa-boxes', title: 'Packing & Storage', desc: 'High-quality packing materials, climate-controlled storage, and secure warehousing.' }
];
const Services = () => {
  return (
    <section id="services">
      <div className="container">
        <div className="section-title"><h2>Premium Moving Services</h2><p>We provide end-to-end relocation solutions tailored to your needs</p></div>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon"><i className={service.icon}></i></div>
              <h3>{service.title}</h3><p>{service.desc}</p>
              <a href="#contact" className="service-link">Get a quote <i className="fas fa-arrow-right"></i></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;