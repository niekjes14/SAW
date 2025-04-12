import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button, Container, Typography, Box } from '@mui/material';
import { Navigate, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  if (currentUser) {
    return <Navigate to="/afspraak" />;
  }

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h4" gutterBottom>
          Welkom bij SAW
        </Typography>
        <Typography variant="body1" gutterBottom>
          Log in om een afspraak te maken
        </Typography>
        <Button
          variant="contained"
          onClick={handleLoginRedirect}
          sx={{ mt: 3 }}
        >
          Inloggen
        </Button>
      </Box>
    </Container>
  );
};

export default Login; 