import React from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Box, 
  Button, 
  Paper,
  Avatar,
  alpha,
  useTheme
} from '@mui/material';
import { 
  Person as PersonIcon, 
  Group as GroupIcon, 
  Event as EventIcon,
  School as SchoolIcon,
  Groups as GroupsIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

interface ServiceItem {
  title: string;
  summary: string;
  image: string;
  icon: React.ReactNode;
  path: string;
}

const StyledServiceCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  marginBottom: theme.spacing(5),
  boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 6px 30px rgba(0,0,0,0.08)',
  },
  [theme.breakpoints.up('md')]: {
    flexDirection: 'row',
  },
}));

const ServiceIconBox = styled(Box)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  backgroundColor: theme.palette.primary.main,
  [theme.breakpoints.up('md')]: {
    width: '30%',
  },
}));

const ServiceAvatar = styled(Avatar)(({ theme }) => ({
  width: 100,
  height: 100,
  marginBottom: theme.spacing(2.5),
  backgroundColor: alpha('#ffffff', 0.15),
  '& .MuiSvgIcon-root': {
    fontSize: 50,
  },
}));

const services: ServiceItem[] = [
  {
    title: "Individuele Coaching",
    summary: "Persoonlijke begeleiding om jouw unieke talenten te ontdekken en maximaal te benutten in je loopbaan.",
    image: "/images/individual-coaching.jpg",
    icon: <PersonIcon fontSize="large" />,
    path: "/diensten/individuele-coaching"
  },
  {
    title: "Groepstrainingen",
    summary: "Interactieve sessies voor groepen om specifieke vaardigheden te ontwikkelen.",
    image: "/images/services/masterclass.jpg",
    icon: <GroupsIcon />,
    path: "/diensten/groepstrainingen"
  },
  {
    title: "Workshops",
    summary: "Inspirerende bijeenkomsten voor persoonlijke en professionele groei.",
    image: "/images/workshops.jpg",
    icon: <EventIcon fontSize="large" />,
    path: "/diensten/workshops"
  },
  {
    title: "Lesgeven & Public Speaking",
    summary: "Professionele kennisoverdracht en inspirerende presentaties voor diverse doelgroepen.",
    image: "/images/teaching.jpg",
    icon: <SchoolIcon fontSize="large" />,
    path: "/diensten/lesgeven"
  }
];

const ServiceCard = ({ service }: { service: ServiceItem }) => {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const getTranslatedTitle = (title: string) => {
    if (language === 'nl') return title;
    
    switch (title) {
      case "Individuele Coaching": return "Individual Coaching";
      case "Groepstrainingen": return "Group Training";
      case "Workshops": return "Workshops";
      case "Lesgeven & Public Speaking": return "Teaching & Public Speaking";
      default: return title;
    }
  };

  const getTranslatedSummary = (title: string, summary: string) => {
    if (language === 'nl') return summary;
    
    switch (title) {
      case "Individuele Coaching": 
        return "Personal guidance to discover your unique talents and make the most of them in your career.";
      case "Groepstrainingen": 
        return "Interactive sessions for groups to develop specific skills.";
      case "Workshops": 
        return "Inspiring, compact sessions with directly applicable knowledge and skills for your professional development.";
      case "Lesgeven & Public Speaking": 
        return "Professional knowledge transfer and inspiring presentations for various target groups.";
      default: return summary;
    }
  };

  return (
    <StyledServiceCard>
      <ServiceIconBox>
        <ServiceAvatar>
          {service.icon}
        </ServiceAvatar>
        <Typography variant="h4" component="div" align="center" gutterBottom sx={{ fontWeight: 500 }}>
          {getTranslatedTitle(service.title)}
        </Typography>
      </ServiceIconBox>
      
      <Box sx={{ 
        flexGrow: 1, 
        display: 'flex', 
        flexDirection: 'column',
        width: { md: '70%' },
      }}>
        <CardContent sx={{ p: { xs: 3, md: 4 }, flexGrow: 1 }}>
          <Typography variant="body1" paragraph sx={{ 
            fontWeight: 500, 
            fontSize: '1.1rem',
            color: 'text.primary', 
            mb: 3,
            lineHeight: 1.5
          }}>
            {getTranslatedSummary(service.title, service.summary)}
          </Typography>
           
          <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', mt: 2 }}>
            <Button 
              variant="contained" 
              color="primary"
              onClick={() => navigate(service.path)}
              sx={{ mr: 2 }}
            >
              {language === 'nl' ? 'Meer informatie' : 'More information'}
            </Button>
          </Box>
        </CardContent>
      </Box>
    </StyledServiceCard>
  );
};

const Diensten = () => {
  const { language } = useLanguage();
  
  return (
    <>
      {/* Header Section */}
      <Box sx={{ 
        bgcolor: 'primary.main', 
        py: { xs: 6, md: 10 }, 
        mb: { xs: 6, md: 8 }, 
        color: 'white',
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2))',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 800, mx: 'auto', textAlign: 'center' }}>
            <Typography variant="h1" gutterBottom sx={{ 
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 500,
              mb: 2
            }}>
              {translations[language].diensten.title}
            </Typography>
            <Typography variant="h2" sx={{ 
              fontSize: { xs: '1.2rem', md: '1.5rem' },
              fontWeight: 400,
              opacity: 0.9,
              maxWidth: 600,
              mx: 'auto'
            }}>
              {translations[language].diensten.subtitle}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Services Section */}
      <Container maxWidth="lg" sx={{ mb: { xs: 8, md: 10 } }}>
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography 
            variant="h6" 
            component="p" 
            sx={{ 
              color: 'secondary.main', 
              fontWeight: 500, 
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontSize: '0.85rem',
              mb: 1
            }}
          >
            {translations[language].diensten.expertiseLabel}
          </Typography>
          <Typography 
            variant="h3" 
            sx={{ 
              mb: 3, 
              fontWeight: 500, 
              fontSize: { xs: '2rem', md: '2.5rem' },
              color: 'primary.main' 
            }}
          >
            {translations[language].diensten.servicesTitle}
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 700, mx: 'auto', color: 'text.secondary' }}>
            {translations[language].diensten.servicesDescription}
          </Typography>
        </Box>
        
        <Box>
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </Box>
      </Container>

      {/* Contact Section */}
      <Box sx={{ 
        py: 8, 
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider'
      }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
            <Typography variant="h3" gutterBottom>
              {translations[language].diensten.cta.title}
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
              {translations[language].diensten.cta.description}
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Button 
                variant="contained" 
                color="primary"
                component={RouterLink}
                to="/contact"
                size="large"
              >
                {translations[language].diensten.cta.contactButton}
              </Button>
              <Button 
                variant="outlined" 
                color="primary"
                component={RouterLink}
                to="/afspraak"
                size="large"
              >
                {translations[language].diensten.cta.scheduleButton}
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default Diensten; 