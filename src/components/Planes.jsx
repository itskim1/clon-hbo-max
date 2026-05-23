import React, { useState } from 'react';
import './Planes.css';

function Planes() {
  // Estado para controlar qué pestaña está activa (por defecto: anual)
  const [tabActiva, setTabActiva] = useState('anual');

  return (
    <section className="planes-section">
      
      {/* Selector de pestañas (Tabs) */}
      <div className="tabs-container">
        <button 
          className={`tab-btn ${tabActiva === 'anual' ? 'active' : ''}`}
          onClick={() => setTabActiva('anual')}
        >
          Anual En Cuotas <span className="badge-ahorro">Ahorra 33%</span>
        </button>
        <button 
          className={`tab-btn ${tabActiva === 'mensual' ? 'active' : ''}`}
          onClick={() => setTabActiva('mensual')}
        >
          Mensual
        </button>
      </div>

      {/* Contenedor de las Tarjetas de Planes */}
      <div className="cards-container">
        
        {/* Tarjeta 1: Básico con anuncios */}
        <div className="plan-card">
          <h3 className="plan-title">Básico con anuncios</h3>
          <div className="plan-price-box">
            <span className="price-multiplier">12x</span>
            <span className="price-amount">S/.17.90</span>
            <span className="price-period">/mes</span>
          </div>
          <p className="price-total">Precio total anual S/.214.80</p>
          
          <ul className="plan-features">
            <li><span className="check-icon">✓</span> 2 dispositivos a la vez</li>
            <li><span className="check-icon">✓</span> Resolución Full HD</li>
          </ul>
          <button className="btn-select-plan">Seleccionar Plan</button>
        </div>

        {/* Tarjeta 2: Estándar */}
        <div className="plan-card">
          <h3 className="plan-title">Estándar</h3>
          <div className="plan-price-box">
            <span className="price-multiplier">12x</span>
            <span className="price-amount">S/.26.90</span>
            <span className="price-period">/mes</span>
          </div>
          <p className="price-total">Precio total anual S/.322.80</p>
          
          <ul className="plan-features">
            <li><span className="check-icon">✓</span> 2 dispositivos a la vez</li>
            <li><span className="check-icon">✓</span> Resolución Full HD</li>
            <li><span className="check-icon">✓</span> 30 descargas para disfrutar offline</li>
          </ul>
          <button className="btn-select-plan">Seleccionar Plan</button>
        </div>

        {/* Tarjeta 3: Platino */}
        <div className="plan-card">
          <h3 className="plan-title">Platino</h3>
          <div className="plan-price-box">
            <span className="price-multiplier">12x</span>
            <span className="price-amount">S/.35.90</span>
            <span className="price-period">/mes</span>
          </div>
          <p className="price-total">Precio total anual S/.430.80</p>
          
          <ul className="plan-features">
            <li><span className="check-icon">✓</span> 4 dispositivos a la vez</li>
            <li><span className="check-icon">✓</span> Resolución Full HD y 4K Ultra HD *</li>
            <li><span className="check-icon">✓</span> Audio Dolby Atmos *</li>
            <li><span className="check-icon">✓</span> 100 descargas para disfrutar offline</li>
          </ul>
          <button className="btn-select-plan">Seleccionar Plan</button>
        </div>

      </div>

      {/* Texto final de la sección */}
      <p className="planes-footer-text">
        HBO Max es el lugar de las grandes historias, los dramas intensos y las mejores comedias.
      </p>
    </section>
  );
}

export default Planes;