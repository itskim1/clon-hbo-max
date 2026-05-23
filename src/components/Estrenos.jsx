import React from 'react';
import './Estrenos.css';

function Estrenos() {
  // Lista con las 6 portadas de películas/series de tu captura
  const listaEstrenos = [
    { id: 1, titulo: 'Euphoria', url: 'https://i.pinimg.com/1200x/12/b8/4c/12b84c22223eb38ac2265977a7a33de3.jpg' },
    { id: 2, titulo: 'Cumbres Borrascosas', url: 'https://i.pinimg.com/1200x/87/7a/65/877a65ce30129454c5c534b0b4c1f9e6.jpg' },
    { id: 3, titulo: 'La Novia', url: 'https://i.pinimg.com/736x/29/5d/2e/295d2edb704b47f929cf7ee29c9b4e63.jpg' },
    { id: 4, titulo: 'Anaconda', url: 'https://i.pinimg.com/736x/56/d4/60/56d460228ce53f11603927bf35bb4327.jpg' },
    { id: 5, titulo: 'Más que Rivales', url: 'https://i.pinimg.com/1200x/a4/3c/d6/a43cd623db8c1a06b00af170b7d30787.jpg' },
    { id: 6, titulo: 'The Pitt', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600' },
  ];

  return (
    <section className="estrenos-section">
      {/* Título oficial de la sección */}
      <h2 className="estrenos-title">Estrenos de los que no pararás de hablar</h2>
      
      {/* Grilla de 3x2 */}
      <div className="estrenos-grid">
        {listaEstrenos.map((estreno) => (
          <div 
            key={estreno.id} 
            className="estreno-card"
            style={{ backgroundImage: `url(${estreno.url})` }}
          >
            <div className="estreno-overlay-card"></div>
          </div>
        ))}
      </div>

      {/* Botón inferior centrado */}
      <button className="btn-estrenos-subscribe">
        Suscríbete Ahora
      </button>
    </section>
  );
}

export default Estrenos;