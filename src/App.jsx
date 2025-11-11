import React from 'react';
import './index.css';

import Navbar from './components/Navbar'; 
import Hero from './components/Hero';
import Discover from './components/Discover';
import Explore from './components/Explore';
import Equipped from './components/Equipped';
import Collage from './components/Collage';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar /> 
      <Hero />
      <Discover />
      <Explore />
      <Equipped />
      <Collage />
      <Footer />
    </div>
  );
}

export default App;