import React, { useState, useEffect } from 'react';
import './Contact.css';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Alert,
  Snackbar,
  MenuItem,
  CircularProgress
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BusinessIcon from '@mui/icons-material/Business';
import SendIcon from '@mui/icons-material/Send';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import { useLocation } from 'react-router-dom';

const Contact = () => {
  const { language } = useLanguage();
  const location = useLocation();

  const [formData, setFormData] = useState({
    naam: '',
    email: '',
    telefoon: '',
    bericht: '',
    dienst: 'individuele-coaching'
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    message: ''
  });

  // Check for prefilled data from premium activation or other sources
  useEffect(() => {
    if (location.state?.prefill) {
      setFormData(prevData => ({
        ...prevData,
        ...location.state.prefill
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validateEmail = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.naam || !formData.email || !formData.bericht) {
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        message: language === 'nl' 
          ? 'Vul alle verplichte velden in'
          : 'Please fill in all required fields'
      });
      return;
    }

    if (!validateEmail(formData.email)) {
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        message: language === 'nl'
          ? 'Voer een geldig e-mailadres in'
          : 'Please enter a valid email address'
      });
      return;
    }

    // Set submitting state
    setFormStatus({
      ...formStatus,
      submitting: true
    });

    // Mock form submission (in a real app, you would send to your backend)
    setTimeout(() => {
      setFormStatus({
        submitting: false,
        success: true,
        error: false,
        message: translations[language].contact.form.successMessage
      });
      
      // Reset form
      setFormData({
        naam: '',
        email: '',
        telefoon: '',
        bericht: '',
        dienst: 'individuele-coaching'
      });
    }, 1500);
  };

  const handleCloseSnackbar = () => {
    setFormStatus({
      ...formStatus,
      success: false,
      error: false
    });
  };

  const diensten = [
    { value: 'individuele-coaching', label: translations[language].services.individueleCoaching },
    { value: 'groepstraining', label: translations[language].services.groepstrainingen },
    { value: 'events', label: translations[language].services.workshops },
    { value: 'premium-content', label: translations[language].navigation.premium },
    { value: 'anders', label: language === 'nl' ? 'Anders' : 'Other' }
  ];

  return (
    <Box sx={{ backgroundColor: 'background.default' }}>
      {/* Hero Banner */}
      <Box 
        sx={{ 
          bgcolor: 'primary.main', 
          color: 'white', 
          py: 8, 
          mb: 6
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom align="left">
            {translations[language].contact.title}
          </Typography>
          <Typography variant="h5" component="p" align="left" sx={{ maxWidth: 600 }}>
            {translations[language].contact.subtitle}
          </Typography>
        </Container>
      </Box>

      {/* Contact Content */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Grid container spacing={4} alignItems="flex-start">
          {/* Contact Information */}
          <Grid item xs={12} md={4}>
            <Paper elevation={2} sx={{ p: 4, bgcolor: '#FFFFFF' }}>
              <Typography variant="h5" component="h2" gutterBottom sx={{ color: 'primary.main', fontWeight: 500 }}>
                {translations[language].contact.contactInfo.title}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 4 }}>
                <EmailIcon sx={{ mr: 2, color: 'primary.main', mt: 0.5 }} />
                <Box>
                  <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 500 }}>
                    {translations[language].contact.contactInfo.email.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    info@sterkaanhetwerk.nl
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 4 }}>
                <AccessTimeIcon sx={{ mr: 2, color: 'primary.main', mt: 0.5 }} />
                <Box>
                  <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 500 }}>
                    {translations[language].contact.contactInfo.availability.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    {translations[language].contact.contactInfo.availability.days}<br />
                    {translations[language].contact.contactInfo.availability.hours}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <BusinessIcon sx={{ mr: 2, color: 'primary.main', mt: 0.5 }} />
                <Box>
                  <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 500 }}>
                    {translations[language].contact.contactInfo.company.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    {translations[language].common.kvk}: 90066200<br />
                    {translations[language].common.btw}: NL004785209B28
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} md={8}>
            <Paper elevation={2} sx={{ p: 4, bgcolor: '#FFFFFF' }}>
              <Typography variant="h5" component="h2" gutterBottom sx={{ color: 'primary.main', fontWeight: 500 }}>
                {translations[language].contact.form.title}
              </Typography>

              {formStatus.error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {formStatus.message}
                </Alert>
              )}

              {location.state?.prefill?.dienst === 'premium-content' && (
                <Alert severity="info" sx={{ mb: 3 }}>
                  Je vraagt informatie aan over premium toegang. Vul het formulier verder aan en klik op versturen.
                </Alert>
              )}

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={translations[language].contact.form.name}
                      name="naam"
                      variant="outlined"
                      value={formData.naam}
                      onChange={handleChange}
                      required
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={translations[language].contact.form.email}
                      name="email"
                      type="email"
                      variant="outlined"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={translations[language].contact.form.phone}
                      name="telefoon"
                      variant="outlined"
                      value={formData.telefoon}
                      onChange={handleChange}
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      select
                      label={translations[language].contact.form.service}
                      name="dienst"
                      variant="outlined"
                      value={formData.dienst}
                      onChange={handleChange}
                      sx={{ mb: 2 }}
                    >
                      {diensten.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label={translations[language].contact.form.message}
                      name="bericht"
                      multiline
                      rows={6}
                      variant="outlined"
                      value={formData.bericht}
                      onChange={handleChange}
                      required
                      sx={{ mb: 3 }}
                    />
                  </Grid>
                </Grid>

                <Button
                  type="submit"
                  variant="contained"
                  color="secondary"
                  disabled={formStatus.submitting}
                  endIcon={formStatus.submitting ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                  sx={{ 
                    py: 1.5, 
                    px: 4,
                    borderRadius: '4px'
                  }}
                >
                  {translations[language].contact.form.submit}
                </Button>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Success Notification */}
      <Snackbar
        open={formStatus.success}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          {formStatus.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact; 