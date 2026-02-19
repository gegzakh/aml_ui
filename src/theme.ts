import { createTheme } from '@mui/material';

export const appTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0d3b66'
    },
    secondary: {
      main: '#ee964b'
    },
    background: {
      default: '#f3f7fa',
      paper: '#ffffff'
    }
  },
  typography: {
    fontFamily: '"IBM Plex Sans", "Segoe UI", sans-serif',
    h4: {
      fontWeight: 700
    }
  },
  shape: {
    borderRadius: 10
  }
});
