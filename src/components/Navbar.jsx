import React, { useState } from 'react';
import './Navbar.css';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo"><h1>SwiftMove</h1><span>Packers & Movers</span></div>
        <div className="menu-icon" onClick={toggleMenu}><i className={isOpen ? 'fas fa-times' : 'fas fa-bars'}></i></div>
        <ul className={isOpen ? 'nav-links active' : 'nav-links'}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#services" onClick={closeMenu}>Services</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
          <li><a href="#contact" className="quote-btn" onClick={closeMenu}>Get Quote</a></li>
        </ul>
      </div>
    </nav>
  );
};
export default Navbar;