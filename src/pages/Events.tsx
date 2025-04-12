import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Grid,
  Chip,
  Stack,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SchoolIcon from '@mui/icons-material/School';
import { useLanguage } from '../contexts/LanguageContext';

const Events = () => {
  const theme = useTheme();
  const { language } = useLanguage();

  const events = [
    {
      id: 1,
      title: language === 'nl' ? 'Persoonlijke Motivatie Assessment' : 'Personal Motivation Assessment',
      description: language === 'nl' 
        ? `Deze korte maar verhelderende cursus biedt studenten de mogelijkheid om hun zelfbewustzijn te vergroten. Wie wil er niet studeren of werken op een plek die voldoening en tevredenheid biedt? Door te werken met een methode voor motivatieanalyse, komen studenten meer te weten over hun intrinsieke motivatie.`
        : `This short but clarifying course offers students an opportunity to increase their self-awareness. Who doesn't want to study or work in a place that offers fulfillment and satisfaction? Working with a method for motivational analysis, students find out more about their intrinsic motivation.`,
      date: new Date('2024-04-15'),
      location: 'Wageningen University',
      image: '/images/wur-logo.png',
      type: 'course',
      credits: '1 ECTS',
      restrictions: language === 'nl' ? 'Alleen voor WUR studenten' : 'WUR students only'
    },
    {
      id: 2,
      title: language === 'nl' ? 'Workshop Carrière Ontwikkeling' : 'Career Development Workshop',
      description: language === 'nl'
        ? `Een interactieve workshop gericht op het ontwikkelen van je professionele loopbaan. Ontdek je sterke punten, leer je doelen te stellen en creëer een actieplan voor je carrière. Deze workshop combineert theorie met praktische oefeningen.`
        : `An interactive workshop focused on developing your professional career. Discover your strengths, learn to set goals, and create an action plan for your career. This workshop combines theory with practical exercises.`,
      date: new Date('2024-05-20'),
      location: language === 'nl' ? 'Online via Zoom' : 'Online via Zoom',
      image: '/images/career-development.jpg',
      type: 'workshop',
      duration: language === 'nl' ? '3 uur' : '3 hours'
    }
  ];

  return (
    <Box sx={{ py: 8, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Typography
          component="h1"
          sx={{
            fontSize: { xs: '2.5rem', md: '3.5rem' },
            fontWeight: 600,
            color: 'primary.main',
            mb: 2,
            fontFamily: theme.typography.h1.fontFamily
          }}
        >
          {language === 'nl' ? 'Evenementen' : 'Events'}
        </Typography>
        
        <Typography
          variant="subtitle1"
          sx={{
            fontSize: '1.2rem',
            color: 'text.secondary',
            mb: 6,
            maxWidth: 800
          }}
        >
          {language === 'nl' 
            ? 'Ontdek mijn aankomende evenementen en cursussen om je professionele ontwikkeling te versterken'
            : 'Discover my upcoming events and courses to enhance your professional development'}
        </Typography>

        <Grid container spacing={4}>
          {events.map((event) => (
            <Grid item xs={12} md={6} key={event.id}>
              <Card 
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  transition: 'transform 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)'
                  }
                }}
              >
                <CardMedia
                  component="img"
                  height="240"
                  image={event.image}
                  alt={event.title}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (event.type === 'course') {
                      target.src = 'https://www.wur.nl/upload_mm/7/b/6/7b6a66c9-8fed-4c50-8588-5c2ca82e94d4_WUR_RGB.png';
                    } else {
                      target.src = '/logo_sterkaanhetwerk.jpg';
                    }
                  }}
                  sx={{ 
                    objectFit: event.type === 'course' ? 'contain' : 'cover',
                    bgcolor: 'background.paper',
                    p: event.type === 'course' ? 4 : 0
                  }}
                />
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip 
                      label={event.type.toUpperCase()}
                      size="small"
                      icon={event.type === 'course' ? <SchoolIcon /> : undefined}
                      sx={{ 
                        bgcolor: event.type === 'course' ? 'primary.main' : 'secondary.main',
                        color: 'white',
                        fontWeight: 500
                      }}
                    />
                    {event.restrictions && (
                      <Chip 
                        label={event.restrictions}
                        size="small"
                        sx={{ 
                          bgcolor: 'error.main',
                          color: 'white',
                          fontWeight: 500
                        }}
                      />
                    )}
                  </Stack>

                  <Typography variant="h5" component="h2" sx={{ mb: 2, fontWeight: 600 }}>
                    {event.title}
                  </Typography>

                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    {event.description}
                  </Typography>

                  <Stack spacing={2}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarTodayIcon sx={{ color: 'primary.main', fontSize: '1.2rem' }} />
                      <Typography variant="body2">
                        {event.date.toLocaleDateString(language === 'nl' ? 'nl-NL' : 'en-US', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LocationOnIcon sx={{ color: 'primary.main', fontSize: '1.2rem' }} />
                      <Typography variant="body2">{event.location}</Typography>
                    </Box>

                    {event.credits && (
                      <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
                        {event.credits}
                      </Typography>
                    )}
                    {event.duration && (
                      <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
                        {event.duration}
                      </Typography>
                    )}
                  </Stack>

                  <Button
                    variant="contained"
                    component={RouterLink}
                    to="/contact"
                    sx={{
                      mt: 3,
                      bgcolor: theme.palette.primary.main,
                      color: 'white',
                      borderRadius: '8px',
                      textTransform: 'none',
                      '&:hover': {
                        bgcolor: theme.palette.primary.dark
                      }
                    }}
                  >
                    {language === 'nl' ? 'Aanmelden' : 'Register'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Events; 