import { Outlet, Link, useLocation } from 'react-router-dom';
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { logout } from '../api/auth';

const navLinks = [
  { to: '/cases', label: 'Cases' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/import', label: 'Import' },
  { to: '/admin', label: 'Admin' }
];

export default function AppLayout() {
  const location = useLocation();

  function signOut() {
    logout();
    window.location.href = '/login';
  }

  return (
    <Box>
      <AppBar position="sticky" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            AML Ops Evidence Pack
          </Typography>
          {navLinks.map((item) => (
            <Button
              key={item.to}
              component={Link}
              to={item.to}
              color="inherit"
              variant={location.pathname.startsWith(item.to) ? 'outlined' : 'text'}
              sx={{ borderColor: 'rgba(255,255,255,0.3)', ml: 1 }}
            >
              {item.label}
            </Button>
          ))}
          <Button color="inherit" sx={{ ml: 2 }} onClick={signOut}>Logout</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}
