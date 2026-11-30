
import { createTheme } from '@mui/material/styles';

const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

const theme = createTheme({
  palette: {
    mode: isDarkMode ? 'dark' : 'light',

    primary: {
      main: isDarkMode ? '#8BBcf0' : '#245B91',
      contrastText: isDarkMode ? '#142235' : '#FFFFFF',
    },

    secondary: {
      main: isDarkMode ? '#A9C8E8' : '#52769C',
      contrastText: isDarkMode ? '#142235' : '#FFFFFF',
    },

    background: {
      default: isDarkMode ? '#142235' : '#F4F7FB',
      paper: isDarkMode ? '#1C2D42' : '#FFFFFF',
    },

    text: {
      primary: isDarkMode ? '#F1F5FB' : '#183153',
      secondary: isDarkMode ? '#C3D0DF' : '#465A73',
    },

    divider: isDarkMode ? '#30445D' : '#DCE4EF',
  },

  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 20px',
          boxShadow: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
  },
});

export default theme;
