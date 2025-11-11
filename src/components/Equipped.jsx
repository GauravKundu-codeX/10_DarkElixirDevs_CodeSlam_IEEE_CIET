import React from 'react';
import { FaTshirt, FaCampground, FaInfoCircle, FaArrowRight } from 'react-icons/fa';

function Equipped() {
  return (
    <section className="container equipped">
      <div className="equipped__header">
        <h2 className="section-number">03</h2>
        <div className="equipped__header-group">
          <h3 className="section-title">Equipped</h3>
          <p className="section-subtitle">Buy or Rent Your Gear</p>
        </div>
        <div className="equipped__icon-group">
          <FaTshirt className="icon" />
          <FaCampground className="icon" />
        </div>
      </div>

      <div className="product-grid">
        <div className="product-card new"> 
          <div className="product-card__image-box">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4BSlgVvkkObvEAnLoxLhqbd7YMv3BtRbcBw&s" alt="BG Ultimate Pro Knife" />
            <FaInfoCircle className="icon-info" />
            <div className="product-card__detail-hover">
              Multi-functional lined pockets<br />
              18 total pockets
            </div>
          </div>
          <h3>BG ULTIMATE PRO</h3>
          <p className="category">Bear Grylls Fixed Blade</p>
          <div className="product-card__price-options">
            <div className="product-card__price-group">
              <span>BUY</span>
              <strong>$59.99</strong>
            </div>
            <div className="product-card__price-group">
              <span>RENT</span>
              <strong>$29.99</strong>
            </div>
          </div>
        </div>

        <div className="product-card">
          <div className="product-card__image-box">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt_l__4_fC-6Tck0GPzKdeIEtVwDeBWges_w&s" alt="Mountain Man Parka" />
            <FaInfoCircle className="icon-info" />
            <div className="product-card__detail-hover">
              Faux fur-lined hood<br />
              Additional warmth<br />
              Internal insulation<br />
              Additional warm
            </div>
          </div>
          <h3>MOUNTAIN MAN</h3>
          <p className="category">Parka By The North Face</p>
          <div className="product-card__price-options">
            <div className="product-card__price-group">
              <span>BUY</span>
              <strong>$199.99</strong>
            </div>
            <div className="product-card__price-group">
              <span>RENT</span>
              <strong>$59.99</strong>
            </div>
          </div>
        </div>

        <div className="product-card">
          <div className="product-card__image-box">
            <img src="https://m.media-amazon.com/images/I/918DgI+19qL._AC_UY1100_.jpg" alt="Camelbak Rogue" />
            <FaInfoCircle className="icon-info" />
            <div className="product-card__detail-hover">
              2L Drinking Pack
            </div>
          </div>
          <h3>CAMELBAK ROGUE</h3>
          <p className="category">2L Drinking Pack</p>
          <div className="product-card__price-options">
            <div className="product-card__price-group">
              <span>BUY</span>
              <strong>$69.99</strong>
            </div>
            <div className="product-card__price-group">
              <span>RENT</span>
              <strong>$39.99</strong>
            </div>
          </div>
        </div>
      </div>
     
    </section>
  );
}

export default Equipped;