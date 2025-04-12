import React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  Paper,
  Grid,
  Chip,
  Divider,
  alpha
} from '@mui/material';
import { Check as CheckIcon } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../translations';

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

const IndividueleCoaching = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const content = translations[language].individueleCoaching;

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Paper elevation={0} sx={{ p: { xs: 3, md: 6 }, mb: 6 }}>
        {/* Header Section */}
        <Typography variant="h1" gutterBottom sx={{ 
          fontSize: { xs: '2rem', md: '2.75rem' },
          fontWeight: 500,
          color: 'text.primary',
          fontFamily: "'Cormorant Garamond', serif",
          mb: 3
        }}>
          {content.title}
        </Typography>
        <Typography variant="h2" sx={{ 
          fontSize: { xs: '1rem', md: '1.25rem' },
          color: '#8B7D6B',
          fontWeight: 400,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          mb: 4
        }}>
          {content.subtitle}
        </Typography>
        <Typography variant="body1" sx={{ 
          fontSize: '1rem',
          lineHeight: 1.7,
          color: 'text.secondary',
          maxWidth: '100%',
          mb: 6
        }}>
          {content.description}
        </Typography>

        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
            {content.about.title}
          </Typography>
          <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
            {content.about.paragraph1}
          </Typography>
          <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
            {content.about.paragraph2}
          </Typography>
          <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
            {content.about.paragraph3}
          </Typography>
        </Box>

        <Box sx={{ 
          p: { xs: 3, md: 4 }, 
          bgcolor: alpha('#F5F5F5', 0.5),
          mb: 6,
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: 2
        }}>
          <Typography variant="h5" gutterBottom sx={{ 
            color: 'primary.main', 
            mb: 3, 
            textAlign: 'center' 
          }}>
            {content.cta.title}
          </Typography>
          
          <Typography variant="body1" paragraph sx={{ 
            mb: 3,
            fontSize: '1.1rem',
            lineHeight: 1.7,
            color: 'text.secondary',
            textAlign: 'center'
          }}>
            {content.cta.description}
          </Typography>
          
          <Box sx={{ 
            bgcolor: alpha('#fff', 0.8),
            p: 3,
            borderRadius: 2,
            border: '1px solid rgba(0,0,0,0.05)',
            mb: 4
          }}>
            <Typography variant="body1" paragraph sx={{ 
              mb: 2,
              fontSize: '1rem',
              lineHeight: 1.6,
              textAlign: 'center'
            }}>
              {content.cta.info1}
            </Typography>
            <Typography variant="body1" sx={{ 
              fontSize: '1rem',
              lineHeight: 1.6,
              textAlign: 'center'
            }}>
              {content.cta.info2}
            </Typography>
          </Box>

          <Box sx={{ 
            display: 'flex',
            justifyContent: 'center'
          }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => navigate('/contact')}
              sx={{ px: 4, py: 1.5 }}
            >
              Maak een afspraak
            </Button>
          </Box>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ 
              p: { xs: 3, md: 4 }, 
              height: '100%', 
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: 2,
              '&:hover': {
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
              }
            }}>
              <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', mb: 3, textAlign: 'center' }}>
                {content.pricing.singleSessions.title}
              </Typography>
              <Box component="ul" sx={{ pl: 2, mb: 3, flexGrow: 1 }}>
                {content.pricing.singleSessions.items.map((item, index) => (
                  <Typography key={index} component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    • {item}
                  </Typography>
                ))}
              </Box>
              <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600, textAlign: 'center', mt: 'auto', mb: 3 }}>
                {content.pricing.singleSessions.price}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button 
                  variant="contained" 
                  size="large" 
                  onClick={() => navigate('/contact')}
                  sx={{ 
                    bgcolor: 'secondary.main',
                    borderRadius: '28px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                    py: 1.5,
                    px: 4,
                    fontSize: '1rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    '&:hover': {
                      bgcolor: 'secondary.dark',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  Maak een afspraak
                </Button>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ 
              p: { xs: 3, md: 4 }, 
              height: '100%', 
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: 2,
              '&:hover': {
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
              }
            }}>
              <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', mb: 3, textAlign: 'center' }}>
                {content.pricing.package.title}
              </Typography>
              <Box component="ul" sx={{ pl: 2, mb: 3, flexGrow: 1 }}>
                {content.pricing.package.items.map((item, index) => (
                  <Typography key={index} component="li" sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    • {item}
                  </Typography>
                ))}
              </Box>
              <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600, textAlign: 'center', mt: 'auto', mb: 3 }}>
                {content.pricing.package.price}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button 
                  variant="contained" 
                  size="large" 
                  onClick={() => navigate('/contact')}
                  sx={{ 
                    bgcolor: 'secondary.main',
                    borderRadius: '28px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                    py: 1.5,
                    px: 4,
                    fontSize: '1rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    '&:hover': {
                      bgcolor: 'secondary.dark',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  Maak een afspraak
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default IndividueleCoaching; 