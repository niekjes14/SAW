import React from 'react';
import { Container, Typography, Button, Box, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';

const testimonials = [
  {
    name: "Lisa van der Berg",
    text: "Door de coaching van SAW heb ik eindelijk mijn droombaan gevonden. De persoonlijke aanpak maakte echt het verschil.",
    role: "Marketing Manager"
  },
  {
    name: "Peter de Vries",
    text: "De workshops hebben mij geholpen om mijn sterke punten te ontdekken en de juiste carrièrekeuzes te maken.",
    role: "IT Professional"
  },
  {
    name: "Emma Jansen",
    text: "Professionele begeleiding die je helpt je ware potentieel te ontdekken. Zeer aan te raden!",
    role: "HR Adviseur"
  }
];

const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <>
      <Box sx={{ 
        background: 'linear-gradient(45deg, #f3f4f6 30%, #ffffff 90%)',
        py: 12 
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h1" sx={{ 
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 700,
                mb: 3
              }}>
                Ontdek Je Ware Potentieel
              </Typography>
              <Typography variant="h2" sx={{ 
                fontSize: { xs: '1.5rem', md: '2rem' },
                fontWeight: 400,
                mb: 4,
                color: 'text.secondary'
              }}>
                Professionele carrièrecoaching om je te helpen de juiste weg te vinden in je loopbaan
              </Typography>
              <Button
                variant="contained"
                size="large"
                component={RouterLink}
                to="/contact"
                sx={{
                  bgcolor: '#8B7D6B',
                  borderRadius: '28px',
                  py: 1.5,
                  px: 4,
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  textTransform: 'none',
                  '&:hover': {
                    bgcolor: '#7A6E5D'
                  }
                }}
              >
                Plan een gesprek
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box component="img" 
                src="/hero-image.jpg" 
                alt="Career Coaching"
                sx={{ 
                  width: '100%',
                  borderRadius: 4,
                  boxShadow: 3
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" align="center" sx={{ mb: 6 }}>
          Wat Anderen Zeggen
        </Typography>
        <Grid container spacing={4}>
          {testimonials.map((testimonial, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', boxShadow: 2 }}>
                <CardContent>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    "{testimonial.text}"
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {testimonial.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {testimonial.role}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: 'primary.light', py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" sx={{ mb: 3 }}>
                Begin Vandaag Met Je Toekomst
              </Typography>
              <Typography variant="body1" sx={{ mb: 4 }}>
                Of je nu op zoek bent naar een nieuwe uitdaging, wilt groeien in je huidige rol, of een complete carrièreswitch overweegt - ik sta klaar om je te begeleiden bij elke stap.
              </Typography>
              <Button
                variant="outlined"
                size="large"
                component={RouterLink}
                to="/diensten"
                sx={{
                  color: '#8B7D6B',
                  borderColor: '#8B7D6B',
                  borderRadius: '28px',
                  py: 1.5,
                  px: 4,
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: '#7A6E5D',
                    color: '#7A6E5D',
                    bgcolor: 'transparent'
                  }
                }}
              >
                Mijn diensten
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                display: 'grid',
                gap: 2,
                gridTemplateColumns: 'repeat(2, 1fr)'
              }}>
                {['Individuele Coaching', 'Groepstrainingen', 'Lesgeven & Public Speaking', 'Workshops'].map((service, index) => (
                  <Card key={index} sx={{ 
                    p: 2,
                    textAlign: 'center',
                    bgcolor: 'background.paper'
                  }}>
                    <Typography variant="h6">{service}</Typography>
                  </Card>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Typography variant="h2" align="center" sx={{ mb: 6, fontFamily: theme.typography.h2.fontFamily }}>
        Mijn Diensten
      </Typography>
    </>
  );
};

export default Home; 