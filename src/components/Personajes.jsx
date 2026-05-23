import React from 'react';
import './Personajes.css';

function Personajes() {
  const listaPersonajes = [
    { id: 1, categoria: 'NIÑOS Y FAMILIA', origen: '', subtitulo: 'PEPPA PIG', url: 'https://i.pinimg.com/1200x/42/cf/58/42cf5818a8475e6c2e40c02d034859ac.jpg' }, 
    { id: 2, categoria: 'REALITY', origen: '', subtitulo: 'TODO EN 90 DÍAS', url: 'https://i.pinimg.com/1200x/7a/08/70/7a08706aec6d36de0a4a4b607e9f8408.jpg' },
    { id: 3, categoria: 'NOVELAS', origen: 'MAX ORIGINAL', subtitulo: '¿SERÁ QUE ES AMOR?', url: 'https://i.pinimg.com/736x/6f/6a/d1/6f6ad1ee0a490e8929e9585b8f5395a0.jpg' },
    { id: 4, categoria: 'CINE', origen: '', subtitulo: 'GODZILLA VS KONG', url: 'https://i.pinimg.com/1200x/61/b8/4f/61b84f80ef6f111fed7ab2e2768536be.jpg' },
    { id: 5, categoria: 'DRAMA', origen: 'HBO ORIGINAL', subtitulo: 'JUEGO DE TRONOS', url: 'https://i.pinimg.com/736x/81/85/c9/8185c912101846e7a9c818ade80f5820.jpg' },
    { id: 6, categoria: 'ACCIÓN', origen: 'HBO ORIGINAL', subtitulo: 'THE LAST OF US', url: 'https://i.pinimg.com/736x/af/ca/12/afca124bf35229da8841d24ab2ca8c0f.jpg' },
    { id: 7, categoria: 'COMEDIA', origen: '', subtitulo: 'THE BIG BANG THEORY', url: 'https://i.pinimg.com/1200x/ed/95/48/ed95486b2d89c62a90d4fe7aac7950dc.jpg' },
    { id: 8, categoria: 'DOCUMENTALES', origen: '', subtitulo: 'FAMA INFANTIL', url: 'https://i.pinimg.com/1200x/87/f0/9f/87f09f205b557ab983877d6577df681e.jpg' }
  ];

  return (
    <section className="personajes-section">
      <div className="personajes-container">
        {listaPersonajes.map((p) => (
          <div key={p.id} className="personaje-columna">
            
            {/* El póster vertical individual */}
            <div 
              className="personaje-card"
              style={{ backgroundImage: `url(${p.url})` }}
            >
              <div className="personaje-hover-overlay"></div>
            </div>
            
            {/* Bloque de textos abajo de la foto */}
            <div className="personaje-info">
              <h4 className="txt-categoria">{p.categoria}</h4>
              {p.origen && <span className="txt-origen">{p.origen}</span>}
              <p className="txt-subtitulo">{p.subtitulo}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Personajes;