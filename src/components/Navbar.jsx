import React from 'react';
import './Navbar.css';

import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaPinterestP, 
  FaSearch, 
  FaQuestionCircle 
} from 'react-icons/fa';


const logoUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShK15IVZzQfumdNH0nPyh4pPwfTqvsBBg1Zg&s'; // <-- USE THIS NEW LINK
function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar__top">
          <div className="contact-links">
            <a href="#">Contact Us</a>
            <a href="#">Account</a>
            <a href="#">Help! <FaQuestionCircle /></a>
          </div>
          <div className="search-box">
            <input type="text" placeholder="Search" />
            <FaSearch />
          </div>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaPinterestP /></a>
          </div>
        </div>

        <div className="navbar__main">
          <div className="navbar__logo">
            <img src={logoUrl} alt="Buck Wild Logo" />
            <div className="navbar__logo-text">
              <h1>BUCK WILD</h1>
              <p>Survival Experiences & Adventure Tours</p>
            </div>
          </div>

          <div className="navbar__links">
            <a href="#">About</a>
            <a href="#">Routes & Trails</a>
            <a href="#">Experiences</a>
            <a href="#">Shop</a>
            <a href="#">Blog</a>
          </div>

          <div className="navbar__book-flag">
            <div className="flag-text">Book</div>
            <div className="flag-pole"></div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;