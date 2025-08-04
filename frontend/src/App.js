import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, IconButton, useMediaQuery } from '@mui/material';
import { ThemeProvider, useThemeContext } from './contexts/ThemeContext';
import { getTheme } from './theme';
import Shortener from './pages/Shortener';
import Redirect from './pages/Redirect';
import ThemeToggle from './components/ThemeToggle';

// Add Inter font
const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
  
  :root {
    --bg-gradient-1: #f8fafc;
    --bg-gradient-2: #f1f5f9;
  }
  
  [data-theme="dark"] {
    --bg-gradient-1: #0f172a;
    --bg-gradient-2: #1e293b;
  }
  
  body {
    margin: 0;
    padding: 0;
    min-height: 100vh;
    font-family: 'Inter', sans-serif;
    background: linear-gradient(135deg, var(--bg-gradient-1) 0%, var(--bg-gradient-2) 100%);
    transition: background 0.3s ease;
  }
  
  * {
    box-sizing: border-box;
  }
`;

const styleElement = document.createElement('style');
styleElement.innerHTML = fontStyles;
document.head.appendChild(styleElement);

const AppContent = () => {
  const { theme, mode } = useThemeContext();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          transition: 'background 0.3s ease',
        }}
      >
        <Box
          sx={{
            position: 'fixed',
            top: isMobile ? 16 : 24,
            right: isMobile ? 16 : 24,
            zIndex: 1200,
          }}
        >
          <ThemeToggle />
        </Box>
        <Router>
          <Routes>
            <Route path="/" element={<Shortener />} />
            <Route path="/:code" element={<Redirect />} />
          </Routes>
        </Router>
      </Box>
    </MuiThemeProvider>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
