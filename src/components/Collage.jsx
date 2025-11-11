import React from 'react';
import { FaCompass, FaMountain } from 'react-icons/fa';

function Collage() {
  return (
    <section className="container collage">
      <div className="collage__header">
        <h2 className="section-number">04</h2>
        <div className="collage__header-group">
          <h3 className="section-title">The East</h3>
          <p className="section-subtitle">More Adventures</p>
        </div>
      </div>
      
      <div className="collage-grid">
        <div className="collage-item">
          <img src="https://picsum.photos/seed/collage1/400/400" alt="Collage 1" />
        </div>
        <div className="collage-item">
          <img src="https://picsum.photos/seed/collage2/400/400" alt="Collage 2" />
        </div>
        <div className="collage-item">
          <img src="https://picsum.photos/seed/collage3/400/400" alt="Collage 3" />
        </div>
        <div className="collage-item">
          <img src="https://picsum.photos/seed/collage4/400/400" alt="Collage 4" />
        </div>
      </div>
    </section>
  );
}

export default Collage;