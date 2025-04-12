import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <footer>
      <div className="footer-content">
        <div className="footer-logo">
          <img src="/images/logo-white.png" alt="Sterk aan het Werk Logo" />
          <p>Professionele loopbaancoaching voor jouw toekomst</p>
        </div>
        
        <div className="footer-links">
          <h4>Snelle Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/diensten">Diensten</Link></li>
            <li><Link to="/over">Over S.a.h.W</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy">Privacybeleid</Link></li>
            <li><Link to="/voorwaarden">Algemene voorwaarden</Link></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: info@sterkaaninhetwerk.nl</p>
          <p>Telefoon: 06-12345678</p>
          <p>KVK: 90066200</p>
          <p>BTW: NL004785209B28</p>
          <div className="social-icons">
            <a href="https://linkedin.com" className="social-icon" target="_blank" rel="noopener noreferrer">
              <img src="/images/icons/linkedin.svg" alt="LinkedIn" />
            </a>
            <a href="https://instagram.com" className="social-icon" target="_blank" rel="noopener noreferrer">
              <img src="/images/icons/instagram.svg" alt="Instagram" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Sterk aan het Werk. Alle rechten voorbehouden.</p>
      </div>
    </footer>
  );
};

export default Footer; 