import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer reveal">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="logo footer-logo">
            <Link to="/" style={{ display: 'inline-block', textDecoration: 'none' }}>
              <img src="/Final Logo Kcozm PNG.png" alt="KCOZM Logo" className="premium-logo" />
            </Link>
          </div>
          <p>Asia's Most Awarded Premium Salon Chain, setting benchmarks in the beauty and wellness industry since
            2002.</p>
        </div>
        <div className="footer-col">
          <h3>QUICK LINKS</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/booking">Booking</Link></li>
            <li><Link to="/franchise">Franchise</Link></li>
            <li><Link to="/offers">Offers</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>CONTACT US</h3>
          <p><span className="kcozm-highlight">KCOZM</span> Salon, Dharampeth Main Road,</p>
          <p>Dharampeth, Nagpur, Maharashtra-440010</p>
          <p>Mon - Sun: 10:00 AM - 8:00 PM</p>
          <p>Email: info@kcozmsalon.com</p>
          <p>Phone:- +91 9156212906</p>

        </div>
        <div className="footer-col">
          <h3>NEWSLETTER</h3>
          <p>Subscribe to receive luxury transformation tips and exclusive offers.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your Email Address" required
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 0, padding: '15px', width: '100%', color: '#ffffff', outline: 'none', marginBottom: '10px' }} />
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>SUBSCRIBE</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2024 <span className="kcozm-highlight">KCOZM</span>. All Rights Reserved. Designed for premium
            experience.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
