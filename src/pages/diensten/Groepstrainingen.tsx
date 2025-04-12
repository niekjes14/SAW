import React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  Paper,
  Grid,
  Chip,
  Divider
} from '@mui/material';
import { Check as CheckIcon } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const FeatureChip = styled(Chip)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  marginRight: theme.spacing(1),
  borderRadius: '16px',
  borderColor: theme.palette.primary.main,
  '& .MuiChip-icon': {
    color: theme.palette.primary.main,
  },
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: theme.palette.primary.light,
    transform: 'translateY(-2px)',
  }
}));

const Groepstrainingen = () => {
  const navigate = useNavigate();

  const features = [
    "Effectieve communicatie",
    "Persoonlijk leiderschap",
    "Conflicthantering",
    "Presentatie & overtuigingskracht",
    "Professionele grenzen stellen",
    "Team dynamiek",
    "Feedback geven & ontvangen",
    "Timemanagement",
    "Stress management",
    "Netwerken & profileren"
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Paper elevation={0} sx={{ p: { xs: 3, md: 6 }, mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ mb: 4 }}>
          Groepstrainingen
        </Typography>
        
        <Typography variant="h5" color="primary" gutterBottom sx={{ mb: 4 }}>
          Interactieve leersessies gericht op professionele vaardigheden die direct toepasbaar zijn in je werk.
        </Typography>

        <Typography variant="body1" paragraph sx={{ mb: 4, fontSize: '1.1rem', lineHeight: 1.7 }}>
          Mijn groepstrainingen combineren theoretische kennis met praktische oefeningen in een dynamische setting. 
          Deelnemers leren niet alleen van mij, maar ook van elkaars ervaringen en inzichten, wat zorgt voor een 
          rijke leeromgeving. Door de interactieve aanpak en de uitwisseling van ervaringen ontstaan er waardevolle 
          inzichten die direct toepasbaar zijn in de praktijk.
        </Typography>

        <Box sx={{ mb: 6 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ 
                p: { xs: 3, md: 4 }, 
                height: '100%', 
                border: '1px solid rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
                }
              }}>
                <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', mb: 3, textAlign: 'center' }}>
                  Personal Development Trainingen
                </Typography>
                <Box component="ul" sx={{ pl: 2, mb: 3, flexGrow: 1 }}>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Communicating effectively
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Increasing your productivity
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Mindfulness
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Self-knowledge
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Increasing your confidence
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Finding your passion in life
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ 
                p: { xs: 3, md: 4 }, 
                height: '100%', 
                border: '1px solid rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
                }
              }}>
                <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', mb: 3, textAlign: 'center' }}>
                  Professional/Career Development Trainingen
                </Typography>
                <Box component="ul" sx={{ pl: 2, mb: 3, flexGrow: 1 }}>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    CV of life
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    LinkedIn
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Interview Preparation
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    CV writing
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Motivation letter writing
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Presenting yourselves to others
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Strength finding
                  </Typography>
                  <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                    Work-life balance
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ 
                p: { xs: 3, md: 4 }, 
                height: '100%', 
                border: '1px solid rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
                }
              }}>
                <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', mb: 3, textAlign: 'center' }}>
                  Training op Maat
                </Typography>
                <Box sx={{ pl: 2, mb: 3, flexGrow: 1 }}>
                  <Typography variant="body1" paragraph sx={{ mb: 3 }}>
                    Naast de standaard groepstrainingen is het ook mogelijk om een training op maat te laten ontwikkelen.
                  </Typography>
                  <Box component="ul" sx={{ pl: 2, mb: 3 }}>
                    <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                      <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                      Specifiek afgestemd op jouw team
                    </Typography>
                    <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                      <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                      Onderwerpen in overleg
                    </Typography>
                    <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                      <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                      Aansluitend bij jullie leerdoelen
                    </Typography>
                    <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                      <CheckIcon sx={{ color: 'primary.main', mr: 1, mt: 0.5 }} />
                      Flexibele planning en locatie
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          </Grid>
          <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600, textAlign: 'center', mt: 4 }}>
            Tarief afhankelijk van groepsgrootte en training
          </Typography>
        </Box>

        <Divider sx={{ my: 6 }} />

        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Interesse in een groepstraining?
          </Typography>
          <Typography variant="body1" paragraph sx={{ mb: 4, maxWidth: '600px', mx: 'auto' }}>
            Neem contact op voor meer informatie over beschikbare trainingen en mogelijkheden 
            voor jouw team of organisatie.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => navigate('/contact')}
            sx={{ px: 4, py: 1.5 }}
          >
            Neem contact op
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Groepstrainingen; 