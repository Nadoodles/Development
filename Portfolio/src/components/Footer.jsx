import React from 'react';
import './Footer.css';

const Footer = ({ children }) => {
  return (
    <footer className="footer">
      {children || <p>&copy; {new Date().getFullYear()} Jose Nadales. All rights reserved.</p>}
    </footer>
  );
};

export default Footer;