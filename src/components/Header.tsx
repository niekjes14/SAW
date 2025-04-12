import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '@mui/material';

const Header = () => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'nl' ? 'en' : 'nl');
  };

  return (
    <header>
      <div className="header-content">
        <div className="logo">
          <Link to="/">
            <img src="/images/logo.png" alt="Sterk aan het Werk Logo" />
          </Link>
        </div>
        
        <nav className="main-nav">
          <ul>
            <li><Link to="/diensten">Diensten</Link></li>
            <li><Link to="/over">Over S.a.h.W</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/tips">Gratis tips</Link></li>
          </ul>
        </nav>

        <div className="header-right">
          <Button 
            variant="outlined" 
            size="small"
            onClick={toggleLanguage}
            sx={{ 
              minWidth: '40px',
              padding: '4px 8px',
              marginLeft: '16px'
            }}
          >
            {language === 'nl' ? 'EN' : 'NL'}
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header; 