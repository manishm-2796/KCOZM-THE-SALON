import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const Header = () => {
  const [navActive, setNavActive] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const { cartTotal } = useCart();
  const { wishlistCount } = useWishlist();
  const location = useLocation();

  const toggleNav = () => setNavActive(!navActive);
  const closeNav = () => {
    setNavActive(false);
    setServicesDropdownOpen(false);
  };

  const handleServicesClick = (e) => {
    if (window.innerWidth <= 992) {
      if (!servicesDropdownOpen) {
        e.preventDefault();
        setServicesDropdownOpen(true);
      }
    }
  };

  // Close menu on route change
  useEffect(() => {
    closeNav();
  }, [location]);

  // Handle body scroll locking
  useEffect(() => {
    if (navActive) {
      document.body.classList.add('nav-open');
    } else {
      document.body.classList.remove('nav-open');
    }
  }, [navActive]);

  return (
    <header className={`header ${navActive ? 'nav-active' : ''}`}>
      {/* Top Tier */}
      <div className="header-top">
        <div className="header-top-container">
          {/* 1. Logo */}
          <div className="logo">
            <Link to="/" style={{ display: 'inline-block', textDecoration: 'none' }} onClick={closeNav}>
              <img src="/Final Logo Kcozm PNG.png" alt="KCOZM Logo" className="premium-logo" style={{ maxHeight: '60px' }} />
            </Link>
          </div>

          {/* Right Side Alignment Group */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* 2. CTA Buttons */}
            <div className="header-cta-buttons">
              <Link to="/booking" className="btn-top desktop-only">BOOK APPOINTMENT</Link>
              <Link to="/salon-finder" className="btn-top desktop-only">SALON FINDER</Link>


              {/* 3. Action Icons */}
              <div className="header-action-icons" style={{ display: 'flex', alignItems: 'center' }}>
                <Link to="/wishlist" className="icon-link" style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <i className="fa-regular fa-heart"></i>
                    {wishlistCount > 0 && <span className="cart-count" style={{ display: 'flex' }}>{wishlistCount}</span>}
                  </div>
                  <span className="icon-label">Wishlist</span>
                </Link>
                <Link to="/cart" className="icon-link" style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <i className="fa-solid fa-bag-shopping"></i>
                    <span className="cart-count" style={{ display: cartTotal > 0 ? 'flex' : 'none' }}>{cartTotal}</span>
                  </div>
                  <span className="icon-label">Cart</span>
                </Link>
                <div className="account-wrapper" style={{ display: 'flex', alignItems: 'center' }}>
                  <Link to="/account" className="icon-link" style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                      <i className="fa-regular fa-user"></i>
                    </div>
                    <span className="icon-label">Account</span>
                  </Link>
                  <div className="account-dropdown">
                    <div className="dropdown-header">
                      <h4>Welcome</h4>
                      <p>To access account and manage orders</p>
                    </div>
                    <div style={{ padding: '0 15px 15px' }}>
                      <Link to="/login" className="auth-btn-dropdown">LOGIN / SIGNUP</Link>
                      <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: 0 }} />
                    </div>
                    <Link to="/account" className="dropdown-item"><i className="fa-solid fa-user-gear"></i> My Profile</Link>
                    <Link to="/orders" className="dropdown-item"><i className="fa-solid fa-box"></i> My Orders</Link>
                    <Link to="/wishlist" className="dropdown-item"><i className="fa-solid fa-heart"></i> Wishlist</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Hamburger (Mobile only) */}
            <div className={`hamburger ${navActive ? 'active' : ''}`} onClick={toggleNav}>
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tier (Drawer on mobile, list on desktop) */}
      <div className={`header-bottom ${navActive ? 'active' : ''}`}>
        <div className="container">
          <nav className="nav">
            <ul className="nav-list">
              <li><Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={closeNav}>HOME</Link></li>
              <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''} onClick={closeNav}>ABOUT US</Link></li>
              <li className={`dropdown ${servicesDropdownOpen ? 'active' : ''}`}>
                <Link to="/services" className={location.pathname.startsWith('/services') ? 'active' : ''} onClick={handleServicesClick}>SERVICES <i className="fa-solid fa-chevron-down"></i></Link>
                <ul className="dropdown-menu">
                  <li><Link to="/services/ladies" onClick={closeNav}>LADIES</Link></li>
                  <li><Link to="/services/gents" onClick={closeNav}>GENTS</Link></li>
                  <li><Link to="/services/bridal" onClick={closeNav}>BRIDAL</Link></li>
                  <li><Link to="/services/groom" onClick={closeNav}>GROOM</Link></li>
                  <li><Link to="/services/kids" onClick={closeNav}>KIDS</Link></li>
                  <li><Link to="/services/pmu" onClick={closeNav}>PERMANENT MAKEUP</Link></li>
                </ul>
              </li>
              <li><Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''} onClick={closeNav}>SHOP</Link></li>
              <li><Link to="/franchise" className={location.pathname === '/franchise' ? 'active' : ''} onClick={closeNav}>FRANCHISE</Link></li>
              <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''} onClick={closeNav}>CONTACT</Link></li>
              <li><Link to="/offers" className={location.pathname === '/offers' ? 'active' : ''} onClick={closeNav}>OFFERS</Link></li>

            </ul>
          </nav>
        </div>
      </div>

      {/* Dim Overlay */}
      <div className="nav-overlay" onClick={closeNav}></div>
    </header>
  );
};

export default Header;
