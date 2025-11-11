import React from 'react';

function Discover() {
  return (
    <section 
      className="container discover"
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '2rem' 
      }}
    >
      
      <div 
        className="discover__text" 
        style={{ flex: 1 }}
      >
        <h2 className="section-number">01</h2>
        <h3 className="section-title">Discover</h3>
        <p className="section-text">
          Are you looking for a fun, family-friendly getaway from the big city? Do you envision sitting around the campfire, toasting marshmallows, and singing along to Koombaya on an acoustic guitar? Well you're in the wrong place. Buck Wild has been created for those who are wanting to step out into the unknown to find adventure. We aim to help you find an unforgettable, adrenaline fuelled experience using our data base of trips collated by some of the worlds top adventurers, featuring survival experiences recommended by Bear Grylls.
        </p>
      </div>

      <div 
        className="discover__image-container"
        style={{ flex: 1 }}
      >
        <img 
          src="https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?cs=srgb&dl=pexels-andreimike-1271619.jpg&fm=jpg" 
          alt="Mountain discovery" 
          style={{
            width: '100%',
            height: '400px',
            objectFit: 'cover',
            display: 'block',
            borderLeft: '8px solid #e85a1e'
          }}
        />
      </div>

    </section>
  );
}

export default Discover;