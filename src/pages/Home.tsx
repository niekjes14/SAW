import React, { useState } from 'react';
import { Box, Container, Typography, Button, Card, CardContent, useTheme, Paper, IconButton, Collapse } from '@mui/material';
import Grid from '@mui/material/Grid';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { CheckCircleOutline, ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

type Testimonial = {
  name: string;
  shortQuote: string;
  longQuote: string;
  role: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Yueran Z.",
    shortQuote: "Met Hanneke's hulp ben ik niet langer bang voor mijn carrière na mijn afstuderen.",
    longQuote: "Hanneke was mijn docent voor de Career Development module aan de WUR. Ze is een van de meest enthousiaste instructeurs die ik ooit heb ontmoet. Ze is gepassioneerd over het helpen van studenten bij het ontwikkelen van hun persoonlijke en professionele pad. Van Hanneke heb ik verschillende strategieën geleerd voor mijn carrière-ontwikkeling, zoals hoe ik mezelf kan presenteren op mijn CV, hoe ik STAR kan gebruiken om mijn prestaties te beschrijven in mijn motivatiebrief, en hoe ik mijn LinkedIn-pagina kan ontwikkelen. Belangrijker nog, Hanneke heeft mij en andere studenten geholpen om meer vertrouwen te krijgen in onszelf en onze toekomst. Met haar hulp ben ik niet bang om mijn carrière na mijn afstuderen tegemoet te zien. Ik beveel Hanneke aan iedereen aan die persoonlijk of professioneel advies nodig heeft. Je zult meer leren dan je verwacht!",
    role: "Master Student WUR"
  },
  {
    name: "Tevreden Cliënt",
    shortQuote: "Hanneke's enthousiasme en energie maakten het een zeer prettige en goede cursus.",
    longQuote: "Allereerst wil ik Hanneke bedanken voor het ontwerpen en uitvoeren van deze module. Het was geweldig om haar als mentor te hebben en haar enthousiasme en energie maakten het een zeer prettige en goede cursus. Ik ben erg blij met deze module en de manier waarop Hanneke dit met ons heeft verkend. Hartelijk dank!",
    role: "Cursist"
  }
];

interface ExpandableTestimonialProps {
  testimonial: Testimonial;
}

const ExpandableTestimonial: React.FC<ExpandableTestimonialProps> = ({ testimonial }) => {
  const [expanded, setExpanded] = useState(false);
  const { language } = useLanguage();
  
  // Translations for testimonials
  const translatedTestimonials: {
    nl: Record<string, { shortQuote: string; longQuote: string; role: string }>;
    en: Record<string, { shortQuote: string; longQuote: string; role: string }>;
  } = {
    nl: {
      "Yueran Z.": {
        shortQuote: "Met Hanneke's hulp ben ik niet langer bang voor mijn carrière na mijn afstuderen.",
        longQuote: "Hanneke was mijn docent voor de Career Development module aan de WUR. Ze is een van de meest enthousiaste instructeurs die ik ooit heb ontmoet. Ze is gepassioneerd over het helpen van studenten bij het ontwikkelen van hun persoonlijke en professionele pad. Van Hanneke heb ik verschillende strategieën geleerd voor mijn carrière-ontwikkeling, zoals hoe ik mezelf kan presenteren op mijn CV, hoe ik STAR kan gebruiken om mijn prestaties te beschrijven in mijn motivatiebrief, en hoe ik mijn LinkedIn-pagina kan ontwikkelen. Belangrijker nog, Hanneke heeft mij en andere studenten geholpen om meer vertrouwen te krijgen in onszelf en onze toekomst. Met haar hulp ben ik niet bang om mijn carrière na mijn afstuderen tegemoet te zien. Ik beveel Hanneke aan iedereen aan die persoonlijk of professioneel advies nodig heeft. Je zult meer leren dan je verwacht!",
        role: "Master Student WUR"
      },
      "Tevreden Cliënt": {
        shortQuote: "Hanneke's enthousiasme en energie maakten het een zeer prettige en goede cursus.",
        longQuote: "Allereerst wil ik Hanneke bedanken voor het ontwerpen en uitvoeren van deze module. Het was geweldig om haar als mentor te hebben en haar enthousiasme en energie maakten het een zeer prettige en goede cursus. Ik ben erg blij met deze module en de manier waarop Hanneke dit met ons heeft verkend. Hartelijk dank!",
        role: "Cursist"
      }
    },
    en: {
      "Yueran Z.": {
        shortQuote: "With Hanneke's help, I'm no longer afraid of my career after graduation.",
        longQuote: "Hanneke was my instructor for the Career Development module at WUR. She is one of the most enthusiastic instructors I have ever met. She is passionate about helping students develop their personal and professional path. From Hanneke, I learned various strategies for my career development, such as how to present myself on my CV, how to use STAR to describe my achievements in my cover letter, and how to develop my LinkedIn page. More importantly, Hanneke has helped me and other students gain more confidence in ourselves and our future. With her help, I am not afraid to face my career after graduation. I recommend Hanneke to anyone who needs personal or professional advice. You will learn more than you expect!",
        role: "Master Student WUR"
      },
      "Tevreden Cliënt": {
        shortQuote: "Hanneke's enthusiasm and energy made it a very pleasant and good course.",
        longQuote: "First of all, I want to thank Hanneke for designing and implementing this module. It was great to have her as a mentor and her enthusiasm and energy made it a very pleasant and good course. I am very happy with this module and the way Hanneke explored this with us. Thank you very much!",
        role: "Student"
      }
    }
  };

  // Get the correct testimonial based on language
  const getTranslatedTestimonial = () => {
    if (language === 'nl') {
      return {
        quote: expanded ? testimonial.longQuote : testimonial.shortQuote,
        role: testimonial.role
      };
    }
    
    const translationKey = testimonial.name;
    if (translationKey in translatedTestimonials.en) {
      const translatedData = translatedTestimonials.en[translationKey];
      return {
        quote: expanded ? translatedData.longQuote : translatedData.shortQuote,
        role: translatedData.role
      };
    }
    
    // Fallback to original if no translation found
    return {
      quote: expanded ? testimonial.longQuote : testimonial.shortQuote,
      role: testimonial.role
    };
  };
  
  const translatedContent = getTranslatedTestimonial();

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
          "{translatedContent.quote}"
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {testimonial.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {translatedContent.role}
            </Typography>
          </Box>
          <IconButton 
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-label={language === 'nl' ? "toon meer" : "show more"}
            sx={{ 
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s'
            }}
          >
            <ExpandMoreIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { language } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <Box 
        sx={{ 
          bgcolor: 'background.default',
          py: { xs: 8, md: 12 },
          mb: 10
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ maxWidth: 600 }}>
                <Typography
                  component="h1"
                  sx={{
                    fontFamily: theme.typography.h1.fontFamily,
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    lineHeight: 1.2,
                    fontWeight: 500,
                    mb: 3,
                    color: 'primary.main'
                  }}
                >
                  {translations[language].home.welcome}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontSize: '1.4rem',
                    mb: 4,
                    color: 'text.secondary',
                    fontFamily: theme.typography.subtitle1.fontFamily,
                    fontStyle: 'italic'
                  }}
                >
                  {translations[language].home.subtitle}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    mb: 4,
                    fontSize: '1.1rem',
                    color: 'text.secondary'
                  }}
                >
                  {language === 'nl' 
                    ? 'Bij Sterk aan het Werk begeleid ik je in het ontdekken van jouw volledige potentieel en het zetten van de volgende stap in je carrière. Met coaching en trainingen op maat versterk je jouw professionele ontwikkeling op een manier die echt bij jou past.'
                    : 'At Sterk aan het Werk, I guide you in discovering your full potential and taking the next step in your career. With customized coaching and training, you strengthen your professional development in a way that truly suits you.'}
                </Typography>
                
                {/* Buttons */}
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="contained"
                    onClick={() => navigate('/contact')}
                    sx={{
                      bgcolor: 'secondary.main',
                      py: 1.5,
                      px: 3,
                      fontWeight: 500,
                      borderRadius: 2,
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'secondary.dark'
                      }
                    }}
                  >
                    {language === 'nl' ? 'Plan een gesprek' : 'Schedule a call'}
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => navigate('/diensten')}
                    sx={{
                      py: 1.5,
                      px: 3,
                      fontWeight: 500,
                      borderRadius: 2,
                      borderColor: 'white',
                      color: 'primary.main',
                      bgcolor: 'white',
                      '&:hover': {
                        borderColor: 'white',
                        bgcolor: 'rgba(255, 255, 255, 0.9)'
                      }
                    }}
                  >
                    {language === 'nl' ? 'Mijn Diensten' : 'My Services'}
                  </Button>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ 
                borderRadius: 0,
                p: 1,
                border: '1px solid rgba(0,0,0,0.08)',
                overflow: 'hidden',
                height: '400px',
                display: 'flex',
                alignItems: 'center'
              }}>
                <Box
                  component="img"
                  src="/Image001.jpg"
                  alt="Individuele Coaching"
                  sx={{
                    width: '100%',
                    height: '100%',
                    display: 'block',
                    objectFit: 'cover'
                  }}
                />
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Feature Section */}
      <Paper elevation={0} sx={{ 
        py: 8, 
        borderTop: '1px solid rgba(0,0,0,0.08)',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        mb: 10,
        backgroundColor: 'background.default'
      }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              textAlign: 'center',
              maxWidth: 800,
              mx: 'auto',
              mb: 8
            }}
          >
            <Typography
              variant="h6"
              component="p"
              sx={{
                fontFamily: theme.typography.h6.fontFamily,
                textTransform: 'uppercase',
                letterSpacing: '2px',
                fontWeight: 500,
                color: 'primary.main',
                mb: 2
              }}
            >
              {language === 'nl' ? 'Waarom kiezen voor Sterk aan het Werk' : 'Why choose Sterk aan het Werk'}
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: theme.typography.h2.fontFamily,
                fontWeight: 500,
                mb: 3
              }}
            >
              {language === 'nl' ? 'Ontdek wat ik voor je kan betekenen' : 'Discover what I can do for you'}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                fontSize: '1.1rem'
              }}
            >
              {language === 'nl' 
                ? 'Ik bied persoonlijke begeleiding die volledig is afgestemd op jouw unieke situatie en ambities, zodat jij de regie kunt nemen over je eigen loopbaan.'
                : 'I offer personal guidance that is completely tailored to your unique situation and ambitions, allowing you to take control of your own career.'}
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                title: translations[language].home.features.personalApproach.title,
                description: translations[language].home.features.personalApproach.description,
                icon: 'personal-approach.jpg'
              },
              {
                title: translations[language].home.features.expertise.title,
                description: translations[language].home.features.expertise.description,
                icon: 'expertise.jpg'
              },
              {
                title: translations[language].home.features.results.title,
                description: translations[language].home.features.results.description,
                icon: 'results.jpg'
              }
            ].map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card 
                  elevation={0} 
                  sx={{ 
                    height: '100%', 
                    bgcolor: 'white',
                    border: '1px solid rgba(0,0,0,0.08)',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2
                      }}
                    >
                      <CheckCircleOutline sx={{ color: 'secondary.main', mr: 1.5 }} />
                      <Typography
                        variant="h5"
                        component="h3"
                        sx={{
                          fontFamily: theme.typography.h5.fontFamily,
                          fontWeight: 500,
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          fontSize: '0.9rem',
                          textAlign: 'center'
                        }}
                      >
                        {feature.title}
                      </Typography>
                    </Box>
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                      sx={{ textAlign: 'center' }}
                    >
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Paper>

      {/* Services Section */}
      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <Typography 
          variant="h2" 
          align="center" 
          sx={{ 
            mb: 6,
            fontFamily: theme.typography.h2.fontFamily
          }}
        >
          {language === 'nl' ? 'Mijn Diensten' : 'My Services'}
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card 
              sx={{ 
                height: '100%',
                border: '1px solid rgba(0,0,0,0.08)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)'
                }
              }}
              elevation={0}
            >
              <Box 
                sx={{ 
                  height: 200, 
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'background.default'
                }}
              >
                <Typography variant="h4" align="center" color="primary.main" sx={{ fontFamily: theme.typography.h4.fontFamily }}>
                  {language === 'nl' ? 'Individuele Coaching' : 'Individual Coaching'}
                </Typography>
              </Box>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body1" paragraph>
                  {language === 'nl' 
                    ? 'Persoonlijke begeleiding op maat om jouw carrièredoelen te bereiken.'
                    : 'Personalized guidance to achieve your career goals.'}
                </Typography>
                <Button 
                  component={Link} 
                  to="/diensten/individuele-coaching" 
                  variant="outlined"
                  color="primary"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  {language === 'nl' ? 'Lees meer' : 'Read more'}
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card 
              sx={{ 
                height: '100%',
                border: '1px solid rgba(0,0,0,0.08)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)'
                }
              }}
              elevation={0}
            >
              <Box 
                sx={{ 
                  height: 200, 
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'background.default'
                }}
              >
                <Typography variant="h4" align="center" color="primary.main" sx={{ fontFamily: theme.typography.h4.fontFamily }}>
                  {language === 'nl' ? 'Workshops' : 'Workshops'}
                </Typography>
              </Box>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body1" paragraph>
                  {language === 'nl'
                    ? 'Inspirerende bijeenkomsten voor persoonlijke en professionele groei.'
                    : 'Inspiring sessions for personal and professional growth.'}
                </Typography>
                <Button 
                  component={Link} 
                  to="/diensten/workshops" 
                  variant="outlined"
                  color="primary"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  {language === 'nl' ? 'Lees meer' : 'Read more'}
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card 
              sx={{ 
                height: '100%',
                border: '1px solid rgba(0,0,0,0.08)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)'
                }
              }}
              elevation={0}
            >
              <Box 
                sx={{ 
                  height: 200, 
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'background.default'
                }}
              >
                <Typography variant="h4" align="center" color="primary.main" sx={{ fontFamily: theme.typography.h4.fontFamily }}>
                  {language === 'nl' ? 'Lesgeven & Public Speaking' : 'Teaching & Public Speaking'}
                </Typography>
              </Box>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body1" paragraph>
                  {language === 'nl'
                    ? 'Inspirerende kennisoverdracht voor diverse doelgroepen.'
                    : 'Inspiring knowledge transfer for various target groups.'}
                </Typography>
                <Button 
                  component={Link} 
                  to="/diensten/lesgeven" 
                  variant="outlined"
                  color="primary"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  {language === 'nl' ? 'Lees meer' : 'Read more'}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Testimonials Section */}
      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" sx={{ mb: 6, fontFamily: theme.typography.h2.fontFamily }}>
            {translations[language].home.testimonials.title}
          </Typography>
          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={6} key={index}>
                <ExpandableTestimonial testimonial={testimonial} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 10,
          textAlign: 'center',
          backgroundColor: 'primary.main',
          color: 'white'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h2" gutterBottom>
            {translations[language].home.cta.title}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 5,
              fontSize: '1.1rem',
              maxWidth: '700px',
              mx: 'auto'
            }}
          >
            {translations[language].home.cta.subtitle}
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={() => navigate('/contact')}
            sx={{
              px: 4,
              py: 1.5,
              fontWeight: 500,
              letterSpacing: '1px'
            }}
          >
            {translations[language].home.cta.button}
          </Button>
        </Container>
      </Box>
    </>
  );
};

export default Home; 