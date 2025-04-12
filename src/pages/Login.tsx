import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  InputAdornment,
  IconButton,
  Alert,
  Divider,
  Stack,
  Link as MuiLink,
  AlertTitle,
  Tabs,
  Tab,
  CircularProgress
} from '@mui/material';
import { 
  Visibility, 
  VisibilityOff, 
  Login as LoginIcon, 
  Google as GoogleIcon, 
  Email as EmailIcon,
  PersonAdd as RegisterIcon 
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useAuth } from '../contexts/AuthContext';
import { Link as RouterLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
  border: '1px solid rgba(0, 0, 0, 0.08)',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(4),
  },
}));

const GoogleButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#fff',
  color: '#757575',
  borderColor: '#ddd',
  textTransform: 'none',
  '&:hover': {
    backgroundColor: '#f5f5f5',
    borderColor: '#ccc',
  },
  padding: theme.spacing(1.5, 2),
  marginBottom: theme.spacing(2),
  boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
}));

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`auth-tabpanel-${index}`}
      aria-labelledby={`auth-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `auth-tab-${index}`,
    'aria-controls': `auth-tabpanel-${index}`,
  };
}

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const [tabValue, setTabValue] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register form state
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showEmailLogin, setShowEmailLogin] = useState(true);
  
  const { 
    currentUser, 
    isPremiumUser, 
    loginWithGoogle, 
    loginWithEmail,
    createAccount,
    loading: authLoading 
  } = useAuth();
  
  const { language } = useLanguage();
  
  const isLoggedIn = !!currentUser;

  useEffect(() => {
    if (!authLoading && isLoggedIn) {
       console.log("LoginPage: Auth loaded, user logged in, redirecting...");
       navigate('/afspraak');
    }
  }, [authLoading, isLoggedIn, navigate]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setError('');
    setSuccess('');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!loginEmail || !loginPassword) {
      setError('Voer zowel e-mail als wachtwoord in.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginEmail)) {
      setError('Voer een geldig e-mailadres in.');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const loginSuccess = await loginWithEmail(loginEmail, loginPassword);
      
      if (loginSuccess) {
        // Don't set success message here, rely on useEffect to redirect
      } else {
        setError('Ongeldige inloggegevens. Controleer je e-mail en wachtwoord.');
      }
    } catch (err: any) {
       console.error("Login Submit Error:", err);
       if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
            setError('Ongeldige inloggegevens. Controleer je e-mail en wachtwoord.');
        } else {
            setError('Er is een fout opgetreden bij het inloggen. Probeer het later opnieuw.');
        }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!registerEmail || !registerPassword || !registerName) {
      setError('Vul alstublieft alle verplichte velden in.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(registerEmail)) {
      setError('Voer een geldig e-mailadres in.');
      return;
    }
    
    if (registerPassword.length < 6) {
      setError('Wachtwoord moet minimaal 6 tekens bevatten.');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const registerSuccess = await createAccount(registerEmail, registerPassword, registerName);
      
      if (registerSuccess) {
         // Don't set success message here, rely on useEffect to redirect
      } else {
        setError('Registratie mislukt. Mogelijk is dit e-mailadres al in gebruik.'); 
      }
    } catch (err: any) {
      console.error("Register Submit Error:", err);
       if (err.code === 'auth/email-already-in-use') {
           setError('Dit e-mailadres is al in gebruik. Probeer in te loggen.');
       } else {
          setError('Er is een fout opgetreden bij het aanmaken van je account. Probeer het later opnieuw.');
       }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setSuccess('');
    setIsSubmitting(true);
    
    try {
      const googleSuccess = await loginWithGoogle();
      
      if (googleSuccess) {
         // Don't set success message here, rely on useEffect to redirect
      } else {
        setError('Er is een probleem opgetreden bij het inloggen met Google. Probeer het later opnieuw.');
      }
    } catch (err) {
      console.error('Google login error:', err);
      setError('Er is een fout opgetreden bij het inloggen met Google.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading) {
      return (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 132px)' }}>
              <CircularProgress />
          </Box>
      );
  }

  return (
    <Box sx={{ py: 8, bgcolor: 'background.default', minHeight: 'calc(100vh - 132px)' }}>
      <Container maxWidth="xs">
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h3" component="h1" gutterBottom>
            Account Portaal
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Log in of maak een account
          </Typography>
        </Box>
        
        <StyledPaper sx={{ p: { xs: 3, sm: 4 } }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2, width: '100%' }}>
              {error}
            </Alert>
          )}
          
          <GoogleButton
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            onClick={handleGoogleLogin}
            disabled={isSubmitting || authLoading}
            sx={{ mb: 2 }}
          >
            {isSubmitting ? 'Bezig...' : 'Inloggen met Google'}
          </GoogleButton>

          <Divider sx={{ my: 2 }}>OF</Divider>

          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="auth tabs" variant="fullWidth">
              <Tab label="Inloggen" {...a11yProps(0)} />
              <Tab label="Registreren" {...a11yProps(1)} />
            </Tabs>
          </Box>
          
          <TabPanel value={tabValue} index={0}>
            <form onSubmit={handleLoginSubmit} noValidate>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    label="E-mailadres"
                    type="email"
                    fullWidth
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    variant="outlined"
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Wachtwoord"
                    type={showPassword ? 'text' : 'password'}
                    fullWidth
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    variant="outlined"
                    size="small"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            size="small"
                          >
                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    disabled={isSubmitting || authLoading}
                    sx={{ py: 1.2 }}
                  >
                    {isSubmitting ? 'Inloggen...' : 'Inloggen'}
                  </Button>
                </Grid>
              </Grid>
            </form>
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <MuiLink component={RouterLink} to="/password-reset" variant="body2" underline="hover">
                Wachtwoord vergeten?
              </MuiLink>
            </Box>
          </TabPanel>
          
          <TabPanel value={tabValue} index={1}>
            <form onSubmit={handleRegisterSubmit} noValidate>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    label="Volledige naam"
                    type="text"
                    fullWidth
                    required
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    variant="outlined"
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="E-mailadres"
                    type="email"
                    fullWidth
                    required
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    variant="outlined"
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Wachtwoord (min. 6 tekens)"
                    type={showPassword ? 'text' : 'password'}
                    fullWidth
                    required
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    variant="outlined"
                    size="small"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            size="small"
                          >
                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    disabled={isSubmitting || authLoading}
                    sx={{ py: 1.2 }}
                  >
                    {isSubmitting ? 'Account aanmaken...' : 'Account aanmaken'}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </TabPanel>
                  
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              Door verder te gaan ga je akkoord met de <MuiLink component={RouterLink} to="/terms" variant="caption" underline="hover">voorwaarden</MuiLink> en <MuiLink component={RouterLink} to="/privacy" variant="caption" underline="hover">privacybeleid</MuiLink>.
            </Typography>
          </Box>
        </StyledPaper>
      </Container>
    </Box>
  );
};

export default LoginPage; 