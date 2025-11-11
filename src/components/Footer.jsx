import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaArrowRight } from 'react-icons/fa';

const logoUrl = 'https://img.freepik.com/premium-vector/dramatic-view-adventurous-man-standing-top-rocky-peak-looking-mountain-landscape_1050166-7280.jpg?semt=ais_hybrid&w=740&q=80'; // Buck Wild Logo (found a similar one online)

function Footer() {
  return (
    <footer className="footer">
      <h2>Adventure Awaits</h2>
      <p>Go Find It</p>
      <a href="#" className="btn-primary">
        Book Now <FaArrowRight />
      </a>
      <div className="footer__social-icons">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaPinterestP /></a>
      </div>
      <div className="footer__logo">
        <img src={logoUrl} alt="Buck Wild Logo" />
      </div>
      <p className="footer__copyright">All Rights Reserved Buck Wild 2015.</p>
      <p className="footer__copyright">Just Rocking Around.</p>
    </footer>
  );
}

export default Footer;