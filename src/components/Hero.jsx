import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <div className="hero-container">
      {/* Capa que oscurece el fondo abajo para que las letras resalten */}
      <div className="hero-overlay"></div>
      
      {/* Contenido principal ordenado */}
      <div className="hero-content">
        
        {/* Este espacio vacío empuja el texto hacia abajo para no tapar el logo del fondo */}
        <div className="logo-spacer"></div>
        
        <p className="hero-price">
          Los planes empiezan desde <strong>S/.17,90/mes</strong>
        </p>
        
        <button className="btn-hero-subscribe">
          Suscríbete Ahora
        </button>
      </div>

      {/* Texto al ras de la pantalla */}
      <div className="hero-footer-text">
        <h2>ELIGE EL MEJOR PLAN PARA TI</h2>
      </div>
    </div>
  );
}

export default Hero;