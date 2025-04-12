import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Check as CheckIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext'; // Ensure this path is correct
import { translations } from '../../translations'; // Ensure this path is correct

const Workshops = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const t = translations[language];

  const columnPaperStyle = {
    p: { xs: 3, md: 4 },
    height: '100%',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    bgcolor: 'background.paper'
  };

  const listStyle = { 
    pl: 0,
    mb: 3, 
    flexGrow: 1 
  };

  const listItemStyle = { 
    mb: 1.5, 
    display: 'flex', 
    alignItems: 'flex-start' 
  };

  const checkIconStyle = {
    color: 'primary.main', 
    mr: 1.5, 
    mt: 0.5, 
    fontSize: '1.2rem'
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
      <Grid container spacing={4}>

        {/* Column 1: Personal Development */}
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={columnPaperStyle}>
            <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', mb: 3, textAlign: 'center' }}>
              {t.workshopsPage.column1Title}
            </Typography>
            <List sx={listStyle}>
              {[
                'Effectief communiceren',
                'Verhogen van je productiviteit',
                'Mindfulness',
                'Zelfkennis',
                'Verhogen van je zelfvertrouwen',
                'Je passie in het leven vinden'
              ].map((item, index) => (
                <ListItem key={index} disablePadding sx={listItemStyle}>
                  <ListItemIcon sx={{ minWidth: 'auto' }}>
                    <CheckIcon sx={checkIconStyle} />
                  </ListItemIcon>
                  <ListItemText primary={item} />
                </ListItem>
              ))}
            </List>
            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600, textAlign: 'center', mt: 'auto', mb: 3 }}>
              {t.common.priceOnRequest}
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                onClick={() => navigate('/contact')}
              >
                {t.diensten.cta.contactButton}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Column 2: Professional Development */}
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={columnPaperStyle}>
            <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', mb: 3, textAlign: 'center' }}>
              {t.workshopsPage.column2Title}
            </Typography>
            <List sx={listStyle}>
              {[
                'CV of life',
                'LinkedIn',
                'Interview voorbereiding',
                'CV schrijven',
                'Motivatiebrief schrijven',
                'Jezelf presenteren aan anderen',
                'Kracht vinden',
                'Work-life balans'
              ].map((item, index) => (
                <ListItem key={index} disablePadding sx={listItemStyle}>
                  <ListItemIcon sx={{ minWidth: 'auto' }}>
                    <CheckIcon sx={checkIconStyle} />
                  </ListItemIcon>
                  <ListItemText primary={item} />
                </ListItem>
              ))}
            </List>
            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600, textAlign: 'center', mt: 'auto', mb: 3 }}>
              {t.common.priceOnRequest}
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                onClick={() => navigate('/contact')}
              >
                {t.diensten.cta.contactButton}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Column 3: Training op Maat */}
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={columnPaperStyle}>
            <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', mb: 3, textAlign: 'center' }}>
              {t.workshopsPage.column3Title}
            </Typography>
            <Typography variant="body1" paragraph sx={{ mb: 3, flexGrow: 1 }}>
              {t.workshopsPage.column3Description}
            </Typography>
            <List sx={listStyle}>
              {[
                t.workshopsPage.column3Item1,
                t.workshopsPage.column3Item2,
                t.workshopsPage.column3Item3,
                t.workshopsPage.column3Item4
              ].map((item, index) => (
                <ListItem key={index} disablePadding sx={listItemStyle}>
                  <ListItemIcon sx={{ minWidth: 'auto' }}>
                    <CheckIcon sx={checkIconStyle} />
                  </ListItemIcon>
                  <ListItemText primary={item} />
                </ListItem>
              ))}
            </List>
            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600, textAlign: 'center', mt: 'auto', mb: 3 }}>
              {t.common.priceOnRequest}
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                onClick={() => navigate('/contact')}
              >
                {t.diensten.cta.contactButton}
              </Button>
            </Box>
          </Paper>
        </Grid>

      </Grid>
    </Container>
  );
};

export default Workshops; 