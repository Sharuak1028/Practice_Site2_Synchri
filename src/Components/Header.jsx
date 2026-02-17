import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header-container">
      <div className="logo-container">
        {/* Replace with your logo image */}
        <span className="logo">Sicher Mayor FX</span>
      </div>
      <nav className="nav-links">
        <ul>
          <li><a href="#products">Products</a></li>
          <li><a href="#market-tools">Market & Tools</a></li>
          <li><a href="#accounts">Accounts</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>
      </nav>
      <div className="header-buttons">
        <button className="individual-btn">Individual</button>
        <button className="partnership-btn">Partnership</button>
      </div>
    </header>
  );
};

export default Header;