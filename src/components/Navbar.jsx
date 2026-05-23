import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* Logo oficial exacto de HBO Max blanco */}
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg" 
          alt="HBO Max Logo" 
          className="navbar-logo-img"
        /> 
        <ul className="nav-links">
          <li>Películas</li>
          <li>Series de TV</li>
          <li>Niños y Familia</li>
          <li>Marcas</li>
        </ul>
      </div>
      <div className="navbar-right">
        <button className="btn-ingresar">Ingresa</button>
        <button className="btn-suscribirse">Suscríbete Ahora</button>
      </div>
    </nav>
  );
}

export default Navbar;