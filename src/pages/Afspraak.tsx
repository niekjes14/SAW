import React from 'react';
import AfspraakComponent from '../components/Afspraak';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Container, Alert, AlertTitle, Box } from '@mui/material';

const AfspraakPage = () => {
  const { currentUser } = useAuth();
  
  // Redirect to login if not logged in
  if (!currentUser?.email) {
    return <Navigate to="/login" />;
  }
  
  return <AfspraakComponent />;
};

export default AfspraakPage; 