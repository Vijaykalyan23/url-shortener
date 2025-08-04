import React, { useMemo } from 'react';
import { IconButton, Tooltip, Box } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useThemeContext } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { mode, toggleTheme } = useThemeContext();
  
  const tooltipTitle = useMemo(
    () => `Switch to ${mode === 'light' ? 'dark' : 'light'} mode`,
    [mode]
  );

  return (
    <Tooltip title={tooltipTitle} arrow>
      <IconButton
        onClick={toggleTheme}
        color="inherit"
        aria-label="toggle theme"
        sx={{
          p: 1.5,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'scale(1.1)',
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
          '@media (max-width: 600px)': {
            p: 1,
          },
        }}
      >
        {mode === 'dark' ? (
          <Brightness7Icon sx={{ color: 'text.primary' }} />
        ) : (
          <Brightness4Icon sx={{ color: 'text.primary' }} />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;
