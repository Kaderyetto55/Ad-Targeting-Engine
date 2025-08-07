import { useEffect, useState } from 'react';
import { Switch, FormControlLabel } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    document.body.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <FormControlLabel
      control={
        <Switch
          checked={darkMode}
          onChange={() => setDarkMode((v) => !v)}
          color="primary"
        />
      }
      label={darkMode ? <DarkModeIcon /> : <LightModeIcon />}
    />
  );
} 