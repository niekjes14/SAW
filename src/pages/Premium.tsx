import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  Button,
  Tabs,
  Tab,
  Divider,
  Paper,
  Alert,
  AlertTitle,
  Link
} from '@mui/material';
import { styled } from '@mui/material/styles';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import LockIcon from '@mui/icons-material/Lock';
import { useAuth } from '../contexts/AuthContext';

// Custom styled components
const ContentCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[6],
  },
}));

const ContentMedia = styled(CardMedia)(({ theme }) => ({
  paddingTop: '56.25%', // 16:9 aspect ratio
  position: 'relative',
}));

const TabPanel = ({ children, value, index, ...other }: { 
  children: React.ReactNode, 
  value: number, 
  index: number,
  [x: string]: any 
}) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
};

const a11yProps = (index: number) => {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
};

const Premium = () => {
  const [tabValue, setTabValue] = React.useState(0);
  const { isPremiumUser, currentUser } = useAuth();
  const navigate = useNavigate();
  
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };
  
  // Redirect if not premium
  useEffect(() => {
    if (!isPremiumUser()) {
      handleActivate();
    }
  }, [isPremiumUser, navigate]);
  
  // If not premium, show a message
  if (!isPremiumUser()) {
    return (
      <Box sx={{ py: 12, bgcolor: 'background.default', minHeight: 'calc(100vh - 132px)' }}>
        <Container maxWidth="md">
          <Alert severity="info" sx={{ mb: 4 }}>
            <AlertTitle>Premium toegang vereist</AlertTitle>
            Je wordt doorgestuurd naar het contactformulier...
          </Alert>
        </Container>
      </Box>
    );
  }
  
  // Sample content data - in a real app this would come from an API
  const pdfContent = [
    { id: 1, title: 'Handboek Persoonlijke Ontwikkeling', description: 'Uitgebreide gids over persoonlijke groei en zelfontplooiing', image: 'https://source.unsplash.com/random/300x200?pdf&1' },
    { id: 2, title: 'Werkboek Stressmanagement', description: 'Leer omgaan met stress en verbeter je mentale weerbaarheid', image: 'https://source.unsplash.com/random/300x200?pdf&2' },
    { id: 3, title: 'Carrière Planningsgids', description: 'Plan je carrièrepad en zet stappen richting je droomjob', image: 'https://source.unsplash.com/random/300x200?pdf&3' },
    { id: 4, title: 'CV & Sollicitatiebrief Template', description: 'Professionele templates voor je sollicitaties', image: 'https://source.unsplash.com/random/300x200?pdf&4' },
  ];
  
  const downloadContent = [
    { id: 1, title: 'Week Planner Template', description: 'Excel template voor effectieve weekplanning', image: 'https://source.unsplash.com/random/300x200?download&1' },
    { id: 2, title: 'Doelen Tracker', description: 'Tool om je persoonlijke en professionele doelen te volgen', image: 'https://source.unsplash.com/random/300x200?download&2' },
    { id: 3, title: 'Netwerkstrategie Checklist', description: 'Checklist voor het uitbreiden van je professionele netwerk', image: 'https://source.unsplash.com/random/300x200?download&3' },
  ];
  
  const exerciseContent = [
    { id: 1, title: 'Mindfulness Oefeningen', description: '10 oefeningen voor dagelijkse mindfulness', image: 'https://source.unsplash.com/random/300x200?exercise&1' },
    { id: 2, title: 'Feedback Vragen', description: 'Leer effectief feedback vragen en ontvangen', image: 'https://source.unsplash.com/random/300x200?exercise&2' },
    { id: 3, title: 'Time Management Workshop', description: 'Praktische oefeningen voor beter tijdmanagement', image: 'https://source.unsplash.com/random/300x200?exercise&3' },
    { id: 4, title: 'Netwerk Opbouwen', description: 'Strategieën voor het opbouwen van een professioneel netwerk', image: 'https://source.unsplash.com/random/300x200?exercise&4' },
  ];
  
  const videoContent = [
    { id: 1, title: 'Effectief Communiceren', description: 'Masterclass over communicatie op de werkvloer', image: 'https://source.unsplash.com/random/300x200?video&1' },
    { id: 2, title: 'Leiderschap Ontwikkelen', description: 'Ontwikkel je leiderschapsvaardigheden', image: 'https://source.unsplash.com/random/300x200?video&2' },
    { id: 3, title: 'Werk-Privé Balans', description: 'Tips voor een gezonde werk-privé balans', image: 'https://source.unsplash.com/random/300x200?video&3' },
  ];
  
  const handleContentClick = (contentType: string, contentId: number) => {
    // In a real app, this would navigate to the content detail page or open a modal
    console.log(`Opening ${contentType} with ID: ${contentId}`);
    alert(`Deze functionaliteit is in ontwikkeling. Je hebt gekozen voor: ${contentType} #${contentId}`);
  };
  
  // Function to handle activation code button click
  const handleActivate = () => {
    navigate('/contact', { 
      state: { 
        prefill: {
          subject: 'Premium Toegang Aanvraag',
          message: 'Ik zou graag toegang willen tot de premium content. Stuur mij alstublieft meer informatie over de mogelijkheden en kosten.'
        }
      }
    });
  };
  
  return (
    <Box sx={{ py: 8, bgcolor: 'background.default', minHeight: 'calc(100vh - 132px)' }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h2" component="h1" gutterBottom>
            Premium Content
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Welkom bij je exclusieve premium materialen
          </Typography>
          <Divider sx={{ my: 2 }} />
        </Box>
        
        <Paper sx={{ mb: 6 }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            variant="fullWidth"
            indicatorColor="primary"
            textColor="primary"
            aria-label="premium content tabs"
          >
            <Tab icon={<PictureAsPdfIcon />} label="PDF's" {...a11yProps(0)} />
            <Tab icon={<CloudDownloadIcon />} label="Downloads" {...a11yProps(1)} />
            <Tab icon={<FitnessCenterIcon />} label="Oefeningen" {...a11yProps(2)} />
            <Tab icon={<VideoLibraryIcon />} label="Video's" {...a11yProps(3)} />
          </Tabs>
          
          <TabPanel value={tabValue} index={0}>
            <Grid container spacing={4}>
              {pdfContent.map((item) => (
                <Grid item key={item.id} xs={12} sm={6} md={3}>
                  <ContentCard>
                    <CardActionArea onClick={() => handleContentClick('PDF', item.id)}>
                      <ContentMedia
                        image={item.image}
                        title={item.title}
                      />
                      <CardContent>
                        <Typography gutterBottom variant="h6" component="h2" noWrap>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {item.description}
                        </Typography>
                        <Button 
                          size="small" 
                          startIcon={<PictureAsPdfIcon />}
                          color="primary"
                        >
                          Bekijk PDF
                        </Button>
                      </CardContent>
                    </CardActionArea>
                  </ContentCard>
                </Grid>
              ))}
            </Grid>
          </TabPanel>
          
          <TabPanel value={tabValue} index={1}>
            <Grid container spacing={4}>
              {downloadContent.map((item) => (
                <Grid item key={item.id} xs={12} sm={6} md={4}>
                  <ContentCard>
                    <CardActionArea onClick={() => handleContentClick('Download', item.id)}>
                      <ContentMedia
                        image={item.image}
                        title={item.title}
                      />
                      <CardContent>
                        <Typography gutterBottom variant="h6" component="h2" noWrap>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {item.description}
                        </Typography>
                        <Button 
                          size="small" 
                          startIcon={<CloudDownloadIcon />}
                          color="primary"
                        >
                          Download
                        </Button>
                      </CardContent>
                    </CardActionArea>
                  </ContentCard>
                </Grid>
              ))}
            </Grid>
          </TabPanel>
          
          <TabPanel value={tabValue} index={2}>
            <Grid container spacing={4}>
              {exerciseContent.map((item) => (
                <Grid item key={item.id} xs={12} sm={6} md={3}>
                  <ContentCard>
                    <CardActionArea onClick={() => handleContentClick('Exercise', item.id)}>
                      <ContentMedia
                        image={item.image}
                        title={item.title}
                      />
                      <CardContent>
                        <Typography gutterBottom variant="h6" component="h2" noWrap>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {item.description}
                        </Typography>
                        <Button 
                          size="small" 
                          startIcon={<FitnessCenterIcon />}
                          color="primary"
                        >
                          Open Oefening
                        </Button>
                      </CardContent>
                    </CardActionArea>
                  </ContentCard>
                </Grid>
              ))}
            </Grid>
          </TabPanel>
          
          <TabPanel value={tabValue} index={3}>
            <Grid container spacing={4}>
              {videoContent.map((item) => (
                <Grid item key={item.id} xs={12} sm={6} md={4}>
                  <ContentCard>
                    <CardActionArea onClick={() => handleContentClick('Video', item.id)}>
                      <Box sx={{ position: 'relative' }}>
                        <ContentMedia
                          image={item.image}
                          title={item.title}
                        />
                        <Box
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Box
                            sx={{
                              width: 60,
                              height: 60,
                              borderRadius: '50%',
                              bgcolor: 'rgba(0, 0, 0, 0.5)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <VideoLibraryIcon sx={{ color: 'white', fontSize: 30 }} />
                          </Box>
                        </Box>
                      </Box>
                      <CardContent>
                        <Typography gutterBottom variant="h6" component="h2" noWrap>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {item.description}
                        </Typography>
                        <Button 
                          size="small" 
                          startIcon={<VideoLibraryIcon />}
                          color="primary"
                        >
                          Bekijk Video
                        </Button>
                      </CardContent>
                    </CardActionArea>
                  </ContentCard>
                </Grid>
              ))}
            </Grid>
          </TabPanel>
        </Paper>
        
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Heb je vragen over de premium content? <Link href="/contact">Neem contact op</Link> met ons team.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Premium; 