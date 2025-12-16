import React from 'react';
import { Link } from 'react-router-dom';

const FooterNav = () => {
  return (
    <nav className="footer-nav">
      <Link to="/dashboard" className="footer-nav__item">
        <span className="footer-nav__icon">☰</span>
      </Link>
      <Link to="/health" className="footer-nav__item">
        <span className="footer-nav__icon">❤️</span>
      </Link>
      <Link to="/activity" className="footer-nav__item">
        <span className="footer-nav__icon">🏠</span>
      </Link>
      <Link to="/videos" className="footer-nav__item">
        <span className="footer-nav__icon">📹</span>
      </Link>
    </nav>
  );
};

export default FooterNav;