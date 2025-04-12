import React from 'react';
import { Container, Typography, Box, Grid, Button, Card, CardContent } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const Over = () => {
  const { language } = useLanguage();
  
  return (
    <>
      {/* Hero Section */}
      <Box sx={{ 
        bgcolor: '#B5A79B',
        color: 'white', 
        py: 6,
        background: 'linear-gradient(45deg, #B5A79B 0%, #C8BDB3 100%)',
        boxShadow: 'none',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)',
          pointerEvents: 'none'
        }
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h1" gutterBottom sx={{ fontSize: { xs: '2.5rem', md: '3rem' } }}>
                {translations[language].over.title}
              </Typography>
              <Typography variant="h2" sx={{ fontSize: '1.25rem', mb: 0 }}>
                {translations[language].over.subtitle}
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Over Mij Section with flowing text */}
      <Box sx={{ py: 6, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Card 
            elevation={0}
            sx={{ 
              bgcolor: 'background.paper',
              borderRadius: 2,
              boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
              overflow: 'hidden'
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 6 }, position: 'relative', minHeight: '100vh' }}>
              <Grid container spacing={6}>
                <Grid item xs={12} md={5}>
                  <Box 
                    sx={{ 
                      position: 'sticky',
                      top: '90px',
                      width: '100%',
                      transition: 'transform 0.3s ease-in-out',
                      '&:hover': {
                        transform: 'translateY(-5px)'
                      },
                      height: 'fit-content'
                    }}
                  >
                    <img 
                      src="/Photo1_me.png" 
                      alt="Hanneke van Keulen" 
                      style={{ 
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        borderRadius: '12px',
                        boxShadow: '0 8px 30px rgba(0,0,0,0.12)'
                      }} 
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} md={7}>
                  <Typography variant="h4" color="primary.main" gutterBottom sx={{ fontWeight: 500, mb: 3 }}>
                    {translations[language].over.aboutMe.title}
                  </Typography>
                  <Typography variant="body1" paragraph sx={{ color: 'text.secondary', mb: 2 }}>
                    {translations[language].over.aboutMe.paragraph1}
                  </Typography>
                  <Typography variant="body1" paragraph sx={{ color: 'text.secondary', mb: 2 }}>
                    {translations[language].over.aboutMe.paragraph2}
                  </Typography>
                  <Typography variant="body1" paragraph sx={{ color: 'text.secondary', mb: 2 }}>
                    {translations[language].over.aboutMe.paragraph3}
                  </Typography>
                  <Typography variant="body1" paragraph sx={{ color: 'text.secondary', mb: 4 }}>
                    {translations[language].over.aboutMe.paragraph4}
                  </Typography>
                  <Button 
                    variant="contained" 
                    component={RouterLink} 
                    to="/contact"
                    sx={{ mt: 2 }}
                  >
                    Maak een afspraak
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Container>
      </Box>

      {/* Missie & Visie */}
      <Box sx={{ py: 6, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography 
            variant="h2" 
            align="center" 
            gutterBottom 
            sx={{ mb: 6, fontSize: '2rem' }}
          >
            {language === 'nl' ? 'Missie & Visie' : 'Mission & Vision'}
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%', 
                  bgcolor: 'background.default',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                  borderRadius: 2,
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h3" gutterBottom color="primary.main" sx={{ fontSize: '1.5rem' }}>
                    {translations[language].over.mission.title}
                  </Typography>
                  <Typography variant="body1">
                    {translations[language].over.mission.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%', 
                  bgcolor: 'background.default',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                  borderRadius: 2,
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h3" gutterBottom color="primary.main" sx={{ fontSize: '1.5rem' }}>
                    {translations[language].over.vision.title}
                  </Typography>
                  <Typography variant="body1">
                    {translations[language].over.vision.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default Over; 