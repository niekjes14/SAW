import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import theme from './theme';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Diensten from './pages/Diensten';
import Over from './pages/Over';
import Contact from './pages/Contact';
import Tips from './pages/Tips';
import Events from './pages/Events';
import Premium from './pages/Premium';
import Login from './pages/Login';
import PremiumActivation from './pages/PremiumActivation';
import AfspraakPage from './pages/Afspraak';
import CoachDashboard from './pages/CoachDashboard';
import IndividueleCoaching from './pages/diensten/IndividueleCoaching';
import Groepstrainingen from './pages/diensten/Groepstrainingen';
import Workshops from './pages/diensten/Workshops';
import Lesgeven from './pages/diensten/Lesgeven';
import Privacy from './pages/Privacy';
import Voorwaarden from './pages/Voorwaarden';

import './App.css';

// ScrollToTop component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <LanguageProvider>
          <Router>
            <ScrollToTop />
            <Navigation />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/diensten" element={<Diensten />} />
              <Route path="/diensten/individuele-coaching" element={<IndividueleCoaching />} />
              <Route path="/diensten/groepstrainingen" element={<Groepstrainingen />} />
              <Route path="/diensten/workshops" element={<Workshops />} />
              <Route path="/diensten/lesgeven" element={<Lesgeven />} />
              <Route path="/over" element={<Over />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/tips" element={<Tips />} />
              <Route path="/events" element={<Events />} />
              <Route path="/premium" element={<Premium />} />
              <Route path="/premium-activation" element={<PremiumActivation />} />
              <Route path="/login" element={<Login />} />
              <Route path="/afspraak" element={<AfspraakPage />} />
              <Route path="/coach" element={<CoachDashboard />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/voorwaarden" element={<Voorwaarden />} />
            </Routes>
            <Footer />
          </Router>
        </LanguageProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
