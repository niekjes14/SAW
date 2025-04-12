import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Button,
  Tabs,
  Tab,
  Divider,
  Alert,
  TextField,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  CircularProgress,
  Tooltip
} from '@mui/material';
import { 
  CalendarMonth as CalendarIcon,
  Event as EventIcon,
  EventAvailable as ConfirmIcon,
  EventBusy as RejectIcon,
  Visibility as ViewIcon,
  PersonAdd as PersonAddIcon,
  Check as CheckIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  People as PeopleIcon,
  Person as PersonIcon,
  VpnKey as PremiumIcon
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, StaticDatePicker } from '@mui/x-date-pickers';
import { format, addMonths, startOfDay, isEqual, isAfter, isBefore, addDays, getHours } from 'date-fns';
import { nl } from 'date-fns/locale';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy, Timestamp, doc, updateDoc, where, writeBatch } from 'firebase/firestore';

// Interface for Firestore appointment document data
interface Appointment {
  id: string; // Firestore Document ID
  userId: string;
  userEmail: string;
  userName: string; // Added userName
  appointmentDate: Timestamp; // Store date as Timestamp
  appointmentTime: string; // Store time as string
  appointmentType: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'rejected';
  requestedAt: Timestamp;
}

// Interface for blocked time slots
interface BlockedTimeSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
}

// Updated User interface to align with Firestore structure
interface User {
  id: string; // Firebase UID
  email: string;
  name: string; // Should be fullName in Firestore?
  hasPremium: boolean; // Derived from subscription
  premiumExpiresAt: string | null; // Store as string after formatting Timestamp
  registeredAt: string; // Store as string after formatting Timestamp
  lastLogin: string; // Store as string after formatting Timestamp
  // Add other fields if needed for display
  role?: 'user' | 'coach' | 'admin';
}

// Available time slots
const availableTimeSlots = [
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
];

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
      id={`coach-tabpanel-${index}`}
      aria-labelledby={`coach-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `coach-tab-${index}`,
    'aria-controls': `coach-tabpanel-${index}`,
  };
}

// Helper function to safely format Timestamp or return placeholder
const formatFirestoreTimestamp = (timestamp: any, dateFormat = 'dd/MM/yyyy HH:mm'): string => {
  if (timestamp instanceof Timestamp) {
    try {
      return format(timestamp.toDate(), dateFormat, { locale: nl });
    } catch (e) {
      console.error("Error formatting timestamp:", e);
      return 'Ongeldige datum';
    }
  }
  // Handle cases where it might be a string or null/undefined already
  if (typeof timestamp === 'string') {
     return timestamp; // Assume already formatted if string
  }
  return '-'; // Placeholder for null, undefined, or other types
};

const CoachDashboard = () => {
  const { currentUser, updateUserPremium, isCoach, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [blockDialog, setBlockDialog] = useState(false);
  const [viewAppointmentDialog, setViewAppointmentDialog] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  
  // State for data - Initialize as empty arrays
  const [blockedTimeSlots, setBlockedTimeSlots] = useState<BlockedTimeSlot[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  
  // State for users fetched from Firestore
  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState<string | null>(null);
  
  // State for dialogs and forms
  const [userDialog, setUserDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [premiumForm, setPremiumForm] = useState({
    hasPremium: false,
    expiresAt: format(addMonths(new Date(), 12), 'yyyy-MM-dd') // Default expiry 1 year from now
  });
  
  const [blockForm, setBlockForm] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    startTime: '14:00',
    endTime: '15:00',
    reason: ''
  });
  
  // --- Permission Check ---
  useEffect(() => {
    // Wait for auth loading to finish
    if (!authLoading) {
      if (!isCoach()) {
        console.warn("Access Denied: User is not a coach. Redirecting...");
        // Redirect non-coach users (e.g., to home or login)
        navigate('/');
      }
    }
  }, [isCoach, authLoading, navigate]);
  
  // --- Data Fetching ---
  const fetchUsers = async () => {
    if (!isCoach()) return; // Don't fetch if not a coach
    
    setUsersLoading(true);
    setUsersError(null);
    try {
      const usersColRef = collection(db, 'SAW_users');
      // Optionally order users, e.g., by creation date or email
      const q = query(usersColRef, orderBy("email")); 
      const querySnapshot = await getDocs(q);
      
      const fetchedUsers = querySnapshot.docs.map(doc => {
        const data = doc.data();
        const sub = data.subscription;
        const isPremium = sub?.type === 'premium' && sub?.status === 'active';
        const expiresTimestamp = sub?.premium_end_date;
        let isCurrentlyPremium = false;
        if (isPremium && expiresTimestamp instanceof Timestamp) {
           isCurrentlyPremium = expiresTimestamp.toDate() > new Date();
        } else if (isPremium && !expiresTimestamp) {
           isCurrentlyPremium = true; // Premium without expiry
        }
        
        return {
          id: doc.id, // Use Firestore document ID (which is the user UID)
          email: data.email || 'N/A',
          // Use fullName from Firestore, fallback to 'Onbekende Gebruiker'
          name: data.fullName || 'Onbekende Gebruiker', 
          hasPremium: isCurrentlyPremium,
          premiumExpiresAt: expiresTimestamp ? formatFirestoreTimestamp(expiresTimestamp, 'yyyy-MM-dd') : null,
          // Use Firestore timestamps, format them
          registeredAt: formatFirestoreTimestamp(data.createdAt, 'dd/MM/yyyy HH:mm'),
          lastLogin: formatFirestoreTimestamp(data.lastLogin, 'dd/MM/yyyy HH:mm'),
          role: data.role || 'user' // Include role if needed
        } as User;
      });
      
      setUsers(fetchedUsers);
    } catch (error) {
      console.error("Error fetching users: ", error);
      setUsersError("Kon gebruikers niet laden. Probeer het later opnieuw.");
    } finally {
      setUsersLoading(false);
    }
  };

  const fetchAppointments = async () => {
    if (!isCoach()) return;
    setUsersLoading(true);
    setUsersError(null);
    try {
      const appointmentsColRef = collection(db, 'appointments');
      // Order by requested date, then by time for consistent display
      const q = query(appointmentsColRef, orderBy("appointmentDate", "desc"), orderBy("appointmentTime")); 
      const querySnapshot = await getDocs(q);
      
      const fetchedAppointments = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<Appointment, 'id'>)
      }));
      setAppointments(fetchedAppointments);
    } catch (error) {
      console.error("Error fetching appointments: ", error);
      setUsersError("Kon afspraken niet laden.");
    } finally {
      setUsersLoading(false);
    }
  };

  // Fetch users when component mounts and user is confirmed to be a coach
  useEffect(() => {
    if (!authLoading && isCoach()) {
      fetchUsers();
      fetchAppointments();
      // TODO: Fetch blocked times here as well
    }
  }, [authLoading, isCoach]); // Dependency array

  // --- Event Handlers (Appointments/Blocking - Keep structure for now) ---
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
  };

  const handleOpenBlockDialog = () => {
     if (selectedDate) {
       setBlockForm({ ...blockForm, date: format(selectedDate, 'yyyy-MM-dd') });
     }
    setBlockDialog(true);
  };

  const handleCloseBlockDialog = () => {
    setBlockDialog(false);
  };

  const handleOpenUserDialog = (user: User) => {
    setSelectedUser(user);
    // Set form state based on the selected user's data
    setPremiumForm({
      hasPremium: user.hasPremium,
      // Use user's expiry date if available and valid, otherwise default to 1 year from now
      expiresAt: user.premiumExpiresAt && !isNaN(Date.parse(user.premiumExpiresAt)) 
                   ? user.premiumExpiresAt 
                   : format(addMonths(new Date(), 12), 'yyyy-MM-dd') 
    });
    setUserDialog(true);
  };

  const handleCloseUserDialog = () => {
    setUserDialog(false);
    setSelectedUser(null);
    // Reset form if needed
  };

  const handleViewAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setViewAppointmentDialog(true);
  };

  const handleCloseViewAppointmentDialog = () => {
    setViewAppointmentDialog(false);
    setSelectedAppointment(null);
  };

  const handleAddBlockedTimeSlot = () => {
    // TODO: Implement Firestore write for blocking time
    console.log('Block Form Data:', blockForm);
    const newSlot: BlockedTimeSlot = { 
      id: Date.now().toString(), // Temporary ID
      ...blockForm 
    };
    setBlockedTimeSlots([...blockedTimeSlots, newSlot]);
    handleCloseBlockDialog();
    alert('Tijdslot geblokkeerd (DEMO - niet opgeslagen in database)');
  };

  const handleRemoveBlockedTimeSlot = (id: string) => {
    // TODO: Implement Firestore delete for blocked time slot
    setBlockedTimeSlots(blockedTimeSlots.filter(slot => slot.id !== id));
    alert('Geblokkeerd tijdslot verwijderd (DEMO - niet opgeslagen in database)');
  };

  const handleUpdateAppointmentStatus = async (appointmentId: string, newStatus: 'confirmed' | 'rejected') => {
    setUsersLoading(true);
    try {
      const appointmentRef = doc(db, "appointments", appointmentId);
      await updateDoc(appointmentRef, { status: newStatus });
      // Refresh local state
      setAppointments(prev => 
        prev.map(app => app.id === appointmentId ? { ...app, status: newStatus } : app)
      );
      // Optionally close view dialog if open
      if (selectedAppointment?.id === appointmentId) {
        handleCloseViewAppointmentDialog();
      }
      // TODO: Send confirmation/rejection email to user
      alert(`Afspraak ${newStatus === 'confirmed' ? 'bevestigd' : 'afgewezen'}.`);
    } catch (error) {
      console.error("Error updating appointment status: ", error);
      alert("Kon status niet bijwerken. Probeer het opnieuw.");
    } finally {
      setUsersLoading(false);
    }
  };

  const handleUpdateUserPremium = async () => {
    if (!selectedUser || !updateUserPremium) return;
    
    setUsersLoading(true); // Indicate loading during update
    
    let expiryDate: Date | undefined = undefined;
    if (premiumForm.hasPremium) {
        try {
            // Ensure the date string is valid before creating a Date object
            const parsedDate = Date.parse(premiumForm.expiresAt);
            if (!isNaN(parsedDate)) {
                expiryDate = new Date(parsedDate);
            } else {
                console.error("Invalid date format for expiry:", premiumForm.expiresAt);
                 alert("Ongeldige vervaldatum ingevoerd.");
                 setUsersLoading(false);
                 return; // Stop execution if date is invalid
            }
        } catch (e) {
             console.error("Error parsing expiry date:", e);
             alert("Fout bij verwerken van vervaldatum.");
             setUsersLoading(false);
             return; // Stop execution on error
        }
    }

    // Call the AuthContext method (now connected to Firestore)
    const success = await updateUserPremium(
      selectedUser.id, // Pass the Firebase UID
      premiumForm.hasPremium,
      expiryDate // Pass the Date object or undefined
    );
    
    if (success) {
      // Re-fetch users from Firestore to get the latest data
      await fetchUsers(); 
      // Show success message (e.g., using a Snackbar in a real app)
      console.log(`Premium status updated successfully for user ${selectedUser.email}`);
       alert(`Premium status bijgewerkt voor ${selectedUser.email}`);
    } else {
      // Show error message
      console.error(`Failed to update premium status for user ${selectedUser.email}`);
      alert(`Kon premium status niet bijwerken voor ${selectedUser.email}. Probeer het opnieuw.`);
    }
    
    // Close dialog and reset loading state (fetching handles loading state)
    handleCloseUserDialog();
    // setUsersLoading(false); // fetchUsers will set loading to false
  };

  // --- Helper Functions (Appointments/Blocking - Keep for now) ---
  const isTimeSlotBlocked = (date: string, time: string): boolean => {
    // Basic check against mock data for now
    return blockedTimeSlots.some(slot => 
      slot.date === date &&
      time >= slot.startTime &&
      time < slot.endTime // Assuming end time is exclusive
    );
  };

  const getAppointmentsForDate = (date: string): Appointment[] => {
    // Basic filter against mock data for now
    return appointments.filter(req => formatFirestoreTimestamp(req.appointmentDate, 'yyyy-MM-dd') === date);
  };
  
  const getStatusColor = (status: string): 'success' | 'error' | 'warning' | 'default' => {
    switch (status) {
      case 'confirmed':
        return 'success';
      case 'rejected':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status: string): string => {
    switch (status) {
      case 'confirmed':
        return 'Bevestigd';
      case 'rejected':
        return 'Afgewezen';
      case 'pending':
        return 'In afwachting';
      default:
        return status;
    }
  };

  // --- Render Logic ---
  
  // Show loading indicator while checking auth or fetching users
  if (authLoading || (isCoach() && usersLoading && users.length === 0)) { // Added check for initial user load
     return (
       <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 200px)' }}>
         <CircularProgress />
         <Typography sx={{ ml: 2 }}>Dashboard laden...</Typography>
       </Box>
     );
   }
   
   // If user is confirmed not to be a coach (should have been redirected, but as fallback)
   if (!authLoading && !isCoach()) {
     return (
       <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
         <Alert severity="error">Geen toegang. U moet een coach zijn om dit dashboard te bekijken.</Alert>
       </Container>
     );
   }

  // Main dashboard render
  return (
    <Container maxWidth="xl" sx={{ py: 8 }}>
      <Typography variant="h2" component="h1" align="center" gutterBottom>
        Coach Dashboard
      </Typography>
      <Typography variant="body1" align="center" sx={{ mb: 6 }}>
        Beheer je agenda, afspraakverzoeken en gebruikers
      </Typography>
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          aria-label="coach dashboard tabs"
          centered
        >
          <Tab icon={<CalendarIcon />} label="Agenda beheer" {...a11yProps(0)} />
          <Tab 
            icon={<EventIcon />} 
            label={`Afspraakverzoeken (${getAppointmentsForDate(format(new Date(), 'yyyy-MM-dd')).length})`} 
            {...a11yProps(1)} 
            disabled={getAppointmentsForDate(format(new Date(), 'yyyy-MM-dd')).length === 0}
            sx={{ 
               color: getAppointmentsForDate(format(new Date(), 'yyyy-MM-dd')).length > 0 ? 'warning.main' : 'inherit',
               fontWeight: getAppointmentsForDate(format(new Date(), 'yyyy-MM-dd')).length > 0 ? 600 : 'inherit'
            }}
           />
          <Tab icon={<PeopleIcon />} label="Gebruikersbeheer" {...a11yProps(2)} />
        </Tabs>
      </Box>
      
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" component="h2">
                  Agendaoverzicht
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary" 
                  startIcon={<RejectIcon />} 
                  onClick={handleOpenBlockDialog}
                >
                  Tijd Blokkeren
                </Button>
              </Box>
              
              <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={nl}>
                <StaticDatePicker
                  displayStaticWrapperAs="desktop"
                  value={selectedDate}
                  onChange={handleDateChange}
                />
              </LocalizationProvider>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 3, height: '100%' }}>
              {selectedDate && (
                <>
                  <Typography variant="h5" component="h2" gutterBottom>
                    {format(selectedDate, 'EEEE d MMMM yyyy', { locale: nl })}
                  </Typography>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Typography variant="h6" gutterBottom>
                    Geblokkeerde tijden (DEMO)
                  </Typography>
                  
                  {blockedTimeSlots.filter(slot => slot.date === format(selectedDate, 'yyyy-MM-dd')).length > 0 ? (
                    <List>
                      {blockedTimeSlots
                        .filter(slot => slot.date === format(selectedDate, 'yyyy-MM-dd'))
                        .map(slot => (
                          <ListItem key={slot.id} divider>
                            <ListItemText 
                              primary={`${slot.startTime} - ${slot.endTime}`} 
                              secondary={slot.reason} 
                            />
                            <ListItemSecondaryAction>
                              <IconButton edge="end" onClick={() => handleRemoveBlockedTimeSlot(slot.id)}>
                                <DeleteIcon />
                              </IconButton>
                            </ListItemSecondaryAction>
                          </ListItem>
                        ))}
                    </List>
                  ) : (
                    <Alert severity="info" sx={{ mb: 2 }}>
                      Geen geblokkeerde tijden voor deze dag (DEMO).
                    </Alert>
                  )}
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Typography variant="h6" gutterBottom>
                    Bevestigde Afspraken
                  </Typography>
                  
                  {getAppointmentsForDate(format(selectedDate, 'yyyy-MM-dd')).filter(a => a.status === 'confirmed').length > 0 ? (
                    <List dense>
                      {getAppointmentsForDate(format(selectedDate, 'yyyy-MM-dd'))
                        .filter(a => a.status === 'confirmed')
                        .sort((a, b) => a.appointmentTime.localeCompare(b.appointmentTime))
                        .map(appointment => (
                          <ListItem 
                            key={appointment.id} 
                            divider
                            secondaryAction={
                                <IconButton edge="end" size="small" onClick={() => handleViewAppointment(appointment)} title="Details">
                                    <ViewIcon />
                                </IconButton>
                            }
                          >
                            <ListItemText 
                              primary={`${appointment.appointmentTime} - ${appointment.userName}`} 
                              secondary={appointment.appointmentType} 
                            />
                          </ListItem>
                        ))}
                    </List>
                  ) : (
                    <Alert severity="info" sx={{ mb: 2 }}>
                      Geen bevestigde afspraken voor deze dag.
                    </Alert>
                  )}
                </>
              )}
            </Paper>
          </Grid>
        </Grid>
      </TabPanel>
      
      <TabPanel value={tabValue} index={1}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Openstaande Afspraakverzoeken
          </Typography>
          
          <Divider sx={{ my: 2 }} />
          
          {usersLoading ? (
             <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
               <CircularProgress /> 
               <Typography sx={{ ml: 2 }}>Afspraken laden...</Typography>
             </Box>
           ) : usersError ? (
             <Alert severity="error">{usersError}</Alert>
           ) : getAppointmentsForDate(format(new Date(), 'yyyy-MM-dd')).filter(a => a.status === 'pending').length === 0 ? (
              <Alert severity="info">Geen openstaande afspraakverzoeken.</Alert>
            ) : (
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Aangevraagd</TableCell>
                    <TableCell>Datum</TableCell>
                    <TableCell>Tijd</TableCell>
                    <TableCell>Klant</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Acties</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {getAppointmentsForDate(format(new Date(), 'yyyy-MM-dd'))
                    .filter(a => a.status === 'pending')
                    .sort((a, b) => a.appointmentTime.localeCompare(b.appointmentTime))
                    .map((request) => (
                      <TableRow key={request.id} hover>
                        <TableCell>{formatFirestoreTimestamp(request.requestedAt, 'dd/MM HH:mm')}</TableCell>
                        <TableCell>{formatFirestoreTimestamp(request.appointmentDate, 'dd/MM/yyyy')}</TableCell>
                        <TableCell>{request.appointmentTime}</TableCell>
                        <TableCell>
                            <Tooltip title={request.userEmail}><span>{request.userName}</span></Tooltip>
                        </TableCell>
                        <TableCell>{request.appointmentType}</TableCell>
                        <TableCell padding="none">
                          <Tooltip title="Details Bekijken">
                            <IconButton 
                               size="small" 
                               onClick={() => handleViewAppointment(request)}
                               disabled={usersLoading}
                             >
                              <ViewIcon /> 
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Afspraak Bevestigen">
                             <IconButton 
                               size="small" 
                               color="success" 
                               onClick={() => handleUpdateAppointmentStatus(request.id, 'confirmed')}
                               disabled={usersLoading}
                               sx={{ ml: 0.5 }}
                             >
                              <ConfirmIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Afspraak Afwijzen">
                            <IconButton 
                               size="small" 
                               color="error" 
                               onClick={() => handleUpdateAppointmentStatus(request.id, 'rejected')}
                               disabled={usersLoading}
                               sx={{ ml: 0.5 }}
                             >
                              <RejectIcon />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
           )}
        </Paper>
      </TabPanel>
      
      <TabPanel value={tabValue} index={2}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Gebruikersbeheer
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Beheer gebruikers en hun premium toegang. Stel hun premium status in en de einddatum van het premium abonnement.
          </Typography>
          
          <Divider sx={{ my: 2 }} />
          
          {usersLoading ? (
             <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
               <CircularProgress /> 
               <Typography sx={{ ml: 2 }}>Gebruikers laden...</Typography>
             </Box>
           ) : usersError ? (
             <Alert severity="error">{usersError}</Alert>
           ) : (
             <Table size="small">
               <TableHead>
                 <TableRow>
                   <TableCell>Naam</TableCell>
                   <TableCell>E-mail</TableCell>
                   <TableCell>Geregistreerd</TableCell>
                   <TableCell>Laatste login</TableCell>
                   <TableCell>Premium</TableCell>
                   <TableCell>Verloopt</TableCell>
                   <TableCell>Actie</TableCell>
                 </TableRow>
               </TableHead>
               <TableBody>
                 {users.map((user) => (
                   <TableRow key={user.id} hover>
                     <TableCell>{user.name}</TableCell>
                     <TableCell>{user.email}</TableCell>
                     <TableCell>{user.registeredAt}</TableCell>
                     <TableCell>{user.lastLogin}</TableCell>
                     <TableCell>
                       <Chip 
                         size="small"
                         label={user.hasPremium ? "Premium" : "Standaard"}
                         color={user.hasPremium ? "secondary" : "default"} 
                         icon={user.hasPremium ? <PremiumIcon /> : <PersonIcon />}
                       />
                     </TableCell>
                     <TableCell>
                       {user.hasPremium && user.premiumExpiresAt 
                          ? format(new Date(user.premiumExpiresAt), 'dd/MM/yyyy') 
                          : '-'} 
                     </TableCell>
                     <TableCell padding="none">
                       <Button 
                         size="small" 
                         onClick={() => handleOpenUserDialog(user)}
                         startIcon={<EditIcon />}
                         disabled={usersLoading}
                         sx={{ textTransform: 'none' }}
                       >
                         Beheren
                       </Button>
                     </TableCell>
                   </TableRow>
                 ))}
               </TableBody>
             </Table>
           )}
          
          {!usersLoading && users.length === 0 && !usersError && (
            <Alert severity="info" sx={{ mt: 2 }}>
              Geen gebruikers gevonden in de database.
            </Alert>
          )}
        </Paper>
      </TabPanel>
      
      <Dialog open={blockDialog} onClose={handleCloseBlockDialog}>
        <DialogTitle>Tijd Blokkeren</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="block-date"
            label="Datum"
            type="date"
            fullWidth
            value={blockForm.date}
            onChange={(e) => setBlockForm({ ...blockForm, date: e.target.value })}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 2 }}
          />
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                margin="dense"
                id="start-time"
                label="Starttijd"
                type="time"
                fullWidth
                value={blockForm.startTime}
                onChange={(e) => setBlockForm({ ...blockForm, startTime: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6}>
               <TextField
                margin="dense"
                id="end-time"
                label="Eindtijd"
                type="time"
                fullWidth
                value={blockForm.endTime}
                onChange={(e) => setBlockForm({ ...blockForm, endTime: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
          <TextField
            margin="dense"
            id="reason"
            label="Reden (optioneel)"
            type="text"
            fullWidth
            value={blockForm.reason}
            onChange={(e) => setBlockForm({ ...blockForm, reason: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseBlockDialog}>Annuleren</Button>
          <Button onClick={handleAddBlockedTimeSlot} variant="contained">Blokkeren</Button>
        </DialogActions>
      </Dialog>
      
      <Dialog open={viewAppointmentDialog} onClose={handleCloseViewAppointmentDialog}>
        <DialogTitle>Afspraak Details</DialogTitle>
        {selectedAppointment && (
          <DialogContent dividers>
             <Grid container spacing={2}>
                 <Grid item xs={6}><Typography variant="subtitle2">Klant:</Typography><Typography gutterBottom>{selectedAppointment.userName} ({selectedAppointment.userEmail})</Typography></Grid>
                 <Grid item xs={6}><Typography variant="subtitle2">Status:</Typography><Chip size="small" label={getStatusLabel(selectedAppointment.status)} color={getStatusColor(selectedAppointment.status)} /></Grid>
                 <Grid item xs={6}><Typography variant="subtitle2">Aangevraagd op:</Typography><Typography gutterBottom>{formatFirestoreTimestamp(selectedAppointment.requestedAt)}</Typography></Grid>
                 <Grid item xs={6}><Typography variant="subtitle2">Verzoek voor:</Typography><Typography gutterBottom>{formatFirestoreTimestamp(selectedAppointment.appointmentDate, 'EEEE dd/MM/yyyy')} om {selectedAppointment.appointmentTime}</Typography></Grid>
                 <Grid item xs={12}><Typography variant="subtitle2">Type:</Typography><Typography gutterBottom>{selectedAppointment.appointmentType}</Typography></Grid>
                 <Grid item xs={12}><Typography variant="subtitle2">Opmerkingen Klant:</Typography><Typography sx={{ whiteSpace: 'pre-wrap' }}>{selectedAppointment.notes || 'Geen'}</Typography></Grid>
              </Grid>
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={handleCloseViewAppointmentDialog}>Sluiten</Button>
          {selectedAppointment?.status === 'pending' && (
                 <> 
                     <Button 
                         onClick={() => handleUpdateAppointmentStatus(selectedAppointment.id, 'rejected')}
                         color="error"
                         startIcon={<RejectIcon />}
                         disabled={usersLoading}
                     >
                         Afwijzen
                     </Button>
                     <Button 
                         onClick={() => handleUpdateAppointmentStatus(selectedAppointment.id, 'confirmed')}
                         color="success"
                         variant="contained"
                         startIcon={<ConfirmIcon />}
                         disabled={usersLoading}
                     >
                         Bevestigen
                     </Button>
                 </>
            )}
        </DialogActions>
      </Dialog>

      {selectedUser && (
        <Dialog open={userDialog} onClose={handleCloseUserDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            Gebruiker Beheren - {selectedUser.name}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">E-mail</Typography>
                <Typography variant="body1">{selectedUser.email}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Geregistreerd op</Typography>
                <Typography variant="body1">{selectedUser.registeredAt}</Typography>
              </Grid>
              
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant="h6" gutterBottom>Premium Abonnement</Typography>
              </Grid>
              
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={premiumForm.hasPremium}
                      onChange={(e) => setPremiumForm({...premiumForm, hasPremium: e.target.checked})}
                      color="secondary"
                      disabled={usersLoading}
                    />
                  }
                  label="Premium toegang"
                />
              </Grid>
              
              {premiumForm.hasPremium && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Vervaldatum"
                    type="date"
                    value={premiumForm.expiresAt}
                    onChange={(e) => setPremiumForm({...premiumForm, expiresAt: e.target.value})}
                    InputLabelProps={{ shrink: true }}
                    helperText="De datum waarop het premium abonnement verloopt"
                    disabled={usersLoading}
                  />
                </Grid>
              )}
              
              <Grid item xs={12}>
                <Alert severity="info" sx={{ mt: 1 }}>
                  <Typography variant="body2">
                    <strong>Persoonlijk Ontwikkelingsplan pakket:</strong> €750,- voor 1 jaar toegang en 10 coaching sessies
                  </Typography>
                </Alert>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseUserDialog} color="inherit" disabled={usersLoading}>
              Annuleren
            </Button>
            <Button 
              onClick={handleUpdateUserPremium} 
              variant="contained" 
              color="primary"
              startIcon={usersLoading ? <CircularProgress size={20} color="inherit" /> : <CheckIcon />}
              disabled={usersLoading}
            >
              {usersLoading ? 'Opslaan...' : 'Opslaan'}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Container>
  );
};

export default CoachDashboard; 