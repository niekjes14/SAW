import React, { useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Button,
  MenuItem,
  useTheme,
  Popper,
  Grow,
  Paper,
  MenuList,
  ClickAwayListener,
  Tooltip,
  Avatar,
  Divider
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import StarIcon from '@mui/icons-material/Star';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LanguageIcon from '@mui/icons-material/Language';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const pages = [
  { name: 'home', path: '/' },
  { name: 'diensten', path: '/diensten' },
  { name: 'over', path: '/over' },
  { name: 'events', path: '/events' },
  { name: 'tips', path: '/tips' },
  { name: 'contact', path: '/contact' }
];

const diensten = [
  { name: 'individueleCoaching', path: '/diensten/individuele-coaching' },
  { name: 'workshops', path: '/diensten/workshops' },
  { name: 'groepstrainingen', path: '/diensten/groepstrainingen' },
  { name: 'lesgeven', path: '/diensten/lesgeven' }
];

const Navigation = () => {
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [openServicesMenu, setOpenServicesMenu] = useState(false);
  const [servicesAnchorEl, setServicesAnchorEl] = useState<null | HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const { isPremiumUser, currentUser, logout } = useAuth();
  const { language, setLanguage } = useLanguage();

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleServicesMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
    setServicesAnchorEl(event.currentTarget);
    setOpenServicesMenu(true);
  };

  const handleServicesMouseLeave = () => {
    setTimeout(() => {
        if (!servicesAnchorEl?.querySelector(':hover')) {
             setOpenServicesMenu(false);
        }
    }, 100);
  };

  const handleServicesMenuClose = () => {
    setOpenServicesMenu(false);
    setServicesAnchorEl(null);
  };

  const handleLanguageChange = (lang: 'nl' | 'en') => {
    setLanguage(lang);
  };

  const handleLogout = async () => {
    try {
        await logout();
        if (anchorElNav) {
            handleCloseNavMenu();
        }
        navigate('/');
    } catch (error) {
        console.error("Logout failed:", error);
    }
  };

  const isActivePath = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    if (path === '/diensten') {
       return location.pathname.startsWith('/diensten');
    }
    return location.pathname === path;
  };

  const isLoggedIn = !!currentUser;
  const hasPremium = isPremiumUser();

  const menuItemStyle = (path: string) => ({
    py: 1,
    px: 2,
    my: 0.5,
    borderRadius: 1,
    borderLeft: isActivePath(path) ? '3px solid' : '3px solid transparent',
    borderColor: isActivePath(path) ? theme.palette.primary.main : 'transparent',
    backgroundColor: isActivePath(path) ? theme.palette.action.hover : 'transparent',
    '&.Mui-selected': {
      backgroundColor: theme.palette.action.selected,
      fontWeight: 600,
      color: theme.palette.primary.main,
      '&:hover': {
        backgroundColor: theme.palette.action.hover,
      }
    },
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    }
  });

  const navButtonStyle = (path: string) => ({
    mx: 0.5,
    px: 2,
    py: 0.5,
    color: isActivePath(path) ? theme.palette.primary.main : theme.palette.text.primary,
    fontSize: '0.95rem',
    fontWeight: isActivePath(path) ? 600 : 400,
    textTransform: 'none',
    letterSpacing: '0.2px',
    borderRadius: '8px',
    backgroundColor: isActivePath(path) ? 'rgba(139, 125, 107, 0.08)' : 'transparent',
    '&:hover': {
      backgroundColor: 'rgba(139, 125, 107, 0.05)',
      color: theme.palette.primary.dark,
    }
  });

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        height: '70px'
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            minHeight: '70px',
            height: '70px'
          }}
        >
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
            <RouterLink to="/">
              <img
                src="/logo_sterkaanhetwerk.jpg"
                alt="Sterk aan het Werk Logo"
                style={{ 
                    height: '100px',
                    width: 'auto',
                    display: 'block',
                    marginTop: '10px'
                 }}
              />
            </RouterLink>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
            {pages.map((item) => (
              item.name === 'diensten' ? (
                <Box 
                  key={item.path} 
                  onMouseLeave={handleServicesMouseLeave}
                  sx={{ position: 'relative' }}
                >
                  <Button
                    onClick={handleServicesMouseEnter}
                    onMouseEnter={handleServicesMouseEnter}
                    aria-owns={openServicesMenu ? 'services-menu-popper' : undefined}
                    aria-haspopup="true"
                    sx={navButtonStyle(item.path)}
                    endIcon={<KeyboardArrowDownIcon sx={{ fontSize: '1rem' }} />}
                  >
                    {translations[language].navigation[item.name]}
                  </Button>
                  <Popper
                    id="services-menu-popper"
                    open={openServicesMenu}
                    anchorEl={servicesAnchorEl}
                    role={undefined}
                    placement="bottom-start"
                    transition
                    disablePortal
                    sx={{ zIndex: 1100 }}
                  >
                    {({ TransitionProps, placement }) => (
                      <Grow
                        {...TransitionProps}
                        style={{
                          transformOrigin: placement === 'bottom-start' ? 'left top' : 'left bottom',
                        }}
                      >
                        <Paper sx={{ boxShadow: 3, borderRadius: 1, mt: 0.5 }} >
                          <ClickAwayListener onClickAway={handleServicesMenuClose}>
                            <MenuList autoFocusItem={openServicesMenu} onMouseLeave={handleServicesMouseLeave} >
                              {diensten.map((dienst) => (
                                <MenuItem
                                  key={dienst.path}
                                  component={RouterLink}
                                  to={dienst.path}
                                  selected={isActivePath(dienst.path)}
                                  onClick={handleServicesMenuClose}
                                  sx={menuItemStyle(dienst.path)}
                                >
                                  {translations[language].services[dienst.name]}
                                </MenuItem>
                              ))}
                            </MenuList>
                          </ClickAwayListener>
                        </Paper>
                      </Grow>
                    )}
                  </Popper>
                </Box>
              ) : (
                <Button
                  key={item.path}
                  component={RouterLink}
                  to={item.path}
                  onClick={handleCloseNavMenu}
                  sx={navButtonStyle(item.path)}
                >
                  {translations[language].navigation[item.name]}
                </Button>
              )
            ))}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 1 } }}>
            <Tooltip title={language === 'nl' ? 'Switch to English' : 'Wissel naar Nederlands'}>
                <Button
                  onClick={() => handleLanguageChange(language === 'nl' ? 'en' : 'nl')}
                  size="small"
                  variant='outlined'
                  sx={{ 
                      minWidth: 'auto', 
                      px: 1,
                      color: 'text.secondary',
                      borderColor: 'divider',
                      display: { xs: 'none', md: 'inline-flex' }
                  }}
                >
                  <LanguageIcon fontSize="small" sx={{ mr: 0.5 }} />
                  <Typography variant="caption" sx={{ fontWeight: 500, display: 'inline' }}>
                      {language === 'nl' ? 'EN' : 'NL'}
                   </Typography>
                </Button>
              </Tooltip>

             <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
               {isLoggedIn ? (
                 <>
                     <Button
                       component={RouterLink}
                       to="/afspraak"
                       variant="outlined"
                       size="small"
                       startIcon={<AccountCircleIcon />}
                       sx={{ 
                           textTransform:'none', 
                           fontWeight: 500,
                           borderRadius: '8px' 
                        }}
                     >
                       Mijn Portaal
                     </Button>
                     <Tooltip title={translations[language].navigation.logout}>
                       <IconButton 
                         onClick={handleLogout}
                         color="primary"
                         size="small"
                         sx={{ 
                             border: '1px solid', 
                             borderColor: 'divider',
                             borderRadius: '8px'
                          }}
                        >
                         <LogoutIcon fontSize="small" />
                       </IconButton>
                     </Tooltip>
                 </>
               ) : (
                   <Button
                     component={RouterLink}
                     to="/login"
                     variant="contained"
                     size="small"
                     sx={{
                       textTransform: 'none',
                       fontWeight: 500,
                       borderRadius: '8px' 
                     }}
                   >
                     {translations[language].navigation.login}
                   </Button>
               )}
             </Box>

            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
               <Tooltip title={language === 'nl' ? 'Switch to English' : 'Wissel naar Nederlands'}>
                 <IconButton
                    onClick={() => handleLanguageChange(language === 'nl' ? 'en' : 'nl')}
                    color="inherit"
                    size="small"
                    sx={{ mr: 0.5 }}
                 >
                   <LanguageIcon fontSize="small" />
                 </IconButton>
               </Tooltip>
                <IconButton
                  size="large"
                  aria-label="navigation menu"
                  aria-controls="menu-appbar"
                  aria-haspopup="true"
                  onClick={handleOpenNavMenu}
                  color="inherit"
                >
                  <MenuIcon />
                </IconButton>
                <Menu
                  id="menu-appbar"
                  anchorEl={anchorElNav}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  open={Boolean(anchorElNav)}
                  onClose={handleCloseNavMenu}
                  sx={{ display: { xs: 'block', md: 'none' } }}
                  PaperProps={{ sx: { width: '250px' } }}
                >
                  {pages.map((item) => (
                    <MenuItem 
                       key={item.path} 
                       component={RouterLink} 
                       to={item.path} 
                       onClick={handleCloseNavMenu}
                       selected={isActivePath(item.path)}
                       sx={menuItemStyle(item.path)}
                    >
                       {translations[language].navigation[item.name]}
                    </MenuItem>
                  ))}
                  <Divider sx={{ my: 1 }} />
                  {isLoggedIn ? (
                    <Box sx={{ px: 2, py: 1 }}>
                      <Button
                        component={RouterLink}
                        to="/afspraak"
                        variant="outlined"
                        size="small"
                        fullWidth
                        startIcon={<AccountCircleIcon />}
                        onClick={handleCloseNavMenu}
                        sx={{ mb: 1, textTransform:'none' }}
                      >
                        Mijn Portaal
                      </Button>
                      <Button
                         onClick={() => { handleLogout(); handleCloseNavMenu(); }}
                         variant="contained"
                         color="primary"
                         size="small"
                         fullWidth
                         startIcon={<LogoutIcon />}
                         sx={{ textTransform:'none' }}
                      >
                        {translations[language].navigation.logout}
                      </Button>
                    </Box>
                  ) : (
                     <MenuItem 
                        component={RouterLink} 
                        to="/login"
                        onClick={handleCloseNavMenu}
                        selected={isActivePath('/login')}
                        sx={menuItemStyle('/login')}
                     >
                        {translations[language].navigation.login}
                     </MenuItem>
                  )}
                </Menu>
            </Box>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navigation; 