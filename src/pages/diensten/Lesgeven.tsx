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

const Lesgeven = () => {
  const navigate = useNavigate();

  const features = [
    "Hoger onderwijs",
    "Professionele trainingen",
    "Keynote speeches",
    "Workshop begeleiding",
    "Mentorschap",
    "Gastcolleges",
    "Seminars",
    "Webinars",
    "Online onderwijs",
    "Corporate training"
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Paper elevation={0} sx={{ p: { xs: 3, md: 6 }, mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ mb: 4 }}>
          Lesgeven & Public Speaking
        </Typography>
        
        <Typography variant="h5" color="primary" gutterBottom sx={{ mb: 4 }}>
          Professionele kennisoverdracht en inspirerende presentaties voor diverse doelgroepen.
        </Typography>

        <Typography variant="body1" paragraph sx={{ mb: 4, fontSize: '1.1rem', lineHeight: 1.7 }}>
          Met jarenlange ervaring in het onderwijs en als spreker bied ik boeiende lezingen en colleges 
          die theorie en praktijk verbinden. Als universitair opgeleide spreker en trainer ben ik gespecialiseerd in het 
          verzorgen van academisch onderwijs. Mijn ervaring omvat het geven van vakken en trainingen aan 
          onder andere Wageningen University & Research en de Universiteit Utrecht. Mijn aanpak combineert 
          academische diepgang met praktische toepasbaarheid, waardoor studenten en professionals direct 
          kunnen profiteren van de opgedane kennis.
        </Typography>

        <Box sx={{ mb: 6 }}>
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', mb: 2 }}>
            Wat ik bied:
          </Typography>
          <Grid container spacing={2}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckIcon sx={{ color: 'primary.main', mr: 1 }} />
                  <Typography variant="body1">{feature}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ mb: 6, p: 3, bgcolor: 'rgba(139, 125, 107, 0.08)', borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Academische Expertise
          </Typography>
          <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
            Als universitair opgeleide spreker en trainer heb ik ruime ervaring met het werken met studenten en in academische omgevingen. 
            Mijn expertise omvat het ontwikkelen en verzorgen van:
          </Typography>
          <Box component="ul" sx={{ pl: 2, mb: 3 }}>
            <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
              • Universitaire vakken en cursussen
            </Typography>
            <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
              • Academische vaardigheidstrainingen
            </Typography>
            <Typography component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
              • Gastcolleges en workshops
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
            Tarief
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
            Op aanvraag beschikbaar
          </Typography>
        </Box>

        <Divider sx={{ my: 6 }} />

        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Interesse in een lezing of college?
          </Typography>
          <Typography variant="body1" paragraph sx={{ mb: 4, maxWidth: '600px', mx: 'auto' }}>
            Neem contact op voor meer informatie over beschikbare lezingen en colleges, 
            of voor een op maat gemaakt programma voor jouw organisatie of onderwijsinstelling.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={() => navigate('/contact')}
            sx={{ px: 4, py: 1.5 }}
          >
            Plan een gesprek
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Lesgeven; 