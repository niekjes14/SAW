import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Card, 
  CardContent, 
  Button, 
  Divider, 
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  alpha,
  Chip,
  Collapse,
  IconButton,
  Link
} from '@mui/material';
import { 
  LightbulbOutlined as TipIcon,
  LockOutlined as LockIcon,
  ArrowForward as ArrowIcon,
  CheckCircleOutline as CheckIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  Assignment as AssignmentIcon,
  Person as PersonIcon,
  Star as StarIcon,
  ExpandMore as ExpandMoreIcon,
  Launch as LaunchIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import Grid from '../components/Grid';

interface TipItem {
  title: string;
  description: string;
  longDescription: string;
  icon: React.ReactNode;
  isPremium: boolean;
}

// Create a styled ExpandMore component for the rotation animation
const ExpandMore = styled((props: {
  expand: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
}));

const careerTips: TipItem[] = [
  {
    title: "CV aanscherpen in 5 stappen",
    description: "Een goed CV is cruciaal voor je sollicitatie! Dit is het eerste (en soms het enige) document waar een recruiter naar kijkt. Gebruik onderstaande tips voor het maken van jouw CV.",
    longDescription: "Tip 1: Zet bovenaan je CV jouw persoonlijke profiel. Dit is een krachtige omschrijving van jezelf van max. 6 zinnen.\n\nTip 2: Beschrijf alle ervaringen in omgekeerde chronologische volgorde met concrete, kwantificeerbare resultaten. Gebruik hierbij actieve werkwoorden om jouw ervaringen te beschrijven.\n\nTip 3: Focus op je skills! Zorg ervoor dat je je vaardigheden duidelijk opsomt en je deze matched met de vacature waar je op solliciteert.\n\nTip 4: Heb je een 'gat' in je CV omdat je bijvoorbeeld op reis bent geweest? Of ben je van studie geswitched? Benoem dit! Zorg ervoor\n\nTip 5: Houd je CV beknopt: het document mag maximaal 2 pagina's zijn.\n\nExtra tip: Laat iemand anders je CV nalezen op spelfouten en leesbaarheid.",
    icon: <AssignmentIcon />,
    isPremium: false
  },
  {
    title: "Authentiek blijven tijdens interviews",
    description: "Bereid je goed voor op veelgestelde vragen, maar blijf vooral jezelf. Eerlijkheid en authenticiteit komen altijd beter over dan ingestudeerde antwoorden.",
    longDescription: "Authenticiteit is wat je onderscheidt van andere kandidaten. Bereid je voor door minstens 5 concrete voorbeelden te bedenken van situaties waarin je uitdagingen hebt overwonnen. Oefen het STAR-model (Situatie, Taak, Actie, Resultaat) voor het structureren van je antwoorden. Onderzoek het bedrijf en stel zelf ook kritische vragen die aantonen dat je hebt nagedacht over de rol. Wees eerlijk over je zwakke punten, maar toon aan hoe je eraan werkt. En tot slot: lichaamstaal is essentieel – maak oogcontact, let op je houding en oefen eventueel met een video-opname.",
    icon: <PersonIcon />,
    isPremium: false
  },
  {
    title: "LinkedIn netwerk uitbreiden",
    description: "Stuur persoonlijke connectieverzoeken en reageer actief op content uit je netwerk. Zorg voor een professionele profielfoto en een uitgebreide samenvatting.",
    longDescription: "Tip 1: Een sterk LinkedIn-netwerk begint met een volledig profiel. Zorg hierbij voor een professionele foto waar je gezicht goed zichtbaar is, en een banner die bij je professionele identiteit past.\n\nTip 2: Bij connectieverzoeken: stuur ALTIJD een persoonlijk bericht mee. Als je de persoon niet kent, stuur dan waarom je graag connecties wilt worden.\n\nTip 3: Wees actief door wekelijks te reageren op berichten in je timeline en deel zelf ook inhoudelijke content. Het is handig om ook lid te worden van relevante groepen in jouw vakgebied, zodat je kan participeren in deze discussies.",
    icon: <WorkIcon />,
    isPremium: false
  },
  {
    title: "Werk-privé balans bewaken",
    description: "Stel duidelijke grenzen, plan ontspanning in je agenda zoals je werkafspraken plant, en durf 'nee' te zeggen tegen extra taken als je capaciteit bereikt is.",
    longDescription: "Een gezonde werk-privé balans is essentieel voor duurzame prestaties. Begin met het vastleggen van je werkuren en houd je daaraan. Maak aparte e-mailadressen voor werk en privé, en schakel werknotificaties uit buiten werktijd. Plan bewust hersteltijd in je agenda, zoals je ook vergaderingen inplant. Leer nee zeggen door beleefd maar duidelijk jouw grenzen aan te geven. Neem volledige pauzes zonder je telefoon of computer. Reserveer tijd voor lichaamsbeweging, of het nu een wandeling, yoga of een intensieve workout is. Evalueer maandelijks je energie-niveau en pas je planning daarop aan.",
    icon: <SchoolIcon />,
    isPremium: false
  },
  {
    title: "Persoonlijk ontwikkelingsplan maken",
    description: "Toegang tot CV templates en stap-voor-stap gidsen om zelf je plan op te stellen, met aandachtspunten voor korte- en langetermijndoelen.",
    longDescription: "Een effectief persoonlijk ontwikkelplan (POP) geeft richting aan je carrière. Begin met een grondige zelfanalyse: wat zijn je sterke punten, zwakke punten, waarden en passies? Definieer vervolgens zowel korte termijn doelen (6-12 maanden) als lange termijn ambities (3-5 jaar). Maak deze doelen SMART: Specifiek, Meetbaar, Acceptabel, Realistisch en Tijdgebonden. Identificeer welke vaardigheden, kennis en ervaringen je nodig hebt om deze doelen te bereiken. Schets concrete acties per doel en bepaal hoe en wanneer je voortgang gaat meten. Deel je POP met een mentor of coach die je kan helpen bij het reflecteren en bijsturen wanneer nodig.",
    icon: <PersonIcon />,
    isPremium: true
  },
  {
    title: "Salarisonderhandeling voorbereiden",
    description: "Exclusieve strategieën en scripts om het maximum uit je salarisonderhandeling te halen, inclusief timing, benchmarks en tegenargumenten.",
    longDescription: "Succesvolle salarisonderhandeling begint met gedegen marktonderzoek. Raadpleeg brancherapporten, salarissites en je netwerk om het marktconforme salaris voor jouw functie te bepalen. Documenteer je waarde met concrete voorbeelden van successen en resultaten die je hebt behaald. Bepaal je onderhandelingsmarge: je minimale acceptabele salaris, je streefbedrag en je openingsbod (10-20% boven marktwaarde). Bereid antwoorden voor op veelvoorkomende tegenwerpingen. Timing is cruciaal: wacht tot er een formeel aanbod is voordat je over salaris begint. Vergeet niet het totale pakket te overwegen, inclusief secundaire arbeidsvoorwaarden zoals opleidingsbudget, flexibiliteit en bonusregelingen.",
    icon: <StarIcon />,
    isPremium: true
  },
  {
    title: "Ontdek je unieke kwaliteiten",
    description: "Wetenschappelijk onderbouwde oefeningen om jouw unieke vaardigheden en kernkwaliteiten te bepalen.",
    longDescription: "Als introvert kun je effectief netwerken op een manier die bij jou past. Bereid je goed voor door vooraf 3-5 gespreksonderwerpen en vragen te bedenken. Kom vroeg op netwerkevenementen wanneer de groepen nog klein zijn. Stel kwaliteit boven kwantiteit: focus op 2-3 betekenisvolle gesprekken in plaats van zoveel mogelijk contacten. Luisteren is jouw kracht als introvert; gebruik het om oprechte, diepgaande vragen te stellen. Plan 'herstel-tijd' na netwerkactiviteiten. Overweeg een extravert als 'netwerkbuddy' die je kan introduceren. Online netwerken via LinkedIn of vakspecifieke forums kan ook effectief zijn. Tot slot: geef jezelf toestemming om events te verlaten wanneer je energie op is - kwaliteit gaat voor kwantiteit.",
    icon: <WorkIcon />,
    isPremium: true
  }
];

const Tips = () => {
  // State to track which tips are expanded
  const [expandedTips, setExpandedTips] = useState<{ [key: number]: boolean }>({});
  const { language } = useLanguage();

  // Toggle function for expanding/collapsing a tip
  const handleExpandClick = (index: number) => {
    setExpandedTips(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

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
              Carrièretips
            </Typography>
            <Typography variant="h2" sx={{ 
              fontSize: { xs: '1.2rem', md: '1.5rem' },
              fontWeight: 400,
              opacity: 0.9,
              maxWidth: 600,
              mx: 'auto'
            }}>
              Praktische adviezen voor je professionele ontwikkeling
            </Typography>
          </Box>
        </Container>
      </Box>
      
      {/* Free Tips Section */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Box sx={{ mb: 5, textAlign: 'center' }}>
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
            Voor iedereen beschikbaar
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
            Gratis Carrièretips
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              maxWidth: 700, 
              mx: 'auto', 
              color: 'text.secondary' 
            }}
          >
            Ik deel graag enkele van mijn inzichten om je te helpen in je professionele groei. 
            Deze tips zijn gebaseerd op mijn ervaring met talloze coachingsessies.
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ mb: 8 }}>
          {careerTips.filter(tip => !tip.isPremium).map((tip, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card 
                elevation={0} 
                sx={{ 
                  height: '100%',
                  borderRadius: 2,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
                  }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box 
                      sx={{ 
                        borderRadius: '50%', 
                        width: 50, 
                        height: 50, 
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'primary.main',
                        bgcolor: alpha('#8B7D6B', 0.1),
                        mr: 2
                      }}
                    >
                      {tip.icon}
                    </Box>
                    <Typography variant="h5" color="primary.main" sx={{ fontWeight: 500, flex: 1 }}>
                      {tip.title}
                    </Typography>
                    <ExpandMore
                      expand={!!expandedTips[index]}
                      onClick={() => handleExpandClick(index)}
                      aria-expanded={!!expandedTips[index]}
                      aria-label="toon meer"
                    >
                      <ExpandMoreIcon />
                    </ExpandMore>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="body1" color="text.secondary" paragraph>
                    {tip.description}
                  </Typography>
                  <Collapse in={!!expandedTips[index]} timeout="auto" unmountOnExit>
                    <Typography variant="body1" color="text.secondary" paragraph sx={{ mt: 2 }}>
                      {tip.longDescription}
                    </Typography>
                  </Collapse>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Premium Tips Preview Section */}
        <Box sx={{ mb: 5, textAlign: 'center' }}>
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
            Exclusieve Content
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
            Premium Carrièretips
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              maxWidth: 700, 
              mx: 'auto', 
              color: 'text.secondary',
              mb: 5
            }}
          >
            Benieuwd naar nog meer diepgaande tips, uitgebreide gidsen en praktische tools? Word premium lid en krijg toegang tot exclusieve content die jouw carrière naar een hoger niveau tillen. Een kleine selectie van wat je kunt verwachten:
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ mb: 8 }}>
          {careerTips.filter(tip => tip.isPremium).map((tip, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card 
                elevation={0} 
                sx={{ 
                  height: '100%',
                  borderRadius: 2,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  bgcolor: alpha('#F5F5F5', 0.5),
                  position: 'relative',
                  overflow: 'visible',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                  }
                }}
              >
                <Chip 
                  label="Premium" 
                  color="secondary" 
                  size="small"
                  icon={<StarIcon />}
                  sx={{ 
                    position: 'absolute', 
                    top: -10, 
                    right: 20,
                    fontWeight: 500 
                  }}
                />
                <CardContent sx={{ p: 4, filter: 'blur(0px)' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box 
                      sx={{ 
                        borderRadius: '50%', 
                        width: 50, 
                        height: 50, 
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'primary.main',
                        bgcolor: alpha('#8B7D6B', 0.1),
                        mr: 2
                      }}
                    >
                      {tip.icon}
                    </Box>
                    <Typography variant="h5" color="primary.main" sx={{ fontWeight: 500, flex: 1 }}>
                      {tip.title}
                    </Typography>
                    <ExpandMore
                      expand={!!expandedTips[index + 10]}
                      onClick={() => handleExpandClick(index + 10)}
                      aria-expanded={!!expandedTips[index + 10]}
                      aria-label="toon meer"
                    >
                      <ExpandMoreIcon />
                    </ExpandMore>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="body1" color="text.secondary" paragraph>
                    {tip.description}
                  </Typography>
                  <Collapse in={!!expandedTips[index + 10]} timeout="auto" unmountOnExit>
                    <Box sx={{ position: 'relative' }}>
                      <Typography variant="body1" color="text.secondary" paragraph sx={{ mt: 2, filter: 'blur(3px)' }}>
                        {tip.longDescription}
                      </Typography>
                      <Box sx={{ 
                        position: 'absolute', 
                        top: 0, 
                        left: 0, 
                        right: 0, 
                        bottom: 0, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        flexDirection: 'column',
                        backgroundColor: 'rgba(255,255,255,0.7)'
                      }}>
                        <LockIcon sx={{ color: 'primary.main', fontSize: 30, mb: 1 }} />
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 500 }}>Premium content</Typography>
                        <Link
                          component={RouterLink}
                          to="/contact"
                          state={{ 
                            prefill: {
                              subject: 'Premium Toegang Aanvraag',
                              message: 'Ik zou graag toegang willen tot de premium content. Stuur mij alstublieft meer informatie over de mogelijkheden en kosten.'
                            }
                          }}
                          sx={{
                            textDecoration: 'none',
                            display: 'inline-block',
                            mt: 2
                          }}
                        >
                          <Button
                            variant="outlined"
                            color="secondary"
                            endIcon={<LaunchIcon fontSize="small" />}
                          >
                            {language === 'nl' ? 'Premium Aanvragen' : 'Request Premium Access'}
                          </Button>
                        </Link>
                      </Box>
                    </Box>
                  </Collapse>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Call To Action */}
      <Paper elevation={0} sx={{
        bgcolor: 'primary.main',
        color: 'white',
        py: { xs: 6, md: 8 },
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <Container maxWidth="md">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="h2" gutterBottom sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}>
                Toegang tot Premium Content
              </Typography>
              <Typography variant="body1" paragraph sx={{ opacity: 0.9, mb: 4 }}>
                Activeer jouw premium account voor toegang tot uitgebreide zelfcoaching materialen, exclusieve tools, instructies en downloadbare oefeningen. Ontdek hoe je zonder hulp grote stappen kunt zetten in je professionele ontwikkeling.
              </Typography>
              <List>
                {[
                  "Uitgebreide zelfreflectie oefeningen",
                  "Downloadbare templates voor effectieve sollicitaties",
                  "Stap-voor-stap instructies",
                  "Persoonlijk ontwikkelingsplan toolkit"
                ].map((item, index) => (
                  <ListItem key={index} sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 36, color: 'white' }}>
                      <CheckIcon />
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </Grid>
            <Grid item xs={12} md={5} sx={{ textAlign: 'center' }}>
              <Box 
                sx={{ 
                  bgcolor: 'white', 
                  p: 4, 
                  borderRadius: 3,
                  boxShadow: '0 5px 15px rgba(0,0,0,0.08)'
                }}
              >
                <Typography variant="h4" color="primary.main" gutterBottom>
                  Ontgrendel Premium
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 3 }}>
                  Activeer vandaag nog je premium account en krijg direct toegang tot alle exclusieve content.
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  component={RouterLink}
                  to="/login"
                  endIcon={<ArrowIcon />}
                  sx={{
                    py: 1.5,
                    px: 4,
                    fontSize: '1rem',
                    borderRadius: 28,
                    textTransform: 'none',
                    fontWeight: 500,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                >
                  Inloggen
                </Button>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontStyle: 'italic' }}>
                  Nog geen account? Registreer op dezelfde pagina.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Paper>
    </>
  );
};

export default Tips; 