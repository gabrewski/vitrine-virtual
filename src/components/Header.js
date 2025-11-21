import React from 'react';
import logo from '../assets/imgs/logo-bg.png'; 

function Header() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <span className="navbar-brand d-flex align-items-center">
          
          <img src={logo} alt="Vinyl Empire" height="80" className="me-2"/>

        </span>
      </div>
    </nav>
  );
}

export default Header;