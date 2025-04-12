import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Person,
  Group,
  Event,
  CheckCircle,
  ArrowForward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';

const services = [
  {
    title: 'Individuele Coaching',
    description: 'Persoonlijke begeleiding op maat om jouw carrièredoelen te bereiken.',
    icon: Person,
    details: [
      'Diepgaande analyse van je sterke punten en ontwikkelpunten',
      'Concrete actieplannen voor je carrièregroei',
      'Flexibele afspraken op jouw tempo',
      'Continue ondersteuning en feedback'
    ],
    image: '/images/individual-coaching.jpg'
  },
  {
    title: 'Groepstrainingen',
    description: 'Interactieve sessies waarin je leert van en met anderen.',
    icon: Group,
    details: [
      'Netwerken met gelijkgestemden',
      'Praktische oefeningen en rollenspellen',
      'Delen van ervaringen en best practices',
      'Maandelijkse workshops met verschillende thema\'s'
    ],
    image: '/images/group-training.jpg'
  },
  {
    title: 'Events & Workshops',
    description: 'Inspirerende bijeenkomsten voor persoonlijke en professionele groei.',
    icon: Event,
    details: [
      'Expert sprekers uit verschillende sectoren',
      'Interactieve workshop sessies',
      'Netwerkmogelijkheden',
      'Praktische tools en technieken'
    ],
    image: '/images/workshops.jpg'
  }
];

const Diensten = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <>
      <Box
        sx={{
          bgcolor: 'primary.light',
          py: 8,
          mb: 6
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 6, fontFamily: theme.typography.h2.fontFamily }}>
            Mijn Diensten
          </Typography>
          <Typography variant="h5" align="center" color="text.secondary" paragraph>
            Ontdek hoe ik je kan helpen bij het bereiken van je carrièredoelen
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Grid container spacing={6}>
          {services.map((service, index) => (
            <Grid item xs={12} key={index}>
              <Card 
                sx={{ 
                  display: 'flex', 
                  flexDirection: { xs: 'column', md: 'row' },
                  overflow: 'hidden',
                  boxShadow: 2
                }}
              >
                <CardMedia
                  component="img"
                  sx={{
                    width: { xs: '100%', md: '40%' },
                    objectFit: 'cover'
                  }}
                  image={service.image}
                  alt={service.title}
                />
                <CardContent sx={{ flex: 1, p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <service.icon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                    <Typography variant="h4" component="h3">
                      {service.title}
                    </Typography>
                  </Box>
                  <Typography variant="body1" paragraph>
                    {service.description}
                  </Typography>
                  <List>
                    {service.details.map((detail, idx) => (
                      <ListItem key={idx}>
                        <ListItemIcon>
                          <CheckCircle color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={detail} />
                      </ListItem>
                    ))}
                  </List>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForward />}
                    onClick={() => navigate('/afspraak')}
                    sx={{ mt: 2 }}
                  >
                    Maak een Afspraak
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom>
            Klaar om de Volgende Stap te Zetten?
          </Typography>
          <Typography variant="body1" align="center" paragraph>
            Laat ons je helpen bij het vinden van je droombaan en het ontwikkelen van je carrière.
          </Typography>
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/contact')}
              sx={{ mr: 2 }}
            >
              Neem Contact Op
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/afspraak')}
            >
              Plan een Gesprek
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default Diensten; 