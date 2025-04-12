import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  Grid, 
  TextField, 
  Button, 
  Alert, 
  Box, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  CircularProgress,
  FormHelperText,
  AlertTitle
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { format, startOfDay, addDays, isValid } from 'date-fns';
import { nl } from 'date-fns/locale';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, Timestamp, query, where, getDocs } from 'firebase/firestore';

const availableTimeSlots = [
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
];

const premiumPackage = {
  name: 'Persoonlijk Ontwikkelingsplan',
  price: 750,
  duration: '1 jaar',
  sessions: 10,
  description: 'Complete begeleiding bij het maken en implementeren van je persoonlijke ontwikkelingsplan',
  features: [
    'Onbeperkte toegang tot alle premium materialen gedurende 1 jaar',
    '10 individuele coaching sessies',
    'Persoonlijk ontwikkelplan op maat',
    'Voortgangsevaluaties',
    'E-mail ondersteuning tijdens het hele traject'
  ]
};

const AfspraakComponent = () => {
  const { currentUser, isPremiumUser, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [appointmentType, setAppointmentType] = useState<string>('Individuele Coaching');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [fetchingSlots, setFetchingSlots] = useState<boolean>(false);

  const hasPremium = isPremiumUser();

  const fetchBookedSlots = async (date: Date) => {
    if (!isValid(date)) return;
    setFetchingSlots(true);
    setSelectedTime('');
    setBookedSlots([]);
    setError('');
    console.log(`Fetching booked slots for: ${format(date, 'yyyy-MM-dd')}`);
    try {
      const start = Timestamp.fromDate(startOfDay(date));
      const end = Timestamp.fromDate(startOfDay(addDays(date, 1)));
      
      const appointmentsRef = collection(db, "appointments");
      const q = query(appointmentsRef, 
                      where("appointmentDate", ">=", start),
                      where("appointmentDate", "<", end),
                      where("status", "==", "confirmed")
                    );
                      
      const querySnapshot = await getDocs(q);
      const bookedTimes = querySnapshot.docs.map(doc => doc.data().appointmentTime);
      console.log(`Booked slots found:`, bookedTimes);
      setBookedSlots(bookedTimes);
    } catch (err) {
      console.error("Error fetching booked slots: ", err);
      setError("Kon beschikbaarheid niet controleren. Probeer het later opnieuw.");
      setBookedSlots([]);
    } finally {
      setFetchingSlots(false);
    }
  };
  
  useEffect(() => {
      if (selectedDate && isValid(selectedDate)) {
          fetchBookedSlots(selectedDate);
      } else {
          setBookedSlots([]);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);

  const handleDateChange = (date: Date | null) => {
    const today = startOfDay(new Date());
    if (date && startOfDay(date) < today) {
        setError("Selecteer alstublieft een datum in de toekomst.");
        setSelectedDate(null);
    } else {
        setError('');
        setSelectedDate(date);
    }
  };

  const handleFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!currentUser) {
      setError("U moet ingelogd zijn om een afspraak te maken.");
      return;
    }

    if (!selectedDate || !selectedTime || !appointmentType) {
      setError("Vul alstublieft alle verplichte velden in (Datum, Tijd, Type gesprek).");
      return;
    }
    
    if (!isValid(selectedDate)) {
        setError("Selecteer alstublieft een geldige datum.");
        return;
    }
    
    if (bookedSlots.includes(selectedTime)) {
        setError(`Tijdslot ${selectedTime} is niet langer beschikbaar. Kies alstublieft een andere tijd.`);
        fetchBookedSlots(selectedDate);
        return;
    }

    setLoading(true);

    try {
      const appointmentData = {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        userName: currentUser.fullName || 'Niet opgegeven', 
        appointmentDate: Timestamp.fromDate(startOfDay(selectedDate)),
        appointmentTime: selectedTime,
        appointmentType: appointmentType,
        notes: notes,
        status: 'pending',
        requestedAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, "appointments"), appointmentData);
      console.log("Appointment request submitted with ID: ", docRef.id);
      setSuccess(`Uw afspraakverzoek voor ${format(selectedDate, 'dd/MM/yyyy')} om ${selectedTime} is succesvol ingediend. U ontvangt een bevestiging per e-mail zodra deze is goedgekeurd.`);
      
      setSelectedDate(null);
      setSelectedTime('');
      setAppointmentType('Individuele Coaching');
      setNotes('');
      setBookedSlots([]);

    } catch (err) {
      console.error("Error submitting appointment request: ", err);
      setError("Kon het afspraakverzoek niet indienen. Probeer het later opnieuw.");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
     return (
         <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 10 }}>
             <CircularProgress />
         </Box>
     );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h2" component="h1" align="center" gutterBottom>
        Afspraak Maken
      </Typography>
      <Typography variant="body1" align="center" sx={{ mb: 6 }}>
        Plan hier uw coaching sessie of kennismakingsgesprek.
      </Typography>

      <Grid container spacing={6}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: { xs: 3, md: 4 }, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3 }}>
              Plan uw Afspraak
            </Typography>
            
             {!currentUser && (
                <Alert severity="warning" sx={{ mb: 3 }}>
                    U moet <RouterLink to="/login">ingelogd</RouterLink> zijn om een afspraak te kunnen maken.
                </Alert>
             )}

            <form onSubmit={handleFormSubmit} noValidate>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={nl}>
                    <DatePicker
                      label="Selecteer Datum *"
                      value={selectedDate}
                      onChange={handleDateChange}
                      minDate={startOfDay(new Date())}
                      disabled={!currentUser || loading}
                      slots={{ textField: TextField }}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          required: true,
                          error: !!error && !selectedDate,
                          helperText: !!error && !selectedDate ? "Datum is verplicht" : "",
                          size: 'small'
                        }
                      }}
                    />
                  </LocalizationProvider>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <FormControl 
                     fullWidth 
                     required 
                     error={!!error && !selectedTime} 
                     disabled={!currentUser || !selectedDate || fetchingSlots || loading}
                     size="small"
                  >
                    <InputLabel>Selecteer Tijd *</InputLabel>
                    <Select
                      value={selectedTime}
                      label="Selecteer Tijd *"
                      onChange={(e) => setSelectedTime(e.target.value)}
                      startAdornment={fetchingSlots ? <CircularProgress size={20} sx={{ ml: 1, mr: 1 }}/> : null}
                      MenuProps={{ PaperProps: { sx: { maxHeight: 250 } } }}
                    >
                      <MenuItem value="" disabled><em>{fetchingSlots ? 'Laden...' : '-- Selecteer --'}</em></MenuItem>
                      {availableTimeSlots.map((time) => (
                        <MenuItem 
                          key={time} 
                          value={time}
                          disabled={bookedSlots.includes(time)}
                        >
                          {time}{bookedSlots.includes(time) ? " (Bezet)" : ""}
                        </MenuItem>
                      ))}
                       {!fetchingSlots && availableTimeSlots.every(time => bookedSlots.includes(time)) && selectedDate && (
                         <MenuItem disabled><em>Geen tijden beschikbaar</em></MenuItem>
                       )}
                    </Select>
                     {!selectedDate && <FormHelperText sx={{ ml: 2 }}>Selecteer eerst een datum</FormHelperText>}
                     {!!error && !selectedTime && <FormHelperText sx={{ ml: 2 }}>Tijd is verplicht</FormHelperText>}
                  </FormControl>
                </Grid>
                
                <Grid item xs={12}>
                  <FormControl fullWidth required error={!!error && !appointmentType} disabled={!currentUser || loading} size="small">
                    <InputLabel>Type Gesprek *</InputLabel>
                    <Select
                      value={appointmentType}
                      label="Type Gesprek *"
                      onChange={(e) => setAppointmentType(e.target.value)}
                    >
                      <MenuItem value="Individuele Coaching">Individuele Coaching (€75)</MenuItem>
                      <MenuItem value="Kennismakingsgesprek">Kennismakingsgesprek (Gratis, 30 min)</MenuItem>
                      {hasPremium && <MenuItem value="Premium Coaching Sessie">Premium Coaching Sessie (Pakket)</MenuItem>}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    label="Opmerkingen (optioneel)"
                    multiline
                    rows={3}
                    fullWidth
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    variant="outlined"
                    disabled={!currentUser || loading}
                    size="small"
                  />
                </Grid>
                
                <Grid item xs={12}>
                   {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
                   {success && 
                     <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
                        <AlertTitle>Verzoek Ingediend</AlertTitle>
                        {success}
                     </Alert>
                   }
                   
                  <Button 
                    type="submit" 
                    variant="contained" 
                    color="primary" 
                    size="large" 
                    fullWidth
                    disabled={!currentUser || loading || fetchingSlots || !selectedDate || !selectedTime || bookedSlots.includes(selectedTime)}
                    startIcon={loading ? <CircularProgress size={20} color="inherit"/> : null}
                  >
                    {loading ? 'Verzoek Indienen...' : 'Afspraakverzoek Indienen'}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 4, bgcolor: 'secondary.lighter', borderRadius: 2 }}> 
            <Typography variant="h5" component="h3" color="secondary.dark" gutterBottom>
              {premiumPackage.name}
            </Typography>
            <Typography variant="body1" paragraph>
               {premiumPackage.description}
            </Typography>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="subtitle2" component="span" sx={{ mr: 1 }}>Duur:</Typography>
                <Typography variant="body2" component="span">{premiumPackage.duration}</Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" component="span" sx={{ mr: 1 }}>Sessies:</Typography>
                <Typography variant="body2" component="span">{premiumPackage.sessions}</Typography>
              </Box>
            </Box>
            
            <Button 
              fullWidth
              variant="contained"
              color="secondary"
              size="large"
              component={RouterLink}
              to={hasPremium ? "/premium" : "/premium-activation"}
              sx={{ mt: 3 }}
            >
              {hasPremium ? 'Bekijk Premium Content' : 'Activeer dit Pakket'}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AfspraakComponent;