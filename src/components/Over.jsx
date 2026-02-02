import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from './PageHeader';
import { Box, Container, Grid, Typography, Paper, Button } from '@mui/material';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const Over = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [isVisionExpanded, setIsVisionExpanded] = useState(false);

  const visionTextStyle = {
    overflow: 'hidden',
    position: 'relative',
    transition: 'max-height 0.5s ease-in-out',
    maxHeight: isVisionExpanded ? '1000px' : '120px',
    '&::after': isVisionExpanded ? {} : {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '40px',
      background: 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 1))',
      pointerEvents: 'none',
    },
  };

  return (
    <div className="over-page">
      <PageHeader 
        title="Over Sterk aan het Werk" 
        subtitle="Ontdek wie ik ben en hoe ik jou kan helpen"
      />

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box
              component="img"
              src="/Hanneke_van_Keulen.png"
              alt="Hanneke van Keulen"
              sx={{
                width: '100%',
                height: 'auto',
                borderRadius: 2,
                boxShadow: 3,
              }}
            />
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h4" gutterBottom sx={{ color: 'primary.main', fontWeight: 500 }}>
              Over mij
            </Typography>
            <Typography variant="body1" paragraph sx={{ mb: 2 }}>
              {t.over.intro.paragraph1}
            </Typography>
            <Typography variant="body1" paragraph sx={{ mb: 2 }}>
              {t.over.intro.paragraph2}
            </Typography>
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ bgcolor: 'background.default', py: { xs: 4, md: 6 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="stretch">
            <Grid item xs={12} md={6}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  height: '100%',
                  borderRadius: 2,
                  bgcolor: 'background.paper',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', fontWeight: 500 }}>
                  {t.over.mission.title}
                </Typography>
                <Typography variant="body1" sx={{ flexGrow: 1 }}>
                  {t.over.mission.description}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  height: '100%',
                  borderRadius: 2,
                  bgcolor: 'background.paper',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                }}
              >
                <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', fontWeight: 500 }}>
                  {t.over.vision.title}
                </Typography>
                <Box sx={{ ...visionTextStyle, flexGrow: 1, mb: 6 }}>
                  <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                    {t.over.vision.description}
                  </Typography>
                </Box>
                <Button 
                  onClick={() => setIsVisionExpanded(!isVisionExpanded)}
                  variant="text"
                  sx={{ 
                    mt: 1, 
                    alignSelf: 'flex-start',
                    position: 'absolute',
                    bottom: '16px',
                    left: '24px',
                  }}
                >
                  {isVisionExpanded ? t.over.vision.readLess : t.over.vision.readMore}
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </div>
  );
};

export default Over; 