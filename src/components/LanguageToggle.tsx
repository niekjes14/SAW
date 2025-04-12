import React from 'react';
import {
  Box,
  Button,
  Container,
  useTheme
} from '@mui/material';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageToggle = () => {
  const theme = useTheme();
  const { language, setLanguage } = useLanguage();

  return (
    <Box
      sx={{
        backgroundColor: 'primary.main',
        color: 'white',
        position: 'relative',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        px: 2
      }}
    >
      <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          onClick={() => setLanguage(language === 'nl' ? 'en' : 'nl')}
          sx={{
            color: 'white',
            fontFamily: theme.typography.h6.fontFamily,
            letterSpacing: '1px',
            fontSize: '0.9rem',
            fontWeight: 600,
            textTransform: 'none',
            py: 0.5,
            minWidth: 'auto',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            }
          }}
        >
          {language === 'nl' ? 'EN' : 'NL'}
        </Button>
      </Container>
    </Box>
  );
};

export default LanguageToggle; 