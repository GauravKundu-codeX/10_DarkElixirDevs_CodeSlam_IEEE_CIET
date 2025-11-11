import React from 'react';
import { FaCompass, FaRegMap, FaMountain } from "react-icons/fa"; 

function Explore() {
  return (
    <>
      <section className="explore">
        <div className="container">
          <h2 className="section-number">02</h2>
          <div className="explore__header-group">
            <div className="explore__icon-compass">
              <FaCompass />
            </div>
            <h3 className="section-title">Explore</h3>
            <p className="section-subtitle">Popular Routes & Trails</p>
            <p className="section-text">
             Discover the paths less traveled. Our curated routes offer breathtaking views and challenges for every skill level. From serene forest walks to rugged mountain peaks, your next great adventure starts here. Find your trail and explore the wild.
            </p>
          </div>
        </div>
      </section>

      <section className="mount-haushan">
        <div className="mount-haushan__content">
          <div className="filter-icons">
            <FaCompass />
            <FaMountain /> 
          </div>
          <h3>MOUNT HAUSHAN</h3>
          <p>CHINA</p>
          <p>34.4833° N, 110.0833° E</p>

          <p className="section-text">
            Situated in Huayin City, Mt. Huashan is 120 kilometers (about 75 miles)
            from Xian. It is famous for natural vista of steep and narrow paths,
            precipitous crags and a high mountain range. Its five peaks are the
            representative attractions and each has its distinctive charms: East Peak
            is the best place to enjoy the sunrise, South Peak has the highest
            elevation, West Peak is the most elegant, North Peak is famous as the Cloud
            Terrace Peak and Middle Peak is also called Jade Lady Peak.
          </p>
          <a href="#" className="btn-primary">
            Explore <FaCompass />
          </a>
        </div>
        <FaRegMap className="mount-haushan__map-icon" /> 
      </section>
    </>
  );
}

export default Explore;