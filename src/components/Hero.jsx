import React from 'react';
import { FaMapMarkerAlt, FaCompass, FaQuestionCircle, FaArrowRight } from 'react-icons/fa';

function Hero() {
  return (
    <header className="hero">
      <div className="hero__content">
        <h1>ADVENTURE</h1>
        <p>Is Out There</p>
      </div>

      <div className="hero__filters">
        <div className="hero__filter-item">
          <FaMapMarkerAlt className="icon" />
          <select>
            <option>Select Your</option>
            <option>Location</option>
          </select>
        </div>
        <div className="hero__filter-item">
          <FaCompass className="icon" />
          <select>
            <option>Select Your</option>
            <option>Terrain</option>
          </select>
        </div>
        <div className="hero__filter-item">
          <FaQuestionCircle className="icon" />
          <select>
            <option>Select Your</option>
            <option>Fear Factor</option>
          </select>
        </div>
        <button className="hero__discover-btn">
          Discover It <FaArrowRight />
        </button>
      </div>

      <div className="hero__scroll-indicator"></div>
    </header>
  );
}

export default Hero;