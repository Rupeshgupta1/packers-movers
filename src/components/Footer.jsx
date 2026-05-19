import React from 'react';
import './Footer.css';
const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col"><h4>SwiftMove</h4><p>Relocation simplified. Premium packers and movers with 10+ years of excellence.</p></div>
          <div className="footer-col"><h4>Quick Links</h4><p><a href="#home">Home</a></p><p><a href="#services">Services</a></p><p><a href="#contact">Contact</a></p></div>
          <div className="footer-col"><h4>Our Services</h4><p>Residential Moving</p><p>Corporate Shifting</p><p>Warehousing & Storage</p></div>
          <div className="footer-col"><h4>Follow Us</h4><div className="social-icons"><a href="#"><i className="fab fa-facebook-f"></i></a><a href="#"><i className="fab fa-instagram"></i></a><a href="#"><i className="fab fa-linkedin-in"></i></a></div></div>
        </div>
        <div className="copyright">© 2026 SwiftMove Packers And Movers. All rights reserved.</div>
      </div>
    </footer>
  );
};
export default Footer;